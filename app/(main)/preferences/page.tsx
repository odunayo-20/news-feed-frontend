'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { useQuery } from '@tanstack/react-query';
import { apiFetchClient } from '@/lib/apiClient';
import { fetchUserProfile } from '@/app/actions/users';

export default function PreferencesPage() {
  const { data: user, refetch: refreshUser } = useQuery({
    queryKey: ['user-profile'],
    queryFn: fetchUserProfile,
  });

  const [liveTime, setLiveTime] = useState('--:--:-- EST');
  const [vibe, setVibe] = useState('optimistic');
  const [intensity, setIntensity] = useState(5);
  const [follows, setFollows] = useState<string[]>([]);
  const [blocks, setBlocks] = useState<string[]>([]);
  const [saving, setSaving] = useState(false);

  // Sync state with loaded user profile data
  useEffect(() => {
    if (user) {
      setVibe(user.vibe_profile || 'optimistic');
      setIntensity(user.vibe_intensity || 5);
      setFollows(user.topic_follows || []);
      setBlocks(user.topic_blocks || []);
    }
  }, [user]);

  const vibeOptions = [
    { value: 'optimistic', label: 'Optimistic', desc: 'Inspiring & positive intelligence' },
    { value: 'analytical', label: 'Analytical', desc: 'Deep analysis & strategic data' },
    { value: 'calm', label: 'Calm', desc: 'Relaxed & objective perspectives' },
    { value: 'energized', label: 'Energized', desc: 'Fast-paced & breaking intel' },
  ];

  const commonTopics = [
    'Politics', 'Business', 'Technology', 'Markets', 'Global Affairs',
    'Defense', 'Economics', 'Innovation', 'Intelligence', 'Policy'
  ];

  // Live EST Clock
  useEffect(() => {
    const updateClock = () => {
      const nycTime = new Date().toLocaleTimeString('en-US', {
        timeZone: 'America/New_York',
        hour12: false,
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
      });
      setLiveTime(`${nycTime} EST`);
    };
    updateClock();
    const interval = setInterval(updateClock, 1000);
    return () => clearInterval(interval);
  }, []);

  const handleSaveVibe = async () => {
    setSaving(true);
    try {
      await apiFetchClient('/user/vibe', {
        method: 'PUT',
        body: JSON.stringify({
          vibe_profile: vibe,
          vibe_intensity: intensity
        })
      });
      refreshUser();
      alert('Vibe configuration secured in system.');
    } catch (error) {
      alert('Failed to save vibe configuration.');
    } finally {
      setSaving(false);
    }
  };

  const handleSaveTopics = async () => {
    setSaving(true);
    try {
      await apiFetchClient('/user/topics', {
        method: 'PUT',
        body: JSON.stringify({
          topic_follows: follows,
          topic_blocks: blocks
        })
      });
      refreshUser();
      alert('Topic intelligence streams updated.');
    } catch (error) {
      alert('Failed to save topic preferences.');
    } finally {
      setSaving(false);
    }
  };

  const handleAddTopic = (topic: string) => {
    if (!follows.includes(topic)) {
      setFollows([...follows, topic]);
    }
  };

  const handleRemoveTopic = (topic: string) => {
    setFollows(follows.filter(t => t !== topic));
  };

  const handleBlockTopic = (topic: string) => {
    if (!blocks.includes(topic)) {
      setBlocks([...blocks, topic]);
      setFollows(follows.filter(t => t !== topic));
    }
  };

  const handleUnblockTopic = (topic: string) => {
    setBlocks(blocks.filter(t => t !== topic));
  };

  const handleExportData = async () => {
    try {
      const data = await apiFetchClient('/user/export');
      const jsonString = `data:text/json;charset=utf-8,${encodeURIComponent(JSON.stringify(data, null, 2))}`;
      const downloadAnchor = document.createElement('a');
      downloadAnchor.setAttribute('href', jsonString);
      downloadAnchor.setAttribute('download', `kingnews_personal_archive_${new Date().toISOString().split('T')[0]}.json`);
      document.body.appendChild(downloadAnchor);
      downloadAnchor.click();
      downloadAnchor.remove();
    } catch (error) {
      alert('Failed to export data.');
    }
  };

  const handleDeleteAccount = async () => {
    if (confirm('⚠️ CRITICAL: This action will permanently delete your account and all associated data. Are you absolutely certain? (GDPR Art. 17)')) {
      try {
        await apiFetchClient('/user', {
          method: 'DELETE'
        });
        localStorage.removeItem('auth_token');
        window.location.href = '/register';
      } catch (error) {
        alert('Failed to delete account.');
      }
    }
  };

  return (
    <>

      {/* Header */}
    

      {/* Main Content */}
      <main className="container mx-auto px-4 py-12">
        <div className="max-w-4xl mx-auto space-y-8">
          {/* Page Title */}
          <div className="border-b border-gold-600/30 pb-6">
            <h1 className="text-4xl md:text-5xl font-serif font-bold text-white mb-2">
              Intelligence Configuration Center
            </h1>
            <p className="text-sm font-mono text-gold-400">Customize your executive briefing system parameters</p>
          </div>

          {/* Vibe Matching Section */}
          <section className="bg-presidential-800 border border-slate-800 p-8 space-y-6">
            <div className="flex items-center gap-3 mb-6">
              <span className="w-3 h-3 bg-gold-400"></span>
              <h2 className="text-2xl font-serif font-bold text-white">Vibe Matching Protocol</h2>
            </div>

            <div className="space-y-4">
              <div>
                <label className="block text-sm font-mono font-bold text-gold-400 uppercase tracking-wider mb-3">
                  Select Intelligence Profile
                </label>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  {vibeOptions.map((option) => (
                    <button
                      key={option.value}
                      onClick={() => setVibe(option.value)}
                      className={`p-4 text-left border-2 transition-all rounded-sm ${
                        vibe === option.value
                           ? 'border-gold-500 bg-presidential-950 text-gold-400'
                          : 'border-slate-800 bg-presidential-950/40 hover:border-slate-700 text-slate-300'
                      }`}
                    >
                      <div className="font-bold text-sm mb-1">{option.label}</div>
                      <div className="text-xs text-slate-400">{option.desc}</div>
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <div className="flex items-center justify-between mb-2">
                  <label className="block text-sm font-mono font-bold text-gold-400 uppercase tracking-wider">
                    Filter Intensity
                  </label>
                  <span className="text-lg font-mono font-bold text-gold-400">{intensity}/10</span>
                </div>
                <input
                  type="range"
                  min="1"
                  max="10"
                  value={intensity}
                  onChange={(e) => setIntensity(Number(e.target.value))}
                  className="w-full h-2 bg-presidential-950 border border-slate-800 rounded-full appearance-none cursor-pointer"
                />
                <div className="flex justify-between text-xs font-mono text-slate-500 mt-2">
                  <span>Minimal</span>
                  <span>Maximum</span>
                </div>
              </div>
            </div>

            <button
              onClick={handleSaveVibe}
              disabled={saving}
              className="w-full bg-gold-500 hover:bg-gold-400 disabled:bg-gold-600 text-presidential-950 px-6 py-3 text-sm font-mono font-bold uppercase tracking-wider transition-colors rounded-sm"
            >
              {saving ? 'Securing Configuration...' : 'Save Vibe Configuration'}
            </button>
          </section>

          {/* Topic Intelligence Section */}
          <section className="bg-presidential-800 border border-slate-800 p-8 space-y-6">
            <div className="flex items-center gap-3 mb-6">
              <span className="w-3 h-3 bg-gold-400"></span>
              <h2 className="text-2xl font-serif font-bold text-white">Topic Intelligence Streams</h2>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {/* Following Topics */}
              <div>
                <h3 className="text-sm font-mono font-bold text-gold-400 uppercase tracking-wider mb-4 pb-2 border-b border-slate-800">
                  📡 Monitored Topics ({follows.length})
                </h3>
                <div className="space-y-2 max-h-64 overflow-y-auto">
                  {follows.length === 0 ? (
                    <p className="text-xs text-slate-500 italic">No topics selected yet.</p>
                  ) : (
                    follows.map((topic) => (
                      <div
                        key={topic}
                        className="flex items-center justify-between p-3 bg-presidential-950 border border-slate-800 rounded-sm text-sm"
                      >
                        <span className="text-slate-200">{topic}</span>
                        <div className="flex gap-2">
                          <button
                            onClick={() => handleBlockTopic(topic)}
                            className="text-xs font-mono text-red-400 hover:text-red-300 transition-colors"
                          >
                            Block
                          </button>
                          <button
                            onClick={() => handleRemoveTopic(topic)}
                            className="text-xs font-mono text-slate-400 hover:text-slate-300 transition-colors"
                          >
                            Remove
                          </button>
                        </div>
                      </div>
                    ))
                  )}
                </div>
              </div>

              {/* Blocked Topics */}
              <div>
                <h3 className="text-sm font-mono font-bold text-red-400 uppercase tracking-wider mb-4 pb-2 border-b border-red-900">
                  🚫 Blocked Topics ({blocks.length})
                </h3>
                <div className="space-y-2 max-h-64 overflow-y-auto">
                  {blocks.length === 0 ? (
                    <p className="text-xs text-slate-500 italic">No blocked topics.</p>
                  ) : (
                    blocks.map((topic) => (
                      <div
                        key={topic}
                        className="flex items-center justify-between p-3 bg-red-950/20 border border-red-900/30 rounded-sm text-sm"
                      >
                        <span className="text-slate-400 line-through">{topic}</span>
                        <button
                          onClick={() => handleUnblockTopic(topic)}
                          className="text-xs font-mono text-slate-400 hover:text-slate-300 transition-colors"
                        >
                          Unblock
                        </button>
                      </div>
                    ))
                  )}
                </div>
              </div>
            </div>

            {/* Quick Add Topics */}
            <div className="border-t border-slate-800 pt-6">
              <p className="text-xs font-mono text-gold-400 uppercase tracking-wider mb-3">Add New Intelligence Stream</p>
              <div className="flex flex-wrap gap-2">
                {commonTopics
                  .filter((topic) => !follows.includes(topic) && !blocks.includes(topic))
                  .map((topic) => (
                    <button
                      key={topic}
                      onClick={() => handleAddTopic(topic)}
                      className="px-3 py-1.5 bg-presidential-950 border border-slate-800 text-xs font-mono text-slate-300 hover:border-gold-500 hover:text-gold-400 transition-colors rounded-sm"
                    >
                      + {topic}
                    </button>
                  ))}
              </div>
            </div>

            <button
              onClick={handleSaveTopics}
              disabled={saving}
              className="w-full bg-gold-500 hover:bg-gold-400 disabled:bg-gold-600 text-presidential-950 px-6 py-3 text-sm font-mono font-bold uppercase tracking-wider transition-colors rounded-sm"
            >
              {saving ? 'Updating Streams...' : 'Save Topic Preferences'}
            </button>
          </section>

          {/* GDPR Compliance Section */}
          <section className="bg-red-950/30 border-2 border-red-900/60 p-8 space-y-6 rounded-sm">
            <div className="flex items-center gap-3 mb-6">
              <span className="w-3 h-3 bg-red-500 animate-pulse"></span>
              <h2 className="text-2xl font-serif font-bold text-red-400">Data Sovereignty & GDPR Compliance</h2>
            </div>

            <p className="text-sm text-slate-300">
              Execute your data rights under EU General Data Protection Regulation (GDPR). All operations are permanent and logged for compliance audit trails.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <button
                onClick={handleExportData}
                className="border-2 border-slate-600 hover:border-gold-500 text-slate-300 hover:text-gold-400 px-6 py-3 text-sm font-mono font-bold uppercase transition-colors rounded-sm"
              >
                📥 Export Personal Data (Art. 20)
              </button>
              <button
                onClick={handleDeleteAccount}
                className="bg-red-900/40 border-2 border-red-700 hover:bg-red-900/60 hover:border-red-500 text-red-300 hover:text-red-200 px-6 py-3 text-sm font-mono font-bold uppercase transition-colors rounded-sm"
              >
                ⚠️ Permanent Account Deletion (Art. 17)
              </button>
            </div>

            <div className="bg-presidential-950 border border-slate-800 p-4 rounded-sm text-xs font-mono text-slate-500">
              <p className="mb-2">
                <span className="text-gold-400">Data Retention:</span> Your preferences and reading history are retained for system optimization.
              </p>
              <p>
                <span className="text-gold-400">Compliance:</span> All data operations are logged and compliant with GDPR Articles 15-22.
              </p>
            </div>
          </section>
        </div>
      </main>

      {/* Footer */}
     
    </>
  );
}