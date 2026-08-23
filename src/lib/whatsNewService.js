import { supabase, isSupabaseConfigured } from './supabase';

const LOCAL_WHATSNEW_KEY = 'funflips_whatsnew_cache';

// Initial default announcements if none exist
const DEFAULT_POSTS = [];

// Calculate starts_at ISO timestamp from schedule option
export const calculateStartsAt = (scheduleStr) => {
  const now = Date.now();
  if (!scheduleStr || scheduleStr === 'now') {
    return new Date(now).toISOString();
  }
  switch (scheduleStr) {
    case '10sec':
      return new Date(now + 10 * 1000).toISOString();
    case '20sec':
      return new Date(now + 20 * 1000).toISOString();
    case '1min':
      return new Date(now + 60 * 1000).toISOString();
    case '5min':
      return new Date(now + 5 * 60 * 1000).toISOString();
    case '1hour':
      return new Date(now + 60 * 60 * 1000).toISOString();
    case '1day':
      return new Date(now + 24 * 60 * 60 * 1000).toISOString();
    default:
      return new Date(now).toISOString();
  }
};

// Calculate expires_at ISO timestamp from a duration option relative to starts_at
export const calculateExpiresAt = (durationStr, startsAtIso = null) => {
  if (!durationStr || durationStr === 'never') return null;
  const baseTime = startsAtIso ? new Date(startsAtIso).getTime() : Date.now();
  switch (durationStr) {
    case '20sec':
      return new Date(baseTime + 20 * 1000).toISOString();
    case '1min':
      return new Date(baseTime + 60 * 1000).toISOString();
    case '5min':
      return new Date(baseTime + 5 * 60 * 1000).toISOString();
    case '1hour':
      return new Date(baseTime + 60 * 60 * 1000).toISOString();
    case '1day':
      return new Date(baseTime + 24 * 60 * 60 * 1000).toISOString();
    case '7days':
      return new Date(baseTime + 7 * 24 * 60 * 60 * 1000).toISOString();
    case '30days':
      return new Date(baseTime + 30 * 24 * 60 * 60 * 1000).toISOString();
    default:
      return null;
  }
};

// Status helper for Marketing Team UI
export const getWhatsNewPostStatus = (startsAt, expiresAt, nowTime = Date.now()) => {
  const now = new Date(nowTime);
  
  if (startsAt && new Date(startsAt) > now) {
    const diff = new Date(startsAt) - now;
    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
    const minutes = Math.floor((diff / 1000 / 60) % 60);
    const seconds = Math.floor((diff / 1000) % 60);
    
    let timeStr = `${seconds}s`;
    if (days > 0) timeStr = `${days}d ${hours}h`;
    else if (hours > 0) timeStr = `${hours}h ${minutes}m`;
    else if (minutes > 0) timeStr = `${minutes}m ${seconds}s`;

    return {
      type: 'scheduled',
      label: `Scheduled (Visible in ${timeStr})`,
      timeStr: timeStr
    };
  }

  if (expiresAt && new Date(expiresAt) <= now) {
    return {
      type: 'expired',
      label: 'EXPIRED (Auto-Removed)',
      timeStr: 'Expired'
    };
  }

  if (expiresAt) {
    const diff = new Date(expiresAt) - now;
    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
    const minutes = Math.floor((diff / 1000 / 60) % 60);
    const seconds = Math.floor((diff / 1000) % 60);

    let timeStr = `${seconds}s left`;
    if (days > 0) timeStr = `${days}d ${hours}h left`;
    else if (hours > 0) timeStr = `${hours}h ${minutes}m left`;
    else if (minutes > 0) timeStr = `${minutes}m ${seconds}s left`;

    return {
      type: 'active',
      label: `Live Active (${timeStr})`,
      timeStr: timeStr
    };
  }

  return {
    type: 'active',
    label: 'Live Active (Permanent)',
    timeStr: 'Permanent'
  };
};

// Helper: Get posts from local storage
export const getLocalWhatsNewPosts = () => {
  try {
    const saved = localStorage.getItem(LOCAL_WHATSNEW_KEY);
    if (saved) {
      const parsed = JSON.parse(saved);
      if (Array.isArray(parsed)) {
        // Filter out legacy default mock cards if present
        const customOnly = parsed.filter((item) => !String(item.id).startsWith('default-'));
        return customOnly;
      }
    }
  } catch (e) {
    console.error('Error reading local WhatsNew cache:', e);
  }
  return [];
};

// Helper: Save local post
export const saveLocalWhatsNewPost = (newPost) => {
  const current = getLocalWhatsNewPosts();
  const updated = [newPost, ...current];
  localStorage.setItem(LOCAL_WHATSNEW_KEY, JSON.stringify(updated));
  return updated;
};

// Helper: Delete local post
export const removeLocalWhatsNewPost = (id) => {
  const current = getLocalWhatsNewPosts();
  const updated = current.filter((item) => String(item.id) !== String(id));
  localStorage.setItem(LOCAL_WHATSNEW_KEY, JSON.stringify(updated));
  return updated;
};

// Main API: Fetch posts (for public user view or marketing view)
export const fetchWhatsNewPosts = async (includeAllForMarketing = false) => {
  let allPosts = [];

  if (isSupabaseConfigured) {
    try {
      const { data, error } = await supabase
        .from('whats_new_posts')
        .select('*')
        .order('created_at', { ascending: false });

      if (!error && data && data.length > 0) {
        localStorage.setItem(LOCAL_WHATSNEW_KEY, JSON.stringify(data));
        allPosts = data;
      } else {
        if (error) {
          console.warn('Supabase fetch whats_new_posts error/warning:', error.message || error);
        }
        allPosts = getLocalWhatsNewPosts();
      }
    } catch (err) {
      console.warn('Supabase fetch failed, falling back to local storage cache', err);
      allPosts = getLocalWhatsNewPosts();
    }
  } else {
    allPosts = getLocalWhatsNewPosts();
  }

  if (includeAllForMarketing) {
    return { data: allPosts, error: null };
  }

  // Filter posts for public user view:
  // Visible ONLY if starts_at <= now AND (expires_at is null OR expires_at > now)
  const now = new Date();
  const visiblePosts = allPosts.filter((p) => {
    const isStarted = !p.starts_at || new Date(p.starts_at) <= now;
    const isNotExpired = !p.expires_at || new Date(p.expires_at) > now;
    return isStarted && isNotExpired;
  });

  return { data: visiblePosts, error: null };
};

// Main API: Create new post
export const createWhatsNewPost = async (postData) => {
  const newPostObj = {
    title: postData.title,
    description: postData.description,
    image_url: postData.image_url,
    created_at: new Date().toISOString(),
    starts_at: postData.starts_at || new Date().toISOString(),
    expires_at: postData.expires_at || null
  };

  if (isSupabaseConfigured) {
    try {
      const { data, error } = await supabase
        .from('whats_new_posts')
        .insert([newPostObj])
        .select()
        .single();

      if (!error && data) {
        saveLocalWhatsNewPost(data);
        return { data, error: null };
      } else {
        console.warn('Supabase insert failed, saving to local cache instead:', error?.message);
        const fallbackObj = { id: `local-${Date.now()}`, ...newPostObj };
        saveLocalWhatsNewPost(fallbackObj);
        return { data: fallbackObj, error: null };
      }
    } catch (err) {
      console.warn('Supabase create error, saving locally:', err);
      const fallbackObj = { id: `local-${Date.now()}`, ...newPostObj };
      saveLocalWhatsNewPost(fallbackObj);
      return { data: fallbackObj, error: null };
    }
  } else {
    const fallbackObj = { id: `local-${Date.now()}`, ...newPostObj };
    saveLocalWhatsNewPost(fallbackObj);
    return { data: fallbackObj, error: null };
  }
};

// Main API: Delete post
export const deleteWhatsNewPost = async (id) => {
  if (!isSupabaseConfigured || !supabase) {
    const updatedLocal = removeLocalWhatsNewPost(id);
    return { data: updatedLocal, error: null };
  }

  try {
    // 1. Get the post first so we know its image URL
    const { data: post, error: fetchError } = await supabase
      .from('whats_new_posts')
      .select('id, image_url')
      .eq('id', id)
      .single();

    if (fetchError) {
      console.error('Failed to find post:', fetchError);
      return {
        data: null,
        error: fetchError.message,
      };
    }

    // 2. Delete image from Supabase Storage
    if (
      post?.image_url &&
      post.image_url.includes('/storage/v1/object/public/whats-new-images/')
    ) {
      const marker =
        '/storage/v1/object/public/whats-new-images/';

      const imagePath = decodeURIComponent(
        post.image_url.split(marker)[1]
      );

      if (imagePath) {
        const { error: storageError } = await supabase.storage
          .from('whats-new-images')
          .remove([imagePath]);

        if (storageError) {
          console.error(
            'Storage image delete failed:',
            storageError
          );

          return {
            data: null,
            error: storageError.message,
          };
        }
      }
    }

    // 3. Delete database row
    const { error: deleteError } = await supabase
      .from('whats_new_posts')
      .delete()
      .eq('id', id);

    if (deleteError) {
      console.error(
        'Database post delete failed:',
        deleteError
      );

      return {
        data: null,
        error: deleteError.message,
      };
    }

    // 4. Remove from local cache
    const updatedLocal = removeLocalWhatsNewPost(id);

    return {
      data: updatedLocal,
      error: null,
    };

  } catch (err) {
    console.error('Delete announcement error:', err);

    return {
      data: null,
      error: err.message || 'Failed to delete announcement.',
    };
  }
};
