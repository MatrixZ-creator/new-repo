import { supabase, isSupabaseConfigured } from './supabase';

const LOCAL_STORAGE_KEY = 'funflips_jobs_cache';
const LOCAL_APPLICATIONS_KEY = 'funflips_applications_cache';

// Jobs Storage Helpers
export const getLocalJobs = () => {
  try {
    const saved = localStorage.getItem(LOCAL_STORAGE_KEY);
    if (saved) return JSON.parse(saved);
  } catch (e) {
    console.error('Error reading local jobs', e);
  }
  localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify([]));
  return [];
};

export const saveLocalJob = (newJob) => {
  const current = getLocalJobs();
  const updated = [newJob, ...current];
  localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(updated));
  return updated;
};

export const removeLocalJob = (id) => {
  const current = getLocalJobs();
  const updated = current.filter(j => String(j.id) !== String(id));
  localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(updated));
  return updated;
};

export const fetchJobs = async (includeExpired = false) => {
  let allJobs = [];

  if (isSupabaseConfigured) {
    try {
      const { data, error } = await supabase
        .from('jobs')
        .select('*')
        .order('created_at', { ascending: false });

      if (!error && data) {
        localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(data));
        allJobs = data;
      } else {
        if (error) console.warn('Supabase jobs fetch error:', error.message || error);
        allJobs = getLocalJobs();
      }
    } catch (err) {
      console.warn('Supabase fetch failed, falling back to local storage', err);
      allJobs = getLocalJobs();
    }
  } else {
    allJobs = getLocalJobs();
  }

  if (includeExpired) {
    return { data: allJobs, error: null };
  }

  // Filter out jobs whose expires_at is past current time
  const now = new Date();
  const activeJobs = allJobs.filter(j => {
    if (!j.expires_at) return true;
    return new Date(j.expires_at) > now;
  });

  return { data: activeJobs, error: null };
};

export const createJob = async (jobData) => {
  try {
    const { data, error } = await supabase
      .from('jobs')
      .insert([
        {
          title: jobData.title,
          department: jobData.department || 'General',
          location: jobData.location || 'India',
          type: jobData.type || 'Full Time',
          experience: jobData.experience || '1-3 Years',
          expires_at: jobData.expires_at || null,
          description: jobData.description || '',
          responsibilities: jobData.responsibilities || '',
          skills: jobData.skills || '',
        },
      ])
      .select()
      .single();

    if (error) {
      console.error('Supabase save error:', error);
      return { data: null, error: `Failed to save job: ${error.message}` };
    }

    console.log('Job saved to Supabase:', data);
    return { data, error: null };
  } catch (error) {
    console.error('Save job error:', error);
    return { data: null, error: 'Unable to save job to Supabase.' };
  }
};

export const deleteJob = async (id) => {
  if (isSupabaseConfigured) {
    try {
      const { data, error } = await supabase
        .from('jobs')
        .delete()
        .eq('id', id)
        .select();

      if (error) {
        console.error('Supabase delete job error:', error);

        return {
          data: null,
          error: error.message
        };
      }

      // Remove from localStorage only after Supabase succeeds
      const updated = removeLocalJob(id);

      return {
        data,
        error: null
      };
    } catch (err) {
      console.error('Delete job error:', err);

      return {
        data: null,
        error: err.message || 'Unable to delete job.'
      };
    }
  }

  // Local-only mode
  const updated = removeLocalJob(id);

  return {
    data: updated,
    error: null
  };
};

// Candidate Applications Storage Helpers
export const getLocalApplications = () => {
  try {
    const saved = localStorage.getItem(LOCAL_APPLICATIONS_KEY);
    if (saved) return JSON.parse(saved);
  } catch (e) {
    console.error('Error reading local applications', e);
  }
  return [];
};

export const saveLocalApplication = (appData) => {
  const current = getLocalApplications();
  const updated = [appData, ...current];
  localStorage.setItem(LOCAL_APPLICATIONS_KEY, JSON.stringify(updated));
  return updated;
};

export const removeLocalApplication = (id) => {
  const current = getLocalApplications();
  const updated = current.filter(a => String(a.id) !== String(id));
  localStorage.setItem(LOCAL_APPLICATIONS_KEY, JSON.stringify(updated));
  return updated;
};

export const submitApplication = async (formData) => {
  try {
    let resumePath = null;

    // Upload resume to Supabase Storage
    if (formData.resumeFile) {
      const file = formData.resumeFile;

      const fileExt = file.name.split('.').pop();
      const safeName = file.name
        .replace(/[^a-zA-Z0-9.-]/g, '_')
        .replace(/\s+/g, '_');

      const uniqueFileName = `${Date.now()}_${safeName}`;

      resumePath = `${formData.job_id || 'general'}/${uniqueFileName}`;

      const { error: uploadError } = await supabase.storage
        .from('resumes')
        .upload(resumePath, file, {
          cacheControl: '3600',
          upsert: false,
          contentType: file.type
        });

      if (uploadError) {
        console.error('Resume upload error:', uploadError);

        return {
          data: null,
          error: `Resume upload failed: ${uploadError.message}`
        };
      }
    }

    // Save candidate application details
    const appPayload = {
      job_id: formData.job_id || '',
      job_title: formData.job_title || 'General Position',
      applicant_name: formData.applicant_name,
      applicant_email: formData.applicant_email,
      applicant_phone: formData.applicant_phone || 'N/A',
      experience: formData.experience || 'N/A',
      notes: formData.notes || '',
      resume_path: resumePath,
      created_at: new Date().toISOString()
    };

    const { error } = await supabase
      .from('job_applications')
      .insert([appPayload]);

    if (error) {
      console.error('Application save error:', error);

      // Delete uploaded resume if database insertion failed
      if (resumePath) {
        await supabase.storage
          .from('resumes')
          .remove([resumePath]);
      }

      return {
        data: null,
        error: `Failed to save application: ${error.message}`
      };
    }

    saveLocalApplication(appPayload);

    return {
      data: appPayload,
      error: null,
      source: 'supabase'
    };

  } catch (error) {
    console.error('Submit application error:', error);

    return {
      data: null,
      error: 'Unable to submit application.'
    };
  }
};

export const fetchApplications = async () => {
  const { data, error } = await supabase
    .from('job_applications')
    .select('*')
    .order('created_at', { ascending: false });

  if (error) {
    console.error('Fetch applications error:', error);

    return {
      data: [],
      error: error.message
    };
  }

  return {
    data: data || [],
    error: null
  };
};

export const deleteApplication = async (id) => {
  if (isSupabaseConfigured) {
    try {
      // 1. Get the candidate first so we know the CV path
      const { data: application, error: fetchError } = await supabase
        .from('job_applications')
        .select('id, resume_path')
        .eq('id', id)
        .single();

      if (fetchError) {
        console.error('Fetch candidate before delete failed:', fetchError);

        return {
          data: null,
          error: fetchError.message
        };
      }

      // 2. Delete CV / Resume from Supabase Storage
      if (application?.resume_path) {
        const { error: storageError } = await supabase.storage
          .from('resumes')
          .remove([application.resume_path]);

        if (storageError) {
          console.error('Resume delete failed:', storageError);

          return {
            data: null,
            error: `Unable to delete CV / Resume: ${storageError.message}`
          };
        }
      }

      // 3. Delete candidate record from job_applications
      const { error: deleteError } = await supabase
        .from('job_applications')
        .delete()
        .eq('id', id);

      if (deleteError) {
        console.error('Candidate delete failed:', deleteError);

        return {
          data: null,
          error: deleteError.message
        };
      }

      // 4. Remove local copy
      const updated = removeLocalApplication(id);

      return {
        data: updated,
        error: null
      };

    } catch (err) {
      console.error('Delete candidate error:', err);

      return {
        data: null,
        error: err.message || 'Unable to delete candidate.'
      };
    }
  }

  // Local-only mode
  const updated = removeLocalApplication(id);

  return {
    data: updated,
    error: null
  };
};

export const deleteAllApplications = async () => {
  if (isSupabaseConfigured) {
    try {
      // 1. Get all applications and their resume paths
      const { data: applications, error: fetchError } = await supabase
        .from('job_applications')
        .select('id, resume_path');

      if (fetchError) {
        console.error('Fetch all candidates failed:', fetchError);

        return {
          data: null,
          error: fetchError.message
        };
      }

      // 2. Collect all CV paths
      const resumePaths = (applications || [])
        .map(app => app.resume_path)
        .filter(Boolean);

      // 3. Delete all CV / Resume files
      if (resumePaths.length > 0) {
        const { error: storageError } = await supabase.storage
          .from('resumes')
          .remove(resumePaths);

        if (storageError) {
          console.error('Delete all resumes failed:', storageError);

          return {
            data: null,
            error: `Unable to delete CV / Resume files: ${storageError.message}`
          };
        }
      }

      // 4. Delete all candidate application records
      if (applications && applications.length > 0) {
        const ids = applications.map(app => app.id);

        const { error: deleteError } = await supabase
          .from('job_applications')
          .delete()
          .in('id', ids);

        if (deleteError) {
          console.error('Delete all candidates failed:', deleteError);

          return {
            data: null,
            error: deleteError.message
          };
        }
      }

      // 5. Clear local cache
      localStorage.setItem(
        LOCAL_APPLICATIONS_KEY,
        JSON.stringify([])
      );

      return {
        data: [],
        error: null
      };

    } catch (err) {
      console.error('Delete all candidates error:', err);

      return {
        data: null,
        error: err.message || 'Unable to delete all candidates.'
      };
    }
  }

  // Local-only mode
  localStorage.setItem(
    LOCAL_APPLICATIONS_KEY,
    JSON.stringify([])
  );

  return {
    data: [],
    error: null
  };
};

// Advanced Excel / CSV Exporter with precise 9-column grid layout & phone number formatting
export const exportApplicationsToExcel = (applicationsList, filterJobTitle = null) => {
  if (!applicationsList || applicationsList.length === 0) {
    alert('No candidate applications available to export.');
    return;
  }

  // Filter if specific job title selected
  let targetApps = applicationsList;
  if (filterJobTitle && filterJobTitle !== 'ALL') {
    targetApps = applicationsList.filter(app => (app.job_title || '').trim().toLowerCase() === filterJobTitle.trim().toLowerCase());
  }

  if (targetApps.length === 0) {
    alert(`No candidate applications found for position: ${filterJobTitle}`);
    return;
  }

  // Group applications compiling same type of job titles together
  const groupedByTitle = {};
  targetApps.forEach(app => {
    const title = (app.job_title || 'Unspecified Role').trim();
    if (!groupedByTitle[title]) {
      groupedByTitle[title] = [];
    }
    groupedByTitle[title].push(app);
  });

  const totalCols = 9;
  const padRow = (arr) => {
    const res = [...arr];
    while (res.length < totalCols) {
      res.push('""');
    }
    return res.join(',');
  };

  const csvLines = [];

  // UTF-8 BOM for Microsoft Excel compatibility
  csvLines.push('\uFEFF' + padRow(['"=== FUN FLIPS RECRUITMENT - CANDIDATE APPLICATIONS COMPILATION REPORT ==="']));
  csvLines.push(padRow(['"Report Title:"', '"Fun Flips HR Candidate Database Export"']));
  csvLines.push(padRow(['"Generated Date & Time:"', `"${new Date().toLocaleString()}"`]));
  csvLines.push(padRow(['"Total Candidates Compiled:"', `"${targetApps.length}"`]));
  csvLines.push(padRow(['"Total Job Positions:"', `"${Object.keys(groupedByTitle).length}"`]));
  csvLines.push(padRow([]));

  // Summary Table: Candidate Count by Job Position
  csvLines.push(padRow(['"=== SUMMARY: CANDIDATE COUNT BY JOB POSITION ==="']));
  csvLines.push(padRow(['"S.No."', '"Job Position / Role"', '"Compiled Candidates Count"']));

  let summaryIdx = 1;
  Object.keys(groupedByTitle).sort().forEach(title => {
    csvLines.push(padRow([
      `"${summaryIdx++}"`,
      `"${title.replace(/"/g, '""')}"`,
      `"${groupedByTitle[title].length} Candidates"`
    ]));
  });

  csvLines.push(padRow([]));
  csvLines.push(padRow(['"----------------------------------------------------------------------------------------------------"']));
  csvLines.push(padRow([]));

  // Detailed Candidate Listings Grouped by Job Position
  const mainHeaders = [
    'S.No.',
    'Application ID',
    'Job Position',
    'Candidate Name',
    'Email Address',
    'Phone Number',
    'Experience',
    'Resume Link / Notes',
    'Submission Date & Time'
  ];

  Object.keys(groupedByTitle).sort().forEach(title => {
    const roleApps = groupedByTitle[title];

    // Group Header
    csvLines.push(padRow([`"=== COMPILED JOB ROLE: ${title.toUpperCase()} (${roleApps.length} CANDIDATES) ==="`]));
    csvLines.push(mainHeaders.map(h => `"${h}"`).join(','));

    let candidateIdx = 1;
    roleApps.forEach(app => {
      // Format phone number to prevent scientific notation in Excel (e.g. 9.2E+09)
      const rawPhone = (app.applicant_phone || 'N/A').trim();
      let formattedPhone = `"${rawPhone.replace(/"/g, '""')}"`;
      if (rawPhone !== 'N/A') {
        const cleanNum = rawPhone.replace(/[^\d+]/g, '');
        formattedPhone = `="'+${cleanNum.replace(/^\+/, '')}"`;
      }

      // Clean up multiline notes into a single line string for Excel
      const cleanNotes = (app.notes || '').replace(/[\r\n]+/g, ' | ').replace(/"/g, '""');

      const row = [
        `"${candidateIdx++}"`,
        `"${(app.id || '').replace(/"/g, '""')}"`,
        `"${(app.job_title || '').replace(/"/g, '""')}"`,
        `"${(app.applicant_name || '').replace(/"/g, '""')}"`,
        `"${(app.applicant_email || '').replace(/"/g, '""')}"`,
        formattedPhone,
        `"${(app.experience || '').replace(/"/g, '""')}"`,
        `"${cleanNotes}"`,
        `"${new Date(app.created_at || Date.now()).toLocaleString().replace(/"/g, '""')}"`
      ];

      csvLines.push(row.join(','));
    });

    csvLines.push(padRow([])); // Blank row between compiled positions
  });

  const csvContent = csvLines.join('\r\n');
  const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);

  const link = document.createElement('a');
  link.setAttribute('href', url);
  const titleClean = filterJobTitle && filterJobTitle !== 'ALL' ? filterJobTitle.replace(/[^a-zA-Z0-9]/g, '_') : 'Compiled_Job_Titles';
  const dateStr = new Date().toISOString().slice(0, 10);
  link.setAttribute('download', `FunFlips_${titleClean}_Applications_${dateStr}.csv`);
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
};
