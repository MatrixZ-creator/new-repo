import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Megaphone, Calendar, ArrowRight, AlertCircle, X, User, Share2, Maximize2, Check } from 'lucide-react';
import { fetchWhatsNewPosts } from '../lib/whatsNewService';

const Newsroom = () => {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedPost, setSelectedPost] = useState(null);
  const [fullScreenImage, setFullScreenImage] = useState(null);
  const [copiedLink, setCopiedLink] = useState(false);
  const [nowTime, setNowTime] = useState(Date.now());

  // 1-second live ticker for real-time auto-removal of expired posts without showing timer in user UI
  useEffect(() => {
    const timer = setInterval(() => setNowTime(Date.now()), 1000);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    loadPosts();
  }, []);

  // Lock background body scrolling when modal or lightbox is open
  useEffect(() => {
    if (selectedPost || fullScreenImage) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [selectedPost, fullScreenImage]);

  const loadPosts = async () => {
    setLoading(true);
    // Fetch only active (non-expired) posts for public view
    const { data } = await fetchWhatsNewPosts(false);
    if (data) {
      setPosts(data);
    }
    setLoading(false);
  };

  const formatDate = (isoString) => {
    if (!isoString) return '';
    try {
      return new Date(isoString).toLocaleDateString('en-US', {
        month: 'short',
        day: 'numeric',
        year: 'numeric',
      });
    } catch {
      return '';
    }
  };

  const handleShare = () => {
    if (!selectedPost) return;
    if (navigator.share) {
      navigator.share({ title: selectedPost.title, url: window.location.href }).catch(() => {});
    } else {
      navigator.clipboard.writeText(window.location.href);
      setCopiedLink(true);
      setTimeout(() => setCopiedLink(false), 2500);
    }
  };

  // Filter posts in real-time based on live 1-sec ticker:
  // Shows post ONLY when allocated start time has arrived AND post has not expired
  const activePostsList = posts.filter((p) => {
    const isStarted = !p.starts_at || new Date(p.starts_at) <= new Date(nowTime);
    const isNotExpired = !p.expires_at || new Date(p.expires_at) > new Date(nowTime);
    return isStarted && isNotExpired;
  });

  return (
    <div className="py-16 sm:py-24 px-3 sm:px-6 md:px-8 lg:px-12 bg-brand-yellow min-h-screen font-sans relative overflow-x-hidden w-full max-w-full">
      
      {/* Decorative ambient background blur elements */}
      <div className="absolute top-20 left-0 w-80 sm:w-96 h-80 sm:h-96 bg-brand-orange/20 rounded-full blur-3xl pointer-events-none -translate-x-1/4"></div>
      <div className="absolute bottom-20 right-0 w-80 sm:w-96 h-80 sm:h-96 bg-brand-navy/10 rounded-full blur-3xl pointer-events-none translate-x-1/4"></div>

      {/* Max Width Container */}
      <div className="max-w-7xl mx-auto relative z-10 w-full overflow-x-hidden">
        
        {/* Top Action Bar: Marketing Login Button */}
        <div className="flex justify-end mb-6 relative z-20">
          <Link
            to="/whats-new/login"
            className="inline-flex items-center gap-2 bg-brand-navy hover:bg-brand-navy-dark text-white px-4 py-2 rounded-xl font-semibold text-xs sm:text-sm transition-all shadow-md hover:shadow-lg border border-white/20 group"
            title="Marketing Team Login"
          >
            <Megaphone className="w-4 h-4 text-brand-yellow group-hover:scale-105 transition-transform" />
            <span>Marketing Team Login</span>
          </Link>
        </div>

        {/* Main Hero Header */}
        <div className="text-center mb-8 max-w-full">
          <h1 className="text-3xl sm:text-5xl md:text-6xl font-extrabold text-brand-navy-dark uppercase tracking-tight mb-2">
            What's New
          </h1>
          <p className="text-xs sm:text-sm md:text-base font-medium text-brand-navy-dark/80 mb-8 max-w-xl mx-auto leading-relaxed">
            Stay updated with the latest product launches, exciting announcements, and brand stories from Fun Flips.
          </p>
        </div>

        {/* Posts Container */}
        {loading ? (
          <div className="flex flex-col items-center justify-center py-20">
            <div className="w-12 h-12 border-4 border-brand-navy border-t-brand-orange rounded-full animate-spin mb-4"></div>
            <p className="text-sm font-extrabold text-brand-navy uppercase tracking-wider">Loading Updates...</p>
          </div>
        ) : activePostsList.length === 0 ? (
          <div className="bg-white rounded-3xl p-10 text-center shadow-xl border border-gray-100 max-w-lg mx-auto">
            <AlertCircle className="w-12 h-12 text-brand-orange mx-auto mb-3" />
            <h3 className="text-lg font-black text-brand-navy-dark uppercase">No Active Announcements</h3>
            <p className="text-xs text-gray-500 font-semibold mt-1">
              Check back soon for exciting updates from our marketing team!
            </p>
          </div>
        ) : (
          <div className="space-y-10 sm:space-y-14 w-full overflow-x-hidden">
            {activePostsList.map((post, index) => {
              // Alternate layout based on index:
              // Index 0 (First): Image on LEFT, Title/Description on RIGHT (md:flex-row)
              // Index 1 (Second): Image on RIGHT, Title/Description on LEFT (md:flex-row-reverse)
              const isEvenIndex = index % 2 === 0;

              return (
                <article
                  key={post.id || index}
                  className={`bg-white rounded-3xl shadow-xl overflow-hidden border border-gray-100/80 transition-all duration-300 hover:shadow-2xl flex flex-col w-full max-w-full ${
                    isEvenIndex ? 'md:flex-row' : 'md:flex-row-reverse'
                  }`}
                >
                  {/* Image Container (Wider Container: 45% Width on Desktop) */}
                  <div className="md:w-5/12 relative overflow-hidden min-h-[300px] sm:min-h-[360px] md:min-h-[420px] bg-slate-950 flex items-center justify-center p-4 group w-full">
                    {/* Soft blurred background for aspect ratio padding */}
                    <div
                      className="absolute inset-0 bg-cover bg-center blur-2xl opacity-40 transform scale-105 pointer-events-none"
                      style={{ backgroundImage: `url(${post.image_url})` }}
                    ></div>

                    {/* Complete Full Image */}
                    <img
                      src={post.image_url}
                      alt={post.title}
                      onClick={() => setFullScreenImage(post.image_url)}
                      className="max-h-[400px] w-auto max-w-full object-contain relative z-10 rounded-xl shadow-lg group-hover:scale-[1.02] transition-transform duration-500 ease-out cursor-pointer"
                      title="Click to view full image"
                    />
                    
                    {post.created_at && (
                      <div className="absolute top-4 left-4 z-20 bg-brand-navy/90 backdrop-blur-md text-white text-xs font-black px-3 py-1.5 rounded-full flex items-center gap-1.5 shadow-md border border-white/20">
                        <Calendar className="w-3.5 h-3.5 text-brand-yellow" />
                        <span>{formatDate(post.created_at)}</span>
                      </div>
                    )}

                    <div className="absolute bottom-4 left-4 z-20 flex items-center gap-2">
                      <span className="text-[10px] font-black uppercase tracking-widest text-brand-yellow bg-brand-navy/90 backdrop-blur-md px-3 py-1 rounded-full border border-brand-yellow/30 shadow-md">
                        Announcement #{index + 1}
                      </span>
                    </div>

                    <button
                      onClick={() => setFullScreenImage(post.image_url)}
                      className="absolute bottom-4 right-4 z-20 bg-black/60 hover:bg-brand-orange text-white p-2 rounded-full backdrop-blur-md transition-all border border-white/20 shadow-md cursor-pointer"
                      title="Expand Full Image"
                    >
                      <Maximize2 className="w-4 h-4" />
                    </button>
                  </div>

                  {/* Content Container (Wider Content: 55% Width on Desktop) */}
                  <div className="md:w-7/12 p-6 sm:p-8 md:p-12 flex flex-col justify-between bg-white w-full min-w-0">
                    <div>
                      <div className="flex items-center gap-2 mb-3">
                        <span className="text-[10px] font-black uppercase tracking-widest text-brand-orange bg-orange-50 px-3 py-1 rounded-full border border-orange-200/60">
                          Official Update
                        </span>
                      </div>

                      <h2 className="text-2xl sm:text-3xl md:text-4xl font-display font-black text-brand-navy-dark leading-tight mb-4 break-words">
                        {post.title}
                      </h2>

                      <p className="text-xs sm:text-sm md:text-base font-medium text-gray-600 leading-relaxed line-clamp-3 sm:line-clamp-4 break-words">
                        {post.description}
                      </p>
                    </div>

                    <div className="mt-8 pt-4 border-t border-gray-100 flex items-center justify-between gap-4">
                      <span className="text-xs sm:text-sm font-bold text-gray-500 flex items-center gap-1.5">
                        <User className="w-4 h-4 text-brand-orange shrink-0" />
                        <span className="truncate">Marketing Team</span>
                      </span>

                      {/* Read More Button */}
                      <button
                        onClick={() => setSelectedPost(post)}
                        className="inline-flex items-center gap-2 bg-brand-orange hover:bg-brand-navy text-white px-6 py-3 rounded-2xl text-xs sm:text-sm font-extrabold uppercase tracking-wider transition-all duration-300 shadow-md hover:shadow-lg group cursor-pointer shrink-0"
                      >
                        <span>Read More</span>
                        <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                      </button>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}

      </div>

      {/* Full Article Modal / Complete Page View Overlay */}
      {selectedPost && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4 sm:p-6 overflow-hidden animate-fadeIn">
          <div className="bg-white rounded-3xl max-w-4xl w-full shadow-2xl relative my-auto border border-gray-100 max-h-[90vh] flex flex-col overflow-hidden">
            
            {/* Modal Close Button */}
            <button
              onClick={() => setSelectedPost(null)}
              className="absolute top-4 right-4 z-30 bg-black/70 hover:bg-brand-orange text-white p-2.5 rounded-full transition-all backdrop-blur-md cursor-pointer border border-white/20 shadow-lg"
              aria-label="Close Article"
            >
              <X className="w-5 h-5" />
            </button>

            {/* SINGLE Scrollable Body Container */}
            <div className="overflow-y-auto overflow-x-hidden flex-1 hide-scrollbar">
              
              {/* Full Image Display inside Read More Modal */}
              <div
                className="relative w-full bg-slate-950 flex items-center justify-center p-4 sm:p-6 min-h-[260px] sm:min-h-[360px] cursor-pointer group overflow-hidden"
                onClick={() => setFullScreenImage(selectedPost.image_url)}
                title="Click for full-screen zoom view"
              >
                {/* Ambient Blur Backdrop */}
                <div
                  className="absolute inset-0 bg-cover bg-center blur-3xl opacity-30 transform scale-105 pointer-events-none"
                  style={{ backgroundImage: `url(${selectedPost.image_url})` }}
                ></div>

                {/* Uncropped Complete Image */}
                <img
                  src={selectedPost.image_url}
                  alt={selectedPost.title}
                  className="w-auto h-auto max-h-[55vh] max-w-full object-contain relative z-10 rounded-2xl shadow-2xl border border-white/10 group-hover:scale-[1.01] transition-transform duration-300"
                />

                <div className="absolute bottom-4 right-4 z-20 bg-black/70 text-white text-[11px] font-extrabold px-3 py-1.5 rounded-full backdrop-blur-md border border-white/20 flex items-center gap-1.5 shadow-md">
                  <Maximize2 className="w-3.5 h-3.5 text-brand-yellow" />
                  <span>Click image to expand full-screen</span>
                </div>
              </div>

              {/* Modal Article Content */}
              <div className="p-6 sm:p-8 md:p-10 space-y-6 bg-white overflow-x-hidden">
                
                <div className="space-y-3">
                  <div className="flex items-center gap-3">
                    <span className="bg-brand-orange text-white text-[10px] font-black uppercase px-3 py-1 rounded-full tracking-widest shadow">
                      Full Announcement
                    </span>
                    {selectedPost.created_at && (
                      <span className="text-xs text-gray-500 font-bold flex items-center gap-1.5">
                        <Calendar className="w-3.5 h-3.5 text-brand-orange" />
                        <span>{formatDate(selectedPost.created_at)}</span>
                      </span>
                    )}
                  </div>

                  <h2 className="text-2xl sm:text-3xl md:text-4xl font-display font-black leading-tight text-brand-navy-dark break-words">
                    {selectedPost.title}
                  </h2>
                </div>

                <div className="flex items-center justify-between pb-4 border-b border-gray-100">
                  <div className="flex items-center gap-2">
                    <div className="w-8 h-8 rounded-full bg-brand-orange text-white flex items-center justify-center font-black text-xs shadow-sm shrink-0">
                      FF
                    </div>
                    <div>
                      <p className="text-xs font-black text-brand-navy-dark">Published by Marketing Team</p>
                      <p className="text-[10px] text-gray-400 font-semibold">Fun Flips Official Newsroom</p>
                    </div>
                  </div>
                </div>

                {/* Complete Un-truncated Description */}
                <div className="prose max-w-none text-gray-700 text-sm sm:text-base leading-relaxed space-y-4 font-medium whitespace-pre-line break-words">
                  {selectedPost.description}
                </div>

                {/* Modal Footer Actions */}
                <div className="pt-6 border-t border-gray-100 flex items-center justify-between gap-4">
                  <button
                    onClick={() => setSelectedPost(null)}
                    className="bg-gray-100 hover:bg-gray-200 text-brand-navy font-extrabold text-xs px-6 py-3 rounded-2xl uppercase tracking-wider transition-all cursor-pointer"
                  >
                    Close Article
                  </button>

                  <button
                    onClick={handleShare}
                    className="inline-flex items-center gap-1.5 text-brand-orange hover:text-brand-navy text-xs font-black transition-colors cursor-pointer"
                  >
                    {copiedLink ? (
                      <>
                        <Check className="w-4 h-4 text-green-600" />
                        <span className="text-green-600 font-extrabold">Link Copied!</span>
                      </>
                    ) : (
                      <>
                        <Share2 className="w-4 h-4" />
                        <span>Share Announcement</span>
                      </>
                    )}
                  </button>
                </div>
              </div>

            </div>

          </div>
        </div>
      )}

      {/* Full-Screen Lightbox Image Viewer */}
      {fullScreenImage && (
        <div
          className="fixed inset-0 z-50 bg-black/95 backdrop-blur-xl flex items-center justify-center p-4 cursor-zoom-out animate-fadeIn overflow-hidden"
          onClick={() => setFullScreenImage(null)}
        >
          <button
            onClick={() => setFullScreenImage(null)}
            className="absolute top-6 right-6 bg-white/20 hover:bg-white/40 text-white p-3 rounded-full backdrop-blur-md transition-all cursor-pointer z-50"
            aria-label="Close Lightbox"
          >
            <X className="w-6 h-6" />
          </button>

          <img
            src={fullScreenImage}
            alt="Full Screen View"
            className="max-h-[92vh] max-w-[92vw] object-contain rounded-2xl shadow-2xl border border-white/15"
          />
        </div>
      )}

    </div>
  );
};

export default Newsroom;
