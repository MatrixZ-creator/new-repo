import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { UserCheck, MapPin, Briefcase, Clock, Sparkles, CheckCircle2, ArrowRight, X, Phone, Mail, User, FileText, Info, Building2, ListChecks, Award, Timer, Upload, AlertCircle } from 'lucide-react';
import { fetchJobs, submitApplication } from '../lib/jobsService';

// Helper for formatted remaining time string with live seconds support
const formatTimeRemaining = (expiresAt, nowTime = Date.now()) => {
  if (!expiresAt) return null;
  const diff = new Date(expiresAt) - new Date(nowTime);
  if (diff <= 0) return 'Expiring Soon';
  
  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
  const minutes = Math.floor((diff / 1000 / 60) % 60);
  const seconds = Math.floor((diff / 1000) % 60);

  if (days > 0) return `${days}d ${hours}h left`;
  if (hours > 0) return `${hours}h ${minutes}m left`;
  if (minutes > 0) return `${minutes}m ${seconds}s left`;
  return `${seconds}s left`;
};

const Careers = () => {
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [nowTime, setNowTime] = useState(Date.now());
  
  // Modals state
  const [selectedJob, setSelectedJob] = useState(null); // Application Form Modal
  const [viewingDetailJob, setViewingDetailJob] = useState(null); // Read About Detail Modal
  
  const [submittingApp, setSubmittingApp] = useState(false);
  const [appliedSuccess, setAppliedSuccess] = useState(false);

  // Form State
  const [applicantName, setApplicantName] = useState('');
  const [applicantEmail, setApplicantEmail] = useState('');
  const [applicantPhone, setApplicantPhone] = useState('+91-');
  const [experience, setExperience] = useState('2-4 Years');
  const [notes, setNotes] = useState('');

  // CV/Resume Upload State (< 1.5MB validation)
  const [resumeFile, setResumeFile] = useState(null);
  const [resumeFileName, setResumeFileName] = useState('');
  const [fileError, setFileError] = useState('');

  // 1-second ticker for real-time live seconds countdown & instant auto-removal
  useEffect(() => {
    const timer = setInterval(() => setNowTime(Date.now()), 1000);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    loadJobs();
  }, []);

  const loadJobs = async () => {
    setLoading(true);
    const { data } = await fetchJobs(); // Automatically auto-removes expired jobs
    if (data) {
      setJobs(data);
    }
    setLoading(false);
  };

  // Filter active jobs in real-time based on live 1-sec ticker
  const activeJobsList = jobs.filter(j => {
    if (!j.expires_at) return true;
    return new Date(j.expires_at) > new Date(nowTime);
  });

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    setFileError('');
    if (!file) return;

    // Check size limit: 1.5MB = 1.5 * 1024 * 1024 bytes = 1572864 bytes
    if (file.size > 1.5 * 1024 * 1024) {
      setFileError('File size exceeds 1.5MB limit. Please upload a smaller CV/Resume file.');
      setResumeFile(null);
      setResumeFileName('');
      e.target.value = '';
      return;
    }

    setResumeFile(file);
    setResumeFileName(file.name);
  };

  const handlePhoneChange = (e) => {
    let val = e.target.value;
    if (!val.startsWith('+91-')) {
      const digitsOnly = val.replace(/[^\d]/g, '');
      const cleanDigits = digitsOnly.startsWith('91') ? digitsOnly.slice(2) : digitsOnly;
      val = '+91-' + cleanDigits.slice(0, 10);
    } else {
      const rest = val.slice(4).replace(/[^\d]/g, '').slice(0, 10);
      val = '+91-' + rest;
    }
    setApplicantPhone(val);
  };

  const handleApplySubmit = async (e) => {
    e.preventDefault();

    if (!applicantName || !applicantEmail) return;

    if (!resumeFile) {
      setFileError('Please upload your CV / Resume before submitting.');
      return;
    }

    setSubmittingApp(true);
    setFileError('');

    const result = await submitApplication({
      job_id: selectedJob.id,
      job_title: selectedJob.title,
      applicant_name: applicantName.trim(),
      applicant_email: applicantEmail.trim(),
      applicant_phone: applicantPhone.trim() || 'N/A',
      experience: experience,
      notes: notes.trim(),

      // Send actual File object
      resumeFile: resumeFile
    });

    setSubmittingApp(false);

    if (result.error) {
      setFileError(result.error);
      return;
    }

    setAppliedSuccess(true);

    setTimeout(() => {
      setAppliedSuccess(false);
      setSelectedJob(null);

      setApplicantName('');
      setApplicantEmail('');
      setApplicantPhone('+91-');
      setExperience('2-4 Years');
      setNotes('');

      setResumeFile(null);
      setResumeFileName('');
      setFileError('');
    }, 2500);
  };

  return (
    <div className="bg-brand-yellow min-h-screen py-16 sm:py-24 px-4 sm:px-6 md:px-12 lg:px-16 xl:px-24 font-sans relative overflow-hidden">
      
      {/* Top Action Bar: HR Login Button */}
      <div className="max-w-5xl mx-auto flex justify-end mb-6 relative z-20">
        <Link
          to="/careers/login"
          className="inline-flex items-center gap-2 bg-brand-navy hover:bg-brand-navy-dark text-white px-4 py-2 rounded-xl font-semibold text-xs sm:text-sm transition-all shadow-md hover:shadow-lg border border-white/20 group"
          title="Employee / HR Login Portal"
        >
          <UserCheck className="w-4 h-4 text-brand-yellow group-hover:scale-105 transition-transform" />
          <span>Employee / HR Login</span>
        </Link>
      </div>

      <div className="w-full max-w-5xl mx-auto relative z-10 text-center">
        
        {/* Main Hero Header */}
        <h1 className="text-3xl sm:text-5xl md:text-6xl font-extrabold text-brand-navy-dark uppercase tracking-tight mb-2">
          Join The Squad
        </h1>
        <p className="text-xs sm:text-sm md:text-base font-medium text-brand-navy-dark/80 mb-8 max-w-xl mx-auto leading-relaxed">
          Explore open career opportunities and join our team at Fun Flips.
        </p>
        
        {/* Open Positions Container */}
        <div className="bg-white rounded-3xl p-6 sm:p-10 md:p-12 shadow-xl w-full text-left relative overflow-hidden border border-gray-100">
          
          <div className="mb-6 pb-5 border-b border-gray-200">
            <div>
              <span className="text-brand-orange text-xs font-bold uppercase tracking-wider block mb-1">
                Careers at Fun Flips
              </span>
              <h2 className="text-xl sm:text-3xl font-bold text-brand-navy-dark">
                Open Positions ({activeJobsList.length})
              </h2>
            </div>
          </div>

          {loading ? (
            <div className="py-12 text-center text-gray-400 font-medium">Loading open positions...</div>
          ) : activeJobsList.length === 0 ? (
            <div className="py-12 text-center text-gray-500 font-medium">
              No open positions at this moment. Check back soon!
            </div>
          ) : (
            <div className="space-y-4">
              {activeJobsList.map((job) => {
                const timeRemaining = formatTimeRemaining(job.expires_at, nowTime);

                return (
                  <div
                    key={job.id}
                    className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 p-5 rounded-2xl bg-gray-50/80 border border-gray-200/80 hover:border-brand-orange/40 hover:bg-white transition-all shadow-sm hover:shadow-md group"
                  >
                    <div className="space-y-1.5 max-w-xl">
                      <div className="flex flex-wrap items-center gap-2">
                        <h3 className="text-lg sm:text-xl font-bold text-brand-navy-dark group-hover:text-brand-orange transition-colors">
                          {job.title}
                        </h3>
                        {job.department && (
                          <span className="bg-brand-yellow/30 text-brand-navy-dark text-[11px] font-semibold uppercase px-2.5 py-0.5 rounded-md border border-brand-yellow/60">
                            {job.department}
                          </span>
                        )}
                        {timeRemaining && (
                          <span className="bg-amber-100 text-amber-900 border border-amber-300 text-xs sm:text-sm font-bold uppercase px-3 py-1 rounded-lg flex items-center gap-1.5 shadow-sm">
                            <Timer className="w-4 h-4 text-brand-orange shrink-0 animate-pulse" />
                            <span>{timeRemaining}</span>
                          </span>
                        )}
                      </div>

                      <div className="flex flex-wrap items-center gap-x-5 gap-y-1 text-xs sm:text-sm text-gray-500 font-medium">
                        <span className="flex items-center gap-1.5">
                          <MapPin className="w-4 h-4 text-brand-orange" />
                          {job.location}
                        </span>
                        <span className="flex items-center gap-1.5">
                          <Clock className="w-4 h-4 text-gray-400" />
                          {job.type}
                        </span>
                        <span className="flex items-center gap-1.5">
                          <Briefcase className="w-4 h-4 text-gray-400" />
                          {job.experience}
                        </span>
                      </div>
                    </div>

                    {/* Card Actions: Read About & Apply Now */}
                    <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2 shrink-0 self-start md:self-center w-full sm:w-auto">
                      <button
                        onClick={() => setViewingDetailJob(job)}
                        className="bg-gray-100 hover:bg-brand-navy hover:text-white text-brand-navy px-4 py-2 rounded-xl font-semibold text-xs sm:text-sm transition-all shadow-sm cursor-pointer flex items-center justify-center gap-1.5 group/btn"
                      >
                        <FileText className="w-4 h-4 text-brand-orange group-hover/btn:text-brand-yellow transition-colors" />
                        <span>Read Details</span>
                      </button>

                      <button
                        onClick={() => setSelectedJob(job)}
                        className="bg-brand-orange hover:bg-brand-navy text-white px-5 py-2 rounded-xl font-semibold text-xs sm:text-sm transition-all shadow-md hover:shadow-lg cursor-pointer flex items-center justify-center gap-1.5"
                      >
                        <span>Apply Now</span>
                        <ArrowRight className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          )}

        </div>

      </div>

      {/* READ ABOUT JOB DETAILS MODAL */}
      {viewingDetailJob && (
        <div className="fixed inset-0 bg-black/75 backdrop-blur-md z-50 flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-white rounded-3xl p-6 sm:p-8 max-w-2xl w-full shadow-2xl relative border border-gray-100 font-sans my-8 text-left max-h-[90vh] flex flex-col">
            
            {/* Close Button */}
            <button
              onClick={() => setViewingDetailJob(null)}
              className="absolute top-5 right-5 text-gray-400 hover:text-brand-navy p-1.5 rounded-full cursor-pointer bg-gray-100 hover:bg-gray-200 transition-colors z-10"
            >
              <X className="w-5 h-5" />
            </button>

            {/* Modal Header */}
            <div className="border-b border-gray-100 pb-5 mb-5 pr-8">
              <div className="inline-flex items-center gap-1.5 bg-brand-yellow/30 text-brand-navy-dark px-3 py-1 rounded-full text-xs font-black uppercase mb-2 border border-brand-yellow/50">
                <Info className="w-3.5 h-3.5 text-brand-orange" /> Complete Job Details
              </div>
              <h2 className="text-2xl sm:text-4xl font-display font-black text-brand-navy-dark uppercase">
                {viewingDetailJob.title}
              </h2>

              <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-xs sm:text-sm text-gray-600 font-bold mt-3">
                <span className="flex items-center gap-1 bg-gray-100 px-3 py-1 rounded-lg">
                  <Building2 className="w-4 h-4 text-brand-orange" />
                  {viewingDetailJob.department || 'General'}
                </span>
                <span className="flex items-center gap-1 bg-gray-100 px-3 py-1 rounded-lg">
                  <MapPin className="w-4 h-4 text-brand-orange" />
                  {viewingDetailJob.location}
                </span>
                <span className="flex items-center gap-1 bg-gray-100 px-3 py-1 rounded-lg">
                  <Clock className="w-4 h-4 text-gray-400" />
                  {viewingDetailJob.type}
                </span>
                <span className="flex items-center gap-1 bg-gray-100 px-3 py-1 rounded-lg">
                  <Briefcase className="w-4 h-4 text-gray-400" />
                  {viewingDetailJob.experience}
                </span>
              </div>
            </div>

            {/* Scrollable Details Content */}
            <div className="overflow-y-auto pr-2 space-y-6 text-gray-700 font-normal text-sm sm:text-base leading-relaxed flex-grow">
              
              {/* Job Overview */}
              <div>
                <h4 className="text-xs font-black uppercase text-brand-orange tracking-widest mb-2">
                  Job Overview
                </h4>
                <div className="whitespace-pre-line bg-gray-50/80 p-4 rounded-2xl border border-gray-200 font-medium text-brand-navy-dark text-xs sm:text-sm">
                  {viewingDetailJob.description || 'No summary specified for this position.'}
                </div>
              </div>

              {/* Key Responsibilities */}
              {viewingDetailJob.responsibilities && (
                <div>
                  <h4 className="text-xs font-black uppercase text-brand-navy-dark tracking-widest mb-2 flex items-center gap-1.5">
                    <ListChecks className="w-4 h-4 text-brand-orange" />
                    <span>Key Responsibilities</span>
                  </h4>
                  <div className="whitespace-pre-line bg-brand-yellow/10 p-4 rounded-2xl border border-brand-yellow/30 font-medium text-brand-navy-dark text-xs sm:text-sm">
                    {viewingDetailJob.responsibilities}
                  </div>
                </div>
              )}

              {/* Required Skills & Qualifications */}
              {viewingDetailJob.skills && (
                <div>
                  <h4 className="text-xs font-black uppercase text-brand-navy-dark tracking-widest mb-2 flex items-center gap-1.5">
                    <Award className="w-4 h-4 text-brand-blue" />
                    <span>Required Skills & Qualifications</span>
                  </h4>
                  <div className="whitespace-pre-line bg-blue-50/60 p-4 rounded-2xl border border-blue-200/80 font-medium text-brand-navy-dark text-xs sm:text-sm">
                    {viewingDetailJob.skills}
                  </div>
                </div>
              )}

              {/* Why Work at Fun Flips */}
              <div className="bg-brand-orange/10 p-4 rounded-2xl border border-brand-orange/30 flex items-start gap-3">
                <Sparkles className="w-5 h-5 text-brand-orange shrink-0 mt-0.5" />
                <div className="text-xs sm:text-sm font-semibold text-brand-navy-dark">
                  <span className="font-extrabold block">Why Work at Fun Flips?</span>
                  Join a high-growth snack innovator backed by 125+ years of JK Organisation legacy. Competitive compensation, collaborative environment, and rapid career progression.
                </div>
              </div>

            </div>

            {/* Modal Action Footer */}
            <div className="pt-5 mt-5 border-t border-gray-100 flex flex-col sm:flex-row justify-between items-center gap-3 shrink-0">
              <button
                onClick={() => setViewingDetailJob(null)}
                className="w-full sm:w-auto px-6 py-2.5 rounded-full font-bold text-xs sm:text-sm text-gray-500 hover:text-brand-navy bg-gray-100 hover:bg-gray-200 transition-colors cursor-pointer"
              >
                Close
              </button>

              <button
                onClick={() => {
                  const jobToApply = viewingDetailJob;
                  setViewingDetailJob(null);
                  setSelectedJob(jobToApply);
                }}
                className="w-full sm:w-auto bg-brand-orange hover:bg-brand-navy text-white px-8 py-3 rounded-full font-extrabold uppercase text-xs sm:text-sm tracking-wider transition-all duration-300 shadow-md hover:shadow-lg cursor-pointer flex items-center justify-center gap-2"
              >
                <span>Proceed to Apply</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>

          </div>
        </div>
      )}

      {/* Candidate Google-Form Styled Application Modal */}
      {selectedJob && (
        <div className="fixed inset-0 bg-black/70 backdrop-blur-md z-50 flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-white rounded-3xl p-6 sm:p-8 max-w-xl w-full shadow-2xl relative border border-gray-100 font-sans my-8">
            <button
              onClick={() => setSelectedJob(null)}
              className="absolute top-5 right-5 text-gray-400 hover:text-brand-navy p-1.5 rounded-full cursor-pointer bg-gray-100 hover:bg-gray-200 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>

            {appliedSuccess ? (
              <div className="py-10 text-center space-y-4">
                <div className="w-16 h-16 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto shadow-inner">
                  <CheckCircle2 className="w-10 h-10" />
                </div>
                <h3 className="text-2xl font-black text-brand-navy-dark uppercase">
                  Application Submitted!
                </h3>
                <p className="text-sm text-gray-600 font-medium max-w-sm mx-auto">
                  Thank you, <span className="font-bold text-brand-navy">{applicantName}</span>! Your application for <span className="font-bold text-brand-orange">{selectedJob.title}</span> has been saved to the HR candidate database.
                </p>
              </div>
            ) : (
              <div>
                <div className="border-b border-gray-100 pb-4 mb-6">
                  <div className="inline-flex items-center gap-1.5 bg-brand-orange/10 text-brand-orange px-3 py-1 rounded-full text-xs font-black uppercase mb-2">
                    <Sparkles className="w-3.5 h-3.5" /> Official Application Form
                  </div>
                  <h3 className="text-2xl font-black text-brand-navy-dark uppercase">
                    {selectedJob.title}
                  </h3>
                  <p className="text-xs text-gray-500 font-bold mt-0.5">
                    {selectedJob.location} • {selectedJob.department}
                  </p>
                </div>

                <form onSubmit={handleApplySubmit} className="space-y-4 text-left">
                  <div>
                    <label className="block text-xs font-extrabold uppercase text-brand-navy-dark mb-1">
                      Full Name *
                    </label>
                    <div className="relative">
                      <User className="w-4 h-4 text-gray-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                      <input
                        type="text"
                        required
                        value={applicantName}
                        onChange={(e) => setApplicantName(e.target.value)}
                        placeholder="e.g. Rahul Sharma"
                        className="w-full pl-10 pr-4 py-3 bg-gray-50 border border-gray-200 rounded-2xl font-bold text-sm text-brand-navy focus:outline-none focus:border-brand-orange focus:bg-white"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label className="block text-xs font-extrabold uppercase text-brand-navy-dark mb-1">
                        Email Address *
                      </label>
                      <div className="relative">
                        <Mail className="w-4 h-4 text-gray-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                        <input
                          type="email"
                          required
                          value={applicantEmail}
                          onChange={(e) => setApplicantEmail(e.target.value)}
                          placeholder="e.g. rahul@example.com"
                          className="w-full pl-10 pr-4 py-3 bg-gray-50 border border-gray-200 rounded-2xl font-bold text-xs text-brand-navy focus:outline-none focus:border-brand-orange focus:bg-white"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-extrabold uppercase text-brand-navy-dark mb-1">
                        Phone Number *
                      </label>
                      <div className="relative">
                        <Phone className="w-4 h-4 text-gray-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                        <input
                          type="tel"
                          required
                          value={applicantPhone}
                          onChange={handlePhoneChange}
                          placeholder="+91-9876543210"
                          maxLength={14}
                          className="w-full pl-10 pr-4 py-3 bg-gray-50 border border-gray-200 rounded-2xl font-bold text-xs text-brand-navy focus:outline-none focus:border-brand-orange focus:bg-white"
                        />
                      </div>
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-extrabold uppercase text-brand-navy-dark mb-1">
                      Total Work Experience
                    </label>
                    <select
                      value={experience}
                      onChange={(e) => setExperience(e.target.value)}
                      className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-2xl font-bold text-xs text-brand-navy focus:outline-none focus:border-brand-orange cursor-pointer"
                    >
                      <option value="Fresher / 0 Years">Fresher / 0 Years</option>
                      <option value="1-2 Years">1-2 Years</option>
                      <option value="2-4 Years">2-4 Years</option>
                      <option value="5+ Years">5+ Years</option>
                    </select>
                  </div>

                  {/* Upload CV / Resume File Selector (< 1.5MB validation & Green Color feedback) */}
                  <div>
                    <label className="block text-xs font-extrabold uppercase text-brand-navy-dark mb-1">
                      Upload CV / Resume (Size &lt; 1.5MB) <span className="text-red-500">*</span>
                    </label>
                    
                    <div
                      className={`relative border-2 border-dashed rounded-2xl p-4 transition-all flex flex-col items-center justify-center text-center cursor-pointer ${
                        resumeFile
                          ? 'bg-emerald-50/90 border-emerald-500 text-emerald-800 shadow-sm'
                          : fileError
                          ? 'bg-red-50 border-red-400 text-red-700'
                          : 'bg-gray-50 border-gray-300 hover:border-brand-orange hover:bg-white'
                      }`}
                    >
                      <input
                        type="file"
                        required
                        accept=".pdf,.doc,.docx,.jpg,.jpeg,.png,.txt"
                        onChange={handleFileChange}
                        className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10"
                      />

                      {resumeFile ? (
                        <div className="flex items-center gap-2 text-emerald-700 font-bold text-xs sm:text-sm">
                          <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
                          <span className="truncate max-w-[200px] sm:max-w-[300px] text-emerald-900 font-black">{resumeFileName}</span>
                          <span className="bg-emerald-600 text-white text-[10px] font-black px-2.5 py-0.5 rounded-full shrink-0">
                            {(resumeFile.size / 1024).toFixed(1)} KB (Uploaded)
                          </span>
                        </div>
                      ) : (
                        <div className="space-y-1">
                          <div className="flex items-center justify-center gap-1.5 text-xs font-extrabold text-brand-navy">
                            <Upload className="w-4 h-4 text-brand-orange" />
                            <span>Click or Drag & Drop CV/Resume file here</span>
                          </div>
                          <p className="text-[11px] text-gray-500 font-medium">
                            Supported: PDF, DOC, DOCX, TXT, PNG, JPG (Max Limit &lt; 1.5MB)
                          </p>
                        </div>
                      )}
                    </div>

                    {fileError && (
                      <p className="text-xs font-bold text-red-600 mt-1 flex items-center gap-1">
                        <AlertCircle className="w-3.5 h-3.5" />
                        <span>{fileError}</span>
                      </p>
                    )}
                  </div>

                  <button
                    type="submit"
                    disabled={submittingApp}
                    className="w-full bg-brand-orange hover:bg-brand-navy text-white font-extrabold py-3.5 rounded-2xl uppercase tracking-wider text-sm transition-all shadow-lg hover:shadow-xl cursor-pointer disabled:opacity-50 mt-2"
                  >
                    {submittingApp ? 'Saving Response...' : 'Submit Application'}
                  </button>
                </form>
              </div>
            )}
          </div>
        </div>
      )}

    </div>
  );
};

export default Careers;
