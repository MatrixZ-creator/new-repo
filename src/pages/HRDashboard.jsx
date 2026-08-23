import { useState, useEffect, useMemo } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { PlusCircle, Trash2, LogOut, Briefcase, MapPin, Clock, CheckCircle2, AlertCircle, Database, Sparkles, FileSpreadsheet, Users, User, Mail, Phone, Filter, Layers, ListChecks, Award, ArrowUpDown, Timer, Download, Search, X } from 'lucide-react';
import { fetchJobs, createJob, deleteJob, fetchApplications, deleteApplication, deleteAllApplications, exportApplicationsToExcel } from '../lib/jobsService';
import { supabase, isSupabaseConfigured } from '../lib/supabase';

// Helper to convert experience string into numerical score for sorting
const getExpScore = (expStr = '') => {
  const str = String(expStr).toLowerCase();
  if (str.includes('5+') || str.includes('5 years')) return 5;
  if (str.includes('2-4') || str.includes('3-5') || str.includes('3 years') || str.includes('4 years')) return 3;
  if (str.includes('1-2') || str.includes('1 year')) return 1.5;
  if (str.includes('fresher') || str.includes('0 year')) return 0;
  const m = str.match(/(\d+(\.\d+)?)/);
  return m ? parseFloat(m[1]) : 0;
};

// Helper for live formatted remaining time string
const formatTimeRemaining = (expiresAt, nowTime = Date.now()) => {
  if (!expiresAt) return 'No Expiry';
  const diff = new Date(expiresAt) - new Date(nowTime);
  if (diff <= 0) return 'EXPIRED (Auto-Removed)';
  
  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
  const minutes = Math.floor((diff / 1000 / 60) % 60);
  const seconds = Math.floor((diff / 1000) % 60);

  if (days > 0) return `${days}d ${hours}h left`;
  if (hours > 0) return `${hours}h ${minutes}m left`;
  if (minutes > 0) return `${minutes}m ${seconds}s left`;
  return `${seconds}s left`;
};

const HRDashboard = () => {
  const [activeTab, setActiveTab] = useState('jobs'); // Always enter Manage Openings page on login by default!
  const [jobs, setJobs] = useState([]);
  const [applications, setApplications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [selectedJobTitleFilter, setSelectedJobTitleFilter] = useState('ALL');
  const [expSortOrder, setExpSortOrder] = useState('ALL'); // 'ALL' | 'DESC' | 'ASC' | '5+' | '2-4' | '1-2' | 'FRESHER'
  const [searchQuery, setSearchQuery] = useState('');
  const [message, setMessage] = useState({ type: '', text: '' });
  const [userEmail, setUserEmail] = useState('');
  const [nowTime, setNowTime] = useState(Date.now());
  const navigate = useNavigate();

  // Job Form State
  const [title, setTitle] = useState('');
  const [department, setDepartment] = useState('Marketing');
  const [location, setLocation] = useState('Mumbai, India');
  const [type, setType] = useState('Full Time');
  const [experience, setExperience] = useState('2-4 Years');
  const [expiryDuration, setExpiryDuration] = useState('20sec'); // default for quick demo testing
  const [description, setDescription] = useState('');
  const [responsibilities, setResponsibilities] = useState('');
  const [skills, setSkills] = useState('');

  // 1-second live countdown ticker
  useEffect(() => {
    const timer = setInterval(() => setNowTime(Date.now()), 1000);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    // Check authentication
    const authData = localStorage.getItem('funflips_hr_auth');
    if (!authData) {
      navigate('/careers/login');
      return;
    }
    try {
      const parsed = JSON.parse(authData);
      setUserEmail(parsed.email || 'hr@funflips.com');
    } catch {
      setUserEmail('hr@funflips.com');
    }

    loadDashboardData();
  }, [navigate]);

  const loadDashboardData = async () => {
    setLoading(true);

    const [jobsRes, appsRes] = await Promise.all([
      fetchJobs(true),
      fetchApplications()
    ]);

    if (jobsRes.data) {
      setJobs(jobsRes.data);
    }

    if (appsRes.error) {
      console.error(
        'Candidate applications error:',
        appsRes.error
      );

      setMessage({
        type: 'error',
        text: `Unable to load candidate responses: ${appsRes.error}`
      });

      setApplications([]);
    } else {
      setApplications(appsRes.data || []);

      console.log(
        'Candidate Form Responses:',
        appsRes.data
      );
    }

    setLoading(false);
  };

  // Group applications by job title & sort/filter by experience and candidate name
  const { uniqueJobTitles, filteredApplications, groupedApplications } = useMemo(() => {
    const unique = Array.from(new Set(applications.map(a => (a.job_title || 'Unspecified Role').trim())));
    
    // Group all applications by job_title
    const grouped = {};
    applications.forEach(app => {
      const role = (app.job_title || 'Unspecified Role').trim();
      if (!grouped[role]) grouped[role] = [];
      grouped[role].push({ ...app });
    });

    // Apply candidate name search & experience sorting/filtering per role group
    Object.keys(grouped).forEach(role => {
      let roleList = grouped[role];

      // Search by candidate name
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase().trim();
        roleList = roleList.filter(a => (a.applicant_name || '').toLowerCase().includes(q));
      }

      if (expSortOrder === '5+') {
        roleList = roleList.filter(a => getExpScore(a.experience) >= 5);
      } else if (expSortOrder === '2-4') {
        roleList = roleList.filter(a => getExpScore(a.experience) >= 2 && getExpScore(a.experience) <= 4);
      } else if (expSortOrder === '1-2') {
        roleList = roleList.filter(a => getExpScore(a.experience) >= 1 && getExpScore(a.experience) <= 2);
      } else if (expSortOrder === 'FRESHER') {
        roleList = roleList.filter(a => getExpScore(a.experience) === 0);
      }

      if (expSortOrder === 'DESC') {
        roleList.sort((a, b) => getExpScore(b.experience) - getExpScore(a.experience));
      } else if (expSortOrder === 'ASC') {
        roleList.sort((a, b) => getExpScore(a.experience) - getExpScore(b.experience));
      }

      grouped[role] = roleList;
    });

    // Filter list for top header candidate count
    let filtered = applications;
    if (selectedJobTitleFilter !== 'ALL') {
      filtered = applications.filter(a => (a.job_title || '').trim() === selectedJobTitleFilter);
    }
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase().trim();
      filtered = filtered.filter(a => (a.applicant_name || '').toLowerCase().includes(q));
    }

    return { uniqueJobTitles: unique, filteredApplications: filtered, groupedApplications: grouped };
  }, [applications, selectedJobTitleFilter, expSortOrder, searchQuery]);

  const handleAddJob = async (e) => {
    e.preventDefault();
    if (!title.trim()) return;

    setSubmitting(true);
    setMessage({ type: '', text: '' });

    let expiresAt = null;
    if (expiryDuration === '20sec') {
      expiresAt = new Date(Date.now() + 20000).toISOString(); // 20 seconds demo
    } else if (expiryDuration !== 'NONE') {
      const days = parseInt(expiryDuration, 10) || 7;
      expiresAt = new Date(Date.now() + 86400000 * days).toISOString();
    }

    const newJobPayload = {
      title: title.trim(),
      department,
      location: location.trim(),
      type,
      experience: experience.trim(),
      expires_at: expiresAt,
      description: description.trim(),
      responsibilities: responsibilities.trim(),
      skills: skills.trim(),
    };

    const { data, error } = await createJob(newJobPayload);

    if (error) {
      console.error('Supabase save error:', error);
      setMessage({ type: 'error', text: error });
    } else {
      console.log('Job saved to Supabase:', data);
      const durationLabel = expiryDuration === '20sec' ? '20 Seconds (Demo)' : expiryDuration === 'NONE' ? 'No Expiry' : expiryDuration + ' Days';
      setMessage({
        type: 'success',
        text: `🎉 Job successfully posted with auto-expiry timer (${durationLabel})!`,
      });
      setTitle('');
      setDescription('');
      setResponsibilities('');
      setSkills('');
      loadDashboardData();
    }
    setSubmitting(false);
  };

  const handleDeleteJob = async (id) => {
    if (!window.confirm('Are you sure you want to permanently delete this job posting?')) {
      return;
    }

    setSubmitting(true);
    setMessage({ type: '', text: '' });

    const { data, error } = await deleteJob(id);

    if (error) {
      console.error('Delete job failed:', error);

      setMessage({
        type: 'error',
        text: `Failed to delete job: ${error}`
      });

      setSubmitting(false);
      return;
    }

    setMessage({
      type: 'success',
      text: 'Job posting deleted successfully.'
    });

    await loadDashboardData();

    setSubmitting(false);
  };

  const handleDeleteApp = async (id) => {
    const confirmed = window.confirm(
      'Are you sure you want to permanently delete this candidate and their CV / Resume?'
    );

    if (!confirmed) return;

    setSubmitting(true);
    setMessage({ type: '', text: '' });

    const { error } = await deleteApplication(id);

    if (error) {
      console.error('Candidate deletion failed:', error);

      setMessage({
        type: 'error',
        text: `Failed to delete candidate: ${error}`
      });

      setSubmitting(false);
      return;
    }

    setMessage({
      type: 'success',
      text: 'Candidate and CV / Resume deleted successfully.'
    });

    await loadDashboardData();

    setSubmitting(false);
  };

  const handleDeleteAll = async () => {
    if (applications.length === 0) {
      alert('There are no candidates to delete.');
      return;
    }

    const confirmed = window.confirm(
      `WARNING: This will permanently delete ALL ${applications.length} candidate applications and their CV / Resume files.\n\nThis action cannot be undone.\n\nDo you want to continue?`
    );

    if (!confirmed) return;

    setSubmitting(true);
    setMessage({ type: '', text: '' });

    const { error } = await deleteAllApplications();

    if (error) {
      console.error('Delete all candidates failed:', error);

      setMessage({
        type: 'error',
        text: `Failed to delete candidates: ${error}`
      });

      setSubmitting(false);
      return;
    }

    setApplications([]);
    setSearchQuery('');
    setSelectedJobTitleFilter('ALL');
    setExpSortOrder('ALL');

    setMessage({
      type: 'success',
      text: 'All candidates and CV / Resume files have been permanently deleted.'
    });

    await loadDashboardData();

    setSubmitting(false);
  };

  const handleDownloadCV = async (app) => {
    if (!app.resume_path) {
      alert('No CV / Resume found.');
      return;
    }

    const { data, error } = await supabase.storage
      .from('resumes')
      .createSignedUrl(app.resume_path, 60);

    if (error) {
      console.error(error);
      alert('Unable to open CV.');
      return;
    }

    window.open(data.signedUrl, '_blank');
  };

  const handleLogout = () => {
    localStorage.removeItem('funflips_hr_auth');
    navigate('/careers/login');
  };

  return (
    <div className="min-h-screen bg-brand-beige pt-4 sm:pt-6 pb-12 px-4 sm:px-6 md:px-12 font-sans relative">
      <div className="max-w-7xl mx-auto">

        {/* Dashboard Top Header Bar */}
        <div className="bg-gradient-to-r from-brand-navy via-brand-navy-dark to-brand-navy rounded-3xl p-6 sm:p-8 text-white shadow-2xl mb-8 flex flex-col md:flex-row justify-between items-start md:items-center gap-6 border border-white/10">
          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-5">
            <img
              src="/funFlip(logo).webp"
              alt="Fun Flips Logo"
              className="h-14 sm:h-16 md:h-20 w-auto bg-white p-2 rounded-2xl shadow-md border border-white/20 shrink-0"
            />
            <div>
              <div className="flex flex-wrap items-center gap-2 mb-1.5">
                <span className="bg-brand-yellow text-brand-navy-dark text-[11px] font-semibold px-3 py-0.5 rounded-full uppercase tracking-wider">
                  HR Admin Portal
                </span>
                {isSupabaseConfigured ? (
                  <span className="bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 text-[11px] font-medium px-3 py-0.5 rounded-full flex items-center gap-1.5">
                    <Database className="w-3 h-3" /> Supabase Connected
                  </span>
                ) : (
                  <span className="bg-amber-500/20 text-amber-300 border border-amber-500/30 text-[11px] font-medium px-3 py-0.5 rounded-full flex items-center gap-1.5">
                    <Sparkles className="w-3 h-3" /> Demo Mode (Ready for Supabase)
                  </span>
                )}
              </div>
              <h1 className="text-xl sm:text-2xl md:text-3xl font-sans font-medium text-white tracking-normal">
                Employee & Recruitment Portal
              </h1>
              <p className="text-xs text-white/70 font-normal mt-0.5">
                Logged in as: <span className="text-brand-yellow font-medium">{userEmail}</span>
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <Link
              to="/careers"
              className="bg-white/10 hover:bg-white/20 text-white font-bold text-xs sm:text-sm px-4 py-2.5 rounded-2xl border border-white/20 transition-all"
            >
              View Live Careers Page
            </Link>
            <button
              onClick={handleLogout}
              className="bg-red-500 hover:bg-red-600 text-white font-bold text-xs sm:text-sm px-4 py-2.5 rounded-2xl flex items-center gap-2 transition-all shadow-md cursor-pointer"
            >
              <LogOut className="w-4 h-4" />
              <span>Logout</span>
            </button>
          </div>
        </div>

        {/* Feedback Message Alert */}
        {message.text && (
          <div
            className={`p-4 rounded-2xl mb-8 flex items-center gap-3 text-sm font-bold shadow-sm ${
              message.type === 'error'
                ? 'bg-red-50 border border-red-200 text-red-700'
                : 'bg-emerald-50 border border-emerald-200 text-emerald-800'
            }`}
          >
            {message.type === 'error' ? (
              <AlertCircle className="w-5 h-5 text-red-500 shrink-0" />
            ) : (
              <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
            )}
            <span>{message.text}</span>
          </div>
        )}

        {/* Navigation Tabs (Swapped Order: Manage Openings First!) */}
        <div className="flex flex-wrap items-center justify-between gap-4 mb-8 bg-white p-2.5 rounded-2xl shadow-md border border-gray-100">
          <div className="flex items-center gap-2">
            <button
              onClick={() => setActiveTab('jobs')}
              className={`px-5 py-2.5 rounded-xl font-extrabold text-xs sm:text-sm transition-all flex items-center gap-2 cursor-pointer ${
                activeTab === 'jobs'
                  ? 'bg-brand-navy text-white shadow-md'
                  : 'text-gray-600 hover:bg-gray-100'
              }`}
            >
              <Briefcase className="w-4 h-4 text-brand-orange" />
              <span>Manage Openings ({jobs.length})</span>
            </button>

            <button
              onClick={() => setActiveTab('applications')}
              className={`px-5 py-2.5 rounded-xl font-extrabold text-xs sm:text-sm transition-all flex items-center gap-2 cursor-pointer ${
                activeTab === 'applications'
                  ? 'bg-brand-navy text-white shadow-md'
                  : 'text-gray-600 hover:bg-gray-100'
              }`}
            >
              <Users className="w-4 h-4 text-brand-yellow" />
              <span>Candidate Responses ({applications.length})</span>
            </button>
          </div>
        </div>

        {/* TAB 1: MANAGE JOB OPENINGS & POST NEW OPENING (DEFAULT ON LOGIN) */}
        {activeTab === 'jobs' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">

            {/* Left Column: Add Job Form (5 cols) */}
            <div className="lg:col-span-5 bg-white rounded-3xl p-6 sm:p-8 shadow-xl border border-gray-100 h-fit">
              <div className="flex items-center gap-3 mb-6 pb-4 border-b border-gray-100">
                <div className="w-10 h-10 bg-brand-orange/10 text-brand-orange rounded-xl flex items-center justify-center">
                  <PlusCircle className="w-6 h-6" />
                </div>
                <div>
                  <h2 className="text-xl font-display font-black text-brand-navy-dark uppercase tracking-wide">
                    Post New Opening
                  </h2>
                  <p className="text-xs text-gray-500 font-medium">Saves directly to Supabase table</p>
                </div>
              </div>

              <form onSubmit={handleAddJob} className="space-y-4">
                <div>
                  <label className="block text-xs font-black uppercase text-brand-navy-dark tracking-wider mb-1.5">
                    Job Title *
                  </label>
                  <input
                    type="text"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    placeholder="e.g. Quality Assurance Specialist"
                    required
                    className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-2xl font-bold text-sm text-brand-navy focus:outline-none focus:border-brand-orange focus:bg-white transition-all"
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-black uppercase text-brand-navy-dark tracking-wider mb-1.5">
                      Department
                    </label>
                    <select
                      value={department}
                      onChange={(e) => setDepartment(e.target.value)}
                      className="w-full px-3 py-3 bg-gray-50 border border-gray-200 rounded-2xl font-bold text-xs text-brand-navy focus:outline-none focus:border-brand-orange focus:bg-white transition-all cursor-pointer"
                    >
                      <option value="Marketing">Marketing</option>
                      <option value="R&D">R&D / Product</option>
                      <option value="Sales">Sales & Distribution</option>
                      <option value="Operations">Operations & Factory</option>
                      <option value="Supply Chain">Supply Chain</option>
                      <option value="HR & Admin">HR & Admin</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-black uppercase text-brand-navy-dark tracking-wider mb-1.5">
                      Job Type
                    </label>
                    <select
                      value={type}
                      onChange={(e) => setType(e.target.value)}
                      className="w-full px-3 py-3 bg-gray-50 border border-gray-200 rounded-2xl font-bold text-xs text-brand-navy focus:outline-none focus:border-brand-orange focus:bg-white transition-all cursor-pointer"
                    >
                      <option value="Full Time">Full Time</option>
                      <option value="Part Time">Part Time</option>
                      <option value="Contract">Contract</option>
                      <option value="Internship">Internship</option>
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-black uppercase text-brand-navy-dark tracking-wider mb-1.5">
                      Location
                    </label>
                    <input
                      type="text"
                      value={location}
                      onChange={(e) => setLocation(e.target.value)}
                      placeholder="e.g. Mumbai, India"
                      className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-2xl font-bold text-xs text-brand-navy focus:outline-none focus:border-brand-orange focus:bg-white transition-all"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-black uppercase text-brand-navy-dark tracking-wider mb-1.5">
                      Experience
                    </label>
                    <input
                      type="text"
                      value={experience}
                      onChange={(e) => setExperience(e.target.value)}
                      placeholder="e.g. 3-5 Years"
                      className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-2xl font-bold text-xs text-brand-navy focus:outline-none focus:border-brand-orange focus:bg-white transition-all"
                    />
                  </div>
                </div>

                {/* Auto-Remove Expiry Timer Selector with 20 sec Demo option */}
                <div>
                  <label className="block text-xs font-black uppercase text-brand-navy-dark tracking-wider mb-1.5 flex items-center gap-1.5">
                    <Timer className="w-3.5 h-3.5 text-red-500" />
                    <span>Auto-Remove Expiry Timer</span>
                  </label>
                  <select
                    value={expiryDuration}
                    onChange={(e) => setExpiryDuration(e.target.value)}
                    className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-2xl font-bold text-xs text-brand-navy focus:outline-none focus:border-brand-orange focus:bg-white transition-all cursor-pointer"
                  >
                    <option value="20sec">⚡ Expire in 20 Seconds (Demo Test)</option>
                    <option value="1">Expire in 24 Hours (1 Day)</option>
                    <option value="3">Expire in 3 Days</option>
                    <option value="7">Expire in 7 Days (Standard)</option>
                    <option value="14">Expire in 14 Days (2 Weeks)</option>
                    <option value="30">Expire in 30 Days (1 Month)</option>
                    <option value="NONE">No Expiry (Always Active)</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-black uppercase text-brand-navy-dark tracking-wider mb-1.5">
                    Job Overview / Summary
                  </label>
                  <textarea
                    rows="3"
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    placeholder="Brief high-level summary of the role..."
                    className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-2xl font-medium text-xs text-brand-navy focus:outline-none focus:border-brand-orange focus:bg-white transition-all"
                  />
                </div>

                {/* Key Responsibilities Field */}
                <div>
                  <label className="block text-xs font-black uppercase text-brand-navy-dark tracking-wider mb-1.5 flex items-center gap-1.5">
                    <ListChecks className="w-3.5 h-3.5 text-brand-orange" />
                    <span>Key Responsibilities</span>
                  </label>
                  <textarea
                    rows="3"
                    value={responsibilities}
                    onChange={(e) => setResponsibilities(e.target.value)}
                    placeholder="• Lead brand strategy and campaign planning...&#10;• Coordinate with cross-functional teams..."
                    className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-2xl font-medium text-xs text-brand-navy focus:outline-none focus:border-brand-orange focus:bg-white transition-all"
                  />
                </div>

                {/* Required Skills & Qualifications Field */}
                <div>
                  <label className="block text-xs font-black uppercase text-brand-navy-dark tracking-wider mb-1.5 flex items-center gap-1.5">
                    <Award className="w-3.5 h-3.5 text-brand-blue" />
                    <span>Required Skills & Qualifications</span>
                  </label>
                  <textarea
                    rows="3"
                    value={skills}
                    onChange={(e) => setSkills(e.target.value)}
                    placeholder="• 3+ years experience in FMCG...&#10;• Bachelor/Master degree in Marketing..."
                    className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-2xl font-medium text-xs text-brand-navy focus:outline-none focus:border-brand-orange focus:bg-white transition-all"
                  />
                </div>

                <button
                  type="submit"
                  disabled={submitting}
                  className="w-full bg-brand-orange hover:bg-brand-navy text-white font-extrabold py-3.5 rounded-2xl uppercase tracking-wider text-xs sm:text-sm transition-all shadow-md hover:shadow-lg cursor-pointer flex items-center justify-center gap-2 disabled:opacity-50 mt-2"
                >
                  <PlusCircle className="w-5 h-5" />
                  <span>{submitting ? 'Submitting to Database...' : 'Save Job to Supabase'}</span>
                </button>
              </form>
            </div>

            {/* Right Column: Active Job Listings (7 cols) */}
            <div className="lg:col-span-7 bg-white rounded-3xl p-6 sm:p-8 shadow-xl border border-gray-100">
              <div className="flex justify-between items-center mb-6 pb-4 border-b border-gray-100">
                <div>
                  <h2 className="text-xl font-display font-black text-brand-navy-dark uppercase tracking-wide">
                    Active Openings ({jobs.length})
                  </h2>
                  <p className="text-xs text-gray-500 font-medium">Currently visible to candidates</p>
                </div>

                <button
                  onClick={loadDashboardData}
                  className="text-xs font-bold text-brand-orange hover:text-brand-navy underline cursor-pointer"
                >
                  Refresh List
                </button>
              </div>

              {loading ? (
                <div className="py-12 text-center text-gray-400 font-bold">Loading open positions...</div>
              ) : jobs.length === 0 ? (
                <div className="py-12 text-center text-gray-400 font-medium">No open positions yet. Use the form to post your first job!</div>
              ) : (
                <div className="space-y-4 max-h-[600px] overflow-y-auto pr-1">
                  {jobs.map((job) => {
                    const isExpired = job.expires_at && new Date(job.expires_at) < new Date(nowTime);

                    return (
                      <div
                        key={job.id}
                        className={`p-5 rounded-2xl border transition-all flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 group ${
                          isExpired
                            ? 'bg-red-50/60 border-red-200 opacity-75'
                            : 'bg-gray-50 border-gray-200/80 hover:border-brand-orange/40'
                        }`}
                      >
                        <div className="space-y-1.5">
                          <div className="flex flex-wrap items-center gap-2">
                            <h3 className="text-base font-bold text-brand-navy-dark group-hover:text-brand-orange transition-colors">
                              {job.title}
                            </h3>
                            <span className="bg-brand-navy/10 text-brand-navy text-[10px] font-black uppercase px-2.5 py-0.5 rounded-full">
                              {job.department}
                            </span>
                            
                            {/* Live 1-sec Ticker Expiry Badge */}
                            <span
                              className={`text-[10px] font-black uppercase px-2.5 py-0.5 rounded-full flex items-center gap-1 border ${
                                isExpired
                                  ? 'bg-red-100 text-red-700 border-red-300'
                                  : 'bg-amber-100 text-amber-800 border-amber-300'
                              }`}
                            >
                              <Timer className="w-3 h-3" />
                              <span>{formatTimeRemaining(job.expires_at, nowTime)}</span>
                            </span>
                          </div>

                          <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-gray-500 font-medium">
                            <span className="flex items-center gap-1">
                              <MapPin className="w-3.5 h-3.5 text-brand-orange" />
                              {job.location}
                            </span>
                            <span className="flex items-center gap-1">
                              <Clock className="w-3.5 h-3.5 text-gray-400" />
                              {job.type}
                            </span>
                            <span className="flex items-center gap-1">
                              <Briefcase className="w-3.5 h-3.5 text-gray-400" />
                              {job.experience}
                            </span>
                          </div>
                        </div>

                        <button
                          onClick={() => handleDeleteJob(job.id)}
                          className="p-2.5 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-xl transition-colors cursor-pointer self-end sm:self-center"
                          title="Delete Job Posting"
                        >
                          <Trash2 className="w-5 h-5" />
                        </button>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>

          </div>
        )}

        {/* TAB 2: SUBMITTED CANDIDATE RESPONSES */}
        {activeTab === 'applications' && (
          <div className="bg-white rounded-3xl p-6 sm:p-8 shadow-xl border border-gray-100">
            
            {/* Header & Filter Toolbar */}
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-6 pb-6 border-b border-gray-100">
              <div>
                <h2 className="text-xl sm:text-2xl font-display font-black text-brand-navy-dark uppercase tracking-wide flex items-center gap-2">
                  <span>Candidate Form Responses</span>
                  <span className="bg-brand-yellow text-brand-navy-dark text-xs font-black px-2.5 py-0.5 rounded-full">
                    {filteredApplications.length} Candidates
                  </span>
                </h2>
                <p className="text-xs text-gray-500 font-medium mt-0.5">
                  Compiled and grouped by job role
                </p>
              </div>

              {/* Job Title Compiler Filter Bar & Delete All Candidates Button */}
              <div className="flex flex-wrap items-center gap-3 w-full md:w-auto">
                <div className="flex items-center gap-2 bg-gray-50 border border-gray-200 px-3.5 py-2 rounded-2xl">
                  <Filter className="w-4 h-4 text-brand-orange shrink-0" />
                  <span className="text-xs font-extrabold text-brand-navy-dark whitespace-nowrap">Compile Role:</span>
                  <select
                    value={selectedJobTitleFilter}
                    onChange={(e) => setSelectedJobTitleFilter(e.target.value)}
                    className="bg-transparent font-bold text-xs text-brand-navy focus:outline-none cursor-pointer"
                  >
                    <option value="ALL">All Job Titles ({applications.length})</option>
                    {uniqueJobTitles.map((role) => (
                      <option key={role} value={role}>
                        {role} ({groupedApplications[role]?.length || 0})
                      </option>
                    ))}
                  </select>
                </div>

                {applications.length > 0 && (
                  <button
                    onClick={handleDeleteAll}
                    disabled={submitting}
                    className="px-3.5 py-2 bg-red-50 hover:bg-red-100 text-red-700 border border-red-200 text-xs font-extrabold rounded-2xl flex items-center gap-1.5 transition-all shadow-sm cursor-pointer hover:shadow-md disabled:opacity-50"
                    title="Permanently delete all candidates and their CV / Resume files from Supabase"
                  >
                    <Trash2 className="w-4 h-4 text-red-600 shrink-0" />
                    <span>Delete All Candidates</span>
                  </button>
                )}
              </div>
            </div>

            {loading ? (
              <div className="py-12 text-center text-gray-400 font-bold">Loading candidate applications...</div>
            ) : applications.length === 0 ? (
              <div className="py-12 text-center text-gray-400 font-medium">
                No submitted candidate applications found yet. Responses will appear here in real-time when candidates apply!
              </div>
            ) : searchQuery.trim() && filteredApplications.length === 0 ? (
              <div className="py-12 text-center bg-red-50/50 rounded-2xl border border-red-200/80 space-y-2">
                <AlertCircle className="w-8 h-8 text-red-500 mx-auto" />
                <h3 className="text-base font-bold text-red-600 uppercase">Candidate Not Found</h3>
                <p className="text-xs text-gray-500 font-medium max-w-sm mx-auto">
                  No candidate matching "<span className="font-bold text-brand-navy">{searchQuery}</span>" was found. Erase the search term to return to the original list.
                </p>
                <button
                  onClick={() => setSearchQuery('')}
                  className="mt-2 inline-flex items-center gap-1.5 px-4 py-2 bg-brand-navy text-white text-xs font-bold rounded-xl hover:bg-brand-orange transition-colors cursor-pointer"
                >
                  <X className="w-3.5 h-3.5" />
                  <span>Erase Search (Show Original State)</span>
                </button>
              </div>
            ) : (
              <div className="space-y-8">
                {/* Grouped Display by Job Title */}
                {Object.keys(groupedApplications)
                  .filter(role => selectedJobTitleFilter === 'ALL' || role === selectedJobTitleFilter)
                  .sort()
                  .map((roleTitle) => {
                    const roleApps = groupedApplications[roleTitle] || [];
                    return (
                      <div key={roleTitle} className="border border-gray-200 rounded-2xl p-5 bg-gray-50/50">
                        
                        {/* Compiled Job Title Header */}
                        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 pb-3 mb-4 border-b border-gray-200">
                          <div className="flex items-center gap-2">
                            <Layers className="w-5 h-5 text-brand-orange" />
                            <h3 className="text-base sm:text-lg font-black text-brand-navy-dark uppercase tracking-wide">
                              {roleTitle}
                            </h3>
                            <span className="bg-brand-navy text-brand-yellow text-xs font-bold px-2.5 py-0.5 rounded-full">
                              {roleApps.length} Candidates
                            </span>
                          </div>

                          {/* Control Group: Search Candidate Name (Left side of Sort Exp), Sort Exp & Export Role Excel */}
                          <div className="flex flex-wrap items-center gap-3 self-end sm:self-auto">
                            
                            {/* Search Candidate by Name Bar (Left side of Sort Exp) */}
                            <div className="flex items-center gap-1.5 bg-white border border-gray-200 px-3 py-1.5 rounded-xl shadow-sm">
                              <Search className="w-3.5 h-3.5 text-brand-orange shrink-0" />
                              <span className="text-xs font-extrabold text-brand-navy-dark whitespace-nowrap hidden sm:inline">Candidate:</span>
                              <input
                                type="text"
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                                placeholder="Search candidate name..."
                                className="bg-transparent font-bold text-xs text-brand-navy focus:outline-none placeholder-gray-400 w-32 sm:w-44"
                              />
                              {searchQuery && (
                                <button
                                  onClick={() => setSearchQuery('')}
                                  className="text-gray-400 hover:text-red-500 text-xs transition-colors cursor-pointer"
                                  title="Clear Search (Show original state)"
                                >
                                  <X className="w-3.5 h-3.5" />
                                </button>
                              )}
                            </div>

                            {/* Sort Exp Dropdown */}
                            <div className="flex items-center gap-1.5 bg-white border border-gray-200 px-3 py-1.5 rounded-xl shadow-sm">
                              <ArrowUpDown className="w-3.5 h-3.5 text-brand-orange shrink-0" />
                              <span className="text-xs font-extrabold text-brand-navy-dark whitespace-nowrap">Sort Exp:</span>
                              <select
                                value={expSortOrder}
                                onChange={(e) => setExpSortOrder(e.target.value)}
                                className="bg-transparent font-bold text-xs text-brand-navy focus:outline-none cursor-pointer"
                              >
                                <option value="ALL">Default Order</option>
                                <option value="DESC">Highest Experience First (5+ → 0)</option>
                                <option value="ASC">Lowest Experience First (0 → 5+)</option>
                                <option value="5+">Filter: 5+ Years Experience</option>
                                <option value="2-4">Filter: 2-4 Years Experience</option>
                                <option value="1-2">Filter: 1-2 Years Experience</option>
                                <option value="FRESHER">Filter: Fresher / 0 Years</option>
                              </select>
                            </div>

                            {/* Export Role Excel Button */}
                            <button
                              onClick={() => exportApplicationsToExcel(applications, roleTitle)}
                              className="text-xs font-bold text-emerald-700 hover:text-emerald-800 bg-emerald-50 border border-emerald-200 px-3 py-1.5 rounded-xl flex items-center gap-1.5 hover:bg-emerald-100 transition-colors cursor-pointer"
                              title={`Export Excel for ${roleTitle} candidates`}
                            >
                              <FileSpreadsheet className="w-3.5 h-3.5" />
                              <span>Export Role Excel</span>
                            </button>
                          </div>
                        </div>

                        {/* Candidates List for this Job Role */}
                        {roleApps.length === 0 ? (
                          <div className="py-8 text-center bg-gray-100/40 rounded-xl border border-dashed border-gray-200">
                            {searchQuery.trim() ? (
                              <div className="space-y-1">
                                <p className="text-sm font-bold text-red-500 uppercase">Candidate Not Found</p>
                                <p className="text-xs text-gray-400">Erase the name in search bar to return to original state.</p>
                              </div>
                            ) : (
                              <p className="text-xs font-semibold text-gray-400">No candidate applications match the selected experience filter.</p>
                            )}
                          </div>
                        ) : (
                          <div className="space-y-3">
                            {roleApps.map((app) => (
                              <div
                                key={app.id}
                                className="p-4 rounded-xl bg-white border border-gray-200/80 hover:border-brand-navy/30 transition-all shadow-sm flex flex-col md:flex-row justify-between items-start md:items-center gap-3"
                              >
                                <div className="space-y-1.5 max-w-3xl">
                                  <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-sm font-bold text-brand-navy-dark">
                                    <span className="flex items-center gap-1.5 text-base font-black">
                                      <User className="w-4 h-4 text-brand-orange" />
                                      {app.applicant_name}
                                    </span>
                                    <span className="flex items-center gap-1.5 font-semibold text-xs text-gray-600">
                                      <Mail className="w-3.5 h-3.5 text-gray-400" />
                                      {app.applicant_email}
                                    </span>
                                    <span className="flex items-center gap-1.5 font-semibold text-xs text-gray-600">
                                      <Phone className="w-3.5 h-3.5 text-gray-400" />
                                      {app.applicant_phone || 'N/A'}
                                    </span>
                                    <span className="bg-brand-yellow/30 text-brand-navy-dark text-xs font-bold px-2 py-0.5 rounded-md border border-brand-yellow/60">
                                      Exp: {app.experience || 'N/A'}
                                    </span>
                                    <span className="text-xs text-gray-400 font-medium">
                                      Applied: {new Date(app.created_at || Date.now()).toLocaleDateString()}
                                    </span>
                                  </div>
                                </div>

                                <div className="flex items-center gap-2 self-end md:self-center shrink-0">
                                  <button
                                    onClick={() => handleDownloadCV(app)}
                                    className="px-3.5 py-1.5 bg-brand-navy hover:bg-brand-orange text-white text-xs font-bold rounded-xl flex items-center gap-1.5 transition-all shadow-sm cursor-pointer"
                                    title="Download Candidate CV / Resume Record from Supabase"
                                  >
                                    <Download className="w-3.5 h-3.5 text-brand-yellow" />
                                    <span>Download CV / Resume</span>
                                  </button>

                                  <button
                                    onClick={() => handleDeleteApp(app.id)}
                                    className="p-2 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors cursor-pointer"
                                    title="Delete Candidate Record"
                                  >
                                    <Trash2 className="w-4 h-4" />
                                  </button>
                                </div>
                              </div>
                            ))}
                          </div>
                        )}

                      </div>
                    );
                  })}
              </div>
            )}
          </div>
        )}

      </div>
    </div>
  );
};

export default HRDashboard;
