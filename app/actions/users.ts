'use server';

import { getSessionToken } from './auth';

const API_URL = process.env.LARAVEL_API_URL;

export async function fetchUserProfile() {
  try {
    const token = await getSessionToken();
    if (!token) {
      return null;
    }

    const res = await fetch(`${API_URL}/user`, {
      headers: {
        'Authorization': `Bearer ${token}`,
        'Accept': 'application/json',
      },
    });

    if (!res.ok) {
      if (res.status === 401 || res.status === 403) {
        return null;
      }
      throw new Error(`Failed to fetch user profile, status: ${res.status}`);
    }

    const json = await res.json();
    return json.data;
  } catch (error) {
    console.error('Error fetching user profile:', error);
    return null;
  }
}

export async function updateVibeAction(data: { vibe_profile: string; vibe_intensity: number }) {
  const token = await getSessionToken();
  const res = await fetch(`${API_URL}/user/vibe`, {
    method: 'PUT',
    headers: {
      'Authorization': `Bearer ${token}`,
      'Content-Type': 'application/json',
      'Accept': 'application/json',
    },
    body: JSON.stringify(data),
  });
  if (!res.ok) throw new Error('Failed to update vibe');
  return res.json();
}

export async function updateTopicsAction(data: { topic_follows: string[]; topic_blocks: string[] }) {
  const token = await getSessionToken();
  const res = await fetch(`${API_URL}/user/topics`, {
    method: 'PUT',
    headers: {
      'Authorization': `Bearer ${token}`,
      'Content-Type': 'application/json',
      'Accept': 'application/json',
    },
    body: JSON.stringify(data),
  });
  if (!res.ok) throw new Error('Failed to update topics');
  return res.json();
}