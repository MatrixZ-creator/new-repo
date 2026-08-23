import { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { LogOut, Megaphone, Upload, Trash2, CheckCircle2, AlertCircle, Sparkles, Image as ImageIcon, LayoutList, ExternalLink, X, Timer, Clock, Calendar } from 'lucide-react';
import { fetchWhatsNewPosts, createWhatsNewPost, deleteWhatsNewPost, calculateStartsAt, calculateExpiresAt, getWhatsNewPostStatus } from '../lib/whatsNewService';
import { supabase, isSupabaseConfigured } from '../lib/supabase';

const MarketingDashboard = () => {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [userEmail, setUserEmail] = useState('');
  const [message, setMessage] = useState({ type: '', text: '' });
  const [confirmDeletePost, setConfirmDeletePost] = useState(null);
  const [nowTime, setNowTime] = useState(Date.now());
  const navigate = useNavigate();

  // Form State
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [imageFile, setImageFile] = useState(null);
  const [imagePreview, setImagePreview] = useState('');
  const [imageUrlInput, setImageUrlInput] = useState('');
  const [uploadMode, setUploadMode] = useState('file'); // 'file' | 'url'
  
  // Timing & Scheduling State
  const [scheduleTime, setScheduleTime] = useState('now'); // 'now' | '10sec' | '20sec' | '1min' | '5min' | '1hour' | '1day'
  const [expiryDuration, setExpiryDuration] = useState('20sec'); // '20sec' | '1min' | '5min' | '1hour' | '1day' | '7days' | '30days' | 'never'
  const [fileError, setFileError] = useState('');

  // Upload image to Supabase Storage bucket (whats-new-images)
  const uploadImageToSupabase = async (file) => {
    if (!file) {
      throw new Error('Please select an image.');
    }

    const fileExt = file.name.split('.').pop();
    const fileName = `${Date.now()}-${crypto.randomUUID()}.${fileExt}`;

    const filePath = `announcements/${fileName}`;

    const { error: uploadError } = await supabase.storage
      .from('whats-new-images')
      .upload(filePath, file, {
        cacheControl: '3600',
        upsert: false,
      });

    if (uploadError) {
      throw uploadError;
    }

    const { data } = supabase.storage
      .from('whats-new-images')
      .getPublicUrl(filePath);

    return data.publicUrl;
  };

  // 1-second live ticker for real-time schedule & countdown updates
  useEffect(() => {
    const timer = setInterval(() => setNowTime(Date.now()), 1000);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    // Check authentication
    const authData = localStorage.getItem('funflips_marketing_auth');
    if (!authData) {
      navigate('/whats-new/login');
      return;
    }
    try {
      const parsed = JSON.parse(authData);
      setUserEmail(parsed.email || 'marketing@funflips.com');
    } catch {
      setUserEmail('marketing@funflips.com');
    }

    loadPosts();
  }, [navigate]);

  const loadPosts = async () => {
    setLoading(true);
    // Pass true to include all posts (Scheduled, Active, and Expired) for Marketing view
    const { data } = await fetchWhatsNewPosts(true);
    if (data) {
      setPosts(data);
    }
    setLoading(false);
  };

  const handleFileChange = (e) => {
    const file = e.target.files?.[0];
    setFileError('');
    if (!file) return;

    if (file.size > 3 * 1024 * 1024) {
      setFileError('File size exceeds 3MB limit. Please upload a smaller image file.');
      setImageFile(null);
      setImagePreview('');
      e.target.value = '';
      return;
    }

    setImageFile(file);

    const reader = new FileReader();
    reader.onloadend = () => {
      setImagePreview(reader.result);
    };
    reader.readAsDataURL(file);
  };

  // Handle Publish / Create Announcement
  const handlePublish = async (e) => {
    if (e) e.preventDefault();
    try {
      setSubmitting(true);
      setMessage({ type: '', text: '' });
      setFileError('');

      if (!title.trim()) {
        throw new Error('Please enter a title.');
      }

      if (!description.trim()) {
        throw new Error('Please enter a description.');
      }

      let imageUrl = '';
      if (uploadMode === 'file') {
        if (!imageFile && !imagePreview) {
          throw new Error('Please select an image.');
        }

        // 1. Upload image to Supabase Storage if file is present
        if (imageFile && isSupabaseConfigured && supabase) {
          imageUrl = await uploadImageToSupabase(imageFile);
        } else {
          imageUrl = imagePreview;
        }
      } else {
        if (!imageUrlInput.trim()) {
          throw new Error('Please enter an image URL.');
        }
        imageUrl = imageUrlInput.trim();
      }

      // Calculate timestamps
      const startsAt = calculateStartsAt(scheduleTime);
      const expiresAt = calculateExpiresAt(expiryDuration, startsAt);

      // 2. Insert announcement into Supabase database
      const result = await createWhatsNewPost({
        title: title.trim(),
        description: description.trim(),
        image_url: imageUrl,
        starts_at: startsAt,
        expires_at: expiresAt,
      });

      if (result.error) {
        throw new Error(result.error);
      }

      console.log('Announcement created:', result.data);

      setMessage({
        type: 'success',
        text: "🎉 What's New announcement published successfully!"
      });

      // Clear form
      setTitle('');
      setDescription('');
      setImageFile(null);
      setImagePreview('');
      setImageUrlInput('');

      // Reload posts
      loadPosts();

      setTimeout(() => {
        setMessage({ type: '', text: '' });
      }, 4000);

    } catch (error) {
      console.error('Publish error:', error);
      setMessage({
        type: 'error',
        text: error.message || 'Failed to publish announcement.'
      });
      setFileError(error.message || '');
    } finally {
      setSubmitting(false);
    }
  };

  const confirmAndDeletePost = async () => {
    if (!confirmDeletePost) return;

    const postTitle = confirmDeletePost.title;

    const res = await deleteWhatsNewPost(confirmDeletePost.id);

    if (res.error) {
      setMessage({
        type: 'error',
        text: `Delete failed: ${res.error}`,
      });
      return;
    }

    setPosts(res.data || []);

    setConfirmDeletePost(null);

    setMessage({
      type: 'success',
      text: `Post "${postTitle}" and its image were deleted successfully.`,
    });

    setTimeout(() => {
      setMessage({ type: '', text: '' });
    }, 3500);
  };

  const handleLogout = () => {
    localStorage.removeItem('funflips_marketing_auth');
    navigate('/whats-new/login');
  };

  return (
    <div className="min-h-screen bg-brand-beige font-sans py-6 px-4 sm:px-6 md:px-12 lg:px-16">
      <div className="max-w-6xl mx-auto space-y-6">
        
        {/* Top Navbar Header */}
        <header className="bg-white rounded-3xl p-4 sm:p-6 shadow-xl border border-gray-100 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-brand-orange text-white rounded-2xl flex items-center justify-center shadow-md">
              <Megaphone className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-xl sm:text-2xl font-black text-brand-navy-dark tracking-wide uppercase">
                Marketing Management Portal
              </h1>
              <p className="text-xs text-gray-500 font-semibold">
                Logged in as: <span className="text-brand-orange font-bold">{userEmail}</span>
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <Link
              to="/whats-new"
              target="_blank"
              className="inline-flex items-center gap-1.5 bg-gray-100 hover:bg-gray-200 text-brand-navy text-xs font-bold px-4 py-2.5 rounded-2xl transition-all"
            >
              <ExternalLink className="w-3.5 h-3.5" />
              <span>View What's New</span>
            </Link>
            <button
              onClick={handleLogout}
              className="inline-flex items-center gap-1.5 bg-red-50 hover:bg-red-100 text-red-600 text-xs font-extrabold px-4 py-2.5 rounded-2xl transition-all border border-red-200 cursor-pointer"
            >
              <LogOut className="w-3.5 h-3.5" />
              <span>Log Out</span>
            </button>
          </div>
        </header>

        {/* Global Notifications */}
        {message.text && (
          <div
            className={`p-4 rounded-2xl flex items-center gap-3 text-xs sm:text-sm font-bold shadow-md transition-all ${
              message.type === 'error'
                ? 'bg-red-50 border border-red-200 text-red-700'
                : 'bg-green-50 border border-green-200 text-green-800'
            }`}
          >
            {message.type === 'error' ? (
              <AlertCircle className="w-5 h-5 text-red-500 shrink-0" />
            ) : (
              <CheckCircle2 className="w-5 h-5 text-green-600 shrink-0" />
            )}
            <span>{message.text}</span>
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          
          {/* Post Submission Form (Left 7 Cols) */}
          <div className="lg:col-span-7 bg-white rounded-3xl p-6 sm:p-8 shadow-xl border border-gray-100 space-y-5">
            <div className="flex items-center gap-2 pb-3 border-b border-gray-100">
              <Sparkles className="w-5 h-5 text-brand-orange" />
              <h2 className="text-lg font-black text-brand-navy uppercase tracking-wide">
                Publish / Schedule New Announcement
              </h2>
            </div>

            <form onSubmit={handlePublish} className="space-y-4">
              
              {/* Title Input */}
              <div>
                <label className="block text-xs font-extrabold uppercase text-brand-navy-dark tracking-wider mb-1.5">
                  Announcement Title <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="e.g. Launching Brand New Crunchy Masala Stix!"
                  required
                  className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-2xl font-semibold text-xs sm:text-sm text-brand-navy focus:outline-none focus:border-brand-orange focus:bg-white transition-all shadow-inner"
                />
              </div>

              {/* Upload Image Section */}
              <div>
                <div className="flex items-center justify-between mb-1.5">
                  <label className="block text-xs font-extrabold uppercase text-brand-navy-dark tracking-wider">
                    Upload Announcement Image <span className="text-red-500">*</span>
                  </label>
                  <div className="flex items-center gap-1 bg-gray-100 p-1 rounded-xl">
                    <button
                      type="button"
                      onClick={() => setUploadMode('file')}
                      className={`text-[10px] font-extrabold px-2.5 py-1 rounded-lg transition-all ${
                        uploadMode === 'file'
                          ? 'bg-brand-orange text-white shadow-sm'
                          : 'text-gray-600 hover:text-brand-navy'
                      }`}
                    >
                      File Upload
                    </button>
                    <button
                      type="button"
                      onClick={() => setUploadMode('url')}
                      className={`text-[10px] font-extrabold px-2.5 py-1 rounded-lg transition-all ${
                        uploadMode === 'url'
                          ? 'bg-brand-orange text-white shadow-sm'
                          : 'text-gray-600 hover:text-brand-navy'
                      }`}
                    >
                      Image URL
                    </button>
                  </div>
                </div>

                {uploadMode === 'file' ? (
                  <div className="space-y-3">
                    <label className="border-2 border-dashed border-gray-300 hover:border-brand-orange rounded-2xl p-4 flex flex-col items-center justify-center cursor-pointer transition-all bg-gray-50 hover:bg-orange-50/20 group">
                      <Upload className="w-8 h-8 text-gray-400 group-hover:text-brand-orange mb-2 transition-colors" />
                      <span className="text-xs font-extrabold text-brand-navy">Click to Browse Image File</span>
                      <span className="text-[10px] text-gray-400 mt-0.5">JPG, PNG, WEBP up to 3MB</span>
                      <input
                        type="file"
                        accept="image/png,image/jpeg,image/webp"
                        onChange={(e) => {
                          const file = e.target.files?.[0];
                          if (file) {
                            handleFileChange(e);
                          }
                        }}
                        className="hidden"
                      />
                    </label>

                    {fileError && (
                      <p className="text-xs font-bold text-red-500 flex items-center gap-1">
                        <AlertCircle className="w-3.5 h-3.5" />
                        <span>{fileError}</span>
                      </p>
                    )}

                    {imagePreview && (
                      <div className="relative rounded-2xl overflow-hidden border border-gray-200 max-h-48 bg-gray-900 group">
                        <img
                          src={imagePreview}
                          alt="Upload Preview"
                          className="w-full h-48 object-cover group-hover:opacity-90 transition-opacity"
                        />
                        <span className="absolute bottom-2 left-2 bg-brand-navy/80 backdrop-blur-md text-white text-[10px] font-extrabold px-2.5 py-1 rounded-full">
                          Image Preview
                        </span>
                      </div>
                    )}
                  </div>
                ) : (
                  <div className="space-y-2">
                    <div className="relative">
                      <ImageIcon className="w-4 h-4 text-gray-400 absolute left-4 top-1/2 -translate-y-1/2" />
                      <input
                        type="url"
                        value={imageUrlInput}
                        onChange={(e) => setImageUrlInput(e.target.value)}
                        placeholder="https://images.unsplash.com/photo-..."
                        className="w-full pl-11 pr-4 py-3 bg-gray-50 border border-gray-200 rounded-2xl font-semibold text-xs sm:text-sm text-brand-navy focus:outline-none focus:border-brand-orange focus:bg-white transition-all shadow-inner"
                      />
                    </div>
                    {imageUrlInput && (
                      <div className="relative rounded-2xl overflow-hidden border border-gray-200 max-h-48 bg-gray-900">
                        <img
                          src={imageUrlInput}
                          alt="URL Preview"
                          className="w-full h-48 object-cover"
                          onError={() => setFileError('Unable to load image from URL')}
                        />
                      </div>
                    )}
                  </div>
                )}
              </div>

              {/* Timing & Scheduling Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                
                {/* Publish / Start Time Selection */}
                <div>
                  <label className="block text-xs font-extrabold uppercase text-brand-navy-dark tracking-wider mb-1.5 flex items-center gap-1.5">
                    <Calendar className="w-4 h-4 text-brand-navy" />
                    <span>When To Publish (Start Display)</span>
                  </label>
                  <select
                    value={scheduleTime}
                    onChange={(e) => setScheduleTime(e.target.value)}
                    className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-2xl font-bold text-xs text-brand-navy focus:outline-none focus:border-brand-orange focus:bg-white transition-all shadow-inner"
                  >
                    <option value="now">Publish Immediately (Now)</option>
                    <option value="10sec">In 10 Seconds (Demo Test)</option>
                    <option value="20sec">In 20 Seconds</option>
                    <option value="1min">In 1 Minute</option>
                    <option value="5min">In 5 Minutes</option>
                    <option value="1hour">In 1 Hour</option>
                    <option value="1day">In 1 Day</option>
                  </select>
                </div>

                {/* Expiration Duration Selection */}
                <div>
                  <label className="block text-xs font-extrabold uppercase text-brand-navy-dark tracking-wider mb-1.5 flex items-center gap-1.5">
                    <Timer className="w-4 h-4 text-brand-orange" />
                    <span>Expiry Duration (Auto-Remove)</span>
                  </label>
                  <select
                    value={expiryDuration}
                    onChange={(e) => setExpiryDuration(e.target.value)}
                    className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-2xl font-bold text-xs text-brand-navy focus:outline-none focus:border-brand-orange focus:bg-white transition-all shadow-inner"
                  >
                    <option value="20sec">20 Seconds (Fast Demo)</option>
                    <option value="1min">1 Minute</option>
                    <option value="5min">5 Minutes</option>
                    <option value="1hour">1 Hour</option>
                    <option value="1day">1 Day</option>
                    <option value="7days">7 Days</option>
                    <option value="30days">30 Days</option>
                    <option value="never">No Expiry (Permanent)</option>
                  </select>
                </div>

              </div>

              {/* Description Input */}
              <div>
                <label className="block text-xs font-extrabold uppercase text-brand-navy-dark tracking-wider mb-1.5">
                  Announcement Description <span className="text-red-500">*</span>
                </label>
                <textarea
                  rows={4}
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="Provide detailed information regarding this update or new product launch..."
                  required
                  className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-2xl font-semibold text-xs sm:text-sm text-brand-navy focus:outline-none focus:border-brand-orange focus:bg-white transition-all shadow-inner resize-y"
                />
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                disabled={submitting}
                className="w-full bg-brand-orange hover:bg-brand-navy text-white font-extrabold py-3.5 rounded-2xl uppercase tracking-wider text-xs sm:text-sm transition-all duration-300 shadow-lg hover:shadow-xl flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
              >
                <Megaphone className="w-4 h-4 text-white" />
                <span>{submitting ? 'Creating Announcement...' : 'Submit / Create Announcement'}</span>
              </button>
            </form>
          </div>

          {/* Published Announcements List & Preview (Right 5 Cols) */}
          <div className="lg:col-span-5 bg-white rounded-3xl p-6 sm:p-8 shadow-xl border border-gray-100 space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-gray-100">
              <div className="flex items-center gap-2">
                <LayoutList className="w-5 h-5 text-brand-navy" />
                <h2 className="text-lg font-black text-brand-navy uppercase tracking-wide">
                  All Posts ({posts.length})
                </h2>
              </div>
              <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest bg-gray-100 px-2.5 py-1 rounded-full">
                Scheduled & Live
              </span>
            </div>

            {loading ? (
              <p className="text-xs text-gray-400 font-semibold py-8 text-center">Loading posts...</p>
            ) : posts.length === 0 ? (
              <div className="text-center py-8">
                <p className="text-xs text-gray-400 font-bold">No announcements created yet.</p>
              </div>
            ) : (
              <div className="space-y-4 max-h-[660px] overflow-y-auto pr-1">
                {posts.map((post, idx) => {
                  const isImageLeft = idx % 2 === 0;
                  const statusInfo = getWhatsNewPostStatus(post.starts_at, post.expires_at, nowTime);

                  return (
                    <div
                      key={post.id || idx}
                      className={`rounded-2xl p-4 border transition-all space-y-3 shadow-sm ${
                        statusInfo.type === 'scheduled'
                          ? 'bg-blue-50/70 border-blue-200'
                          : statusInfo.type === 'expired'
                          ? 'bg-red-50/50 border-red-200 opacity-75'
                          : 'bg-green-50/50 border-green-200 hover:border-brand-orange/40'
                      }`}
                    >
                      <div className="flex items-start justify-between gap-2">
                        <div className="flex flex-wrap items-center gap-1.5">
                          <span
                            className={`text-[10px] font-black uppercase px-2 py-0.5 rounded-full ${
                              isImageLeft
                                ? 'bg-blue-100 text-blue-800'
                                : 'bg-orange-100 text-orange-800'
                            }`}
                          >
                            {isImageLeft ? '1st: Left' : '2nd: Right'}
                          </span>
                          
                          {/* Live Status & Schedule Badge */}
                          <span
                            className={`text-[10px] font-extrabold px-2 py-0.5 rounded-full flex items-center gap-1 border ${
                              statusInfo.type === 'scheduled'
                                ? 'bg-blue-100 text-blue-900 border-blue-300'
                                : statusInfo.type === 'expired'
                                ? 'bg-red-100 text-red-700 border-red-200'
                                : 'bg-green-100 text-green-900 border-green-300'
                            }`}
                          >
                            <Clock className="w-3 h-3" />
                            <span>{statusInfo.label}</span>
                          </span>
                        </div>

                        <button
                          onClick={() => setConfirmDeletePost(post)}
                          className="text-gray-400 hover:text-red-600 transition-colors p-1 cursor-pointer"
                          title="Delete Post"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>

                      <div className="flex gap-3 items-center">
                        <img
                          src={post.image_url}
                          alt={post.title}
                          className="w-16 h-16 object-cover rounded-xl shrink-0 border border-gray-200 bg-gray-200"
                        />
                        <div className="min-w-0 flex-1">
                          <h4 className="text-xs font-black text-brand-navy-dark line-clamp-1">
                            {post.title}
                          </h4>
                          <p className="text-[11px] text-gray-500 font-medium line-clamp-2 mt-0.5">
                            {post.description}
                          </p>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>

        </div>

      </div>

      {/* Custom Confirmation Modal */}
      {confirmDeletePost && (
        <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4 animate-fadeIn">
          <div className="bg-white rounded-3xl p-6 sm:p-8 max-w-md w-full shadow-2xl border border-gray-100 space-y-5 text-center relative">
            <button
              onClick={() => setConfirmDeletePost(null)}
              className="absolute top-4 right-4 text-gray-400 hover:text-gray-600 p-1"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="w-14 h-14 bg-red-100 text-red-600 rounded-full flex items-center justify-center mx-auto shadow-sm">
              <AlertCircle className="w-8 h-8 text-red-600" />
            </div>

            <div>
              <h3 className="text-lg font-black text-brand-navy-dark uppercase tracking-wide">
                Delete Announcement?
              </h3>
              <p className="text-xs text-gray-500 font-semibold mt-2 leading-relaxed">
                Are you sure you want to delete <span className="text-brand-navy font-bold">"{confirmDeletePost.title}"</span> from What's New?
              </p>
            </div>

            <div className="flex items-center gap-3 pt-2">
              <button
                onClick={() => setConfirmDeletePost(null)}
                className="flex-1 bg-gray-100 hover:bg-gray-200 text-brand-navy font-extrabold py-3 rounded-2xl text-xs uppercase tracking-wider transition-all cursor-pointer"
              >
                Cancel
              </button>
              <button
                onClick={confirmAndDeletePost}
                className="flex-1 bg-red-600 hover:bg-red-700 text-white font-extrabold py-3 rounded-2xl text-xs uppercase tracking-wider transition-all shadow-md cursor-pointer flex items-center justify-center gap-1.5"
              >
                <Trash2 className="w-4 h-4" />
                <span>Yes, Delete</span>
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
};

export default MarketingDashboard;
