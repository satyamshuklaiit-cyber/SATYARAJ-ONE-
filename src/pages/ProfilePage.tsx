import { useState } from 'react';
import { LogOut } from 'lucide-react';
import { useAuth } from '@/contexts/AuthContext';
import { RouteState, StudyLanguage } from '@/types/platform';

export function ProfilePage({
  navigate,
  onOpenAuth,
}: {
  navigate: (next: RouteState) => void;
  onOpenAuth: () => void;
}) {
  const { firebaseUser, profile, isAdmin, updateProfileState, signOut } = useAuth();
  const [displayName, setDisplayName] = useState(profile?.displayName || '');
  const [language, setLanguage] = useState<StudyLanguage>(profile?.language || 'en');
  const [dailyTarget, setDailyTarget] = useState(profile?.dailyTargetMinutes || 90);
  const [selectedClass, setSelectedClass] = useState(profile?.selectedClass || 12);
  const [saving, setSaving] = useState(false);
  const [savedNotice, setSavedNotice] = useState<string | null>(null);

  if (!firebaseUser || !profile) {
    return (
      <div className="max-w-[700px] mx-auto px-4 py-20 text-center space-y-4">
        <h1 className="font-editorial text-3xl font-semibold text-[#0C1322] dark:text-white">
          Student Profile &amp; Preferences
        </h1>
        <p className="text-sm text-slate-600 dark:text-slate-300">
          Sign in with Google to customize your class, language, daily target, and sync settings across web and mobile.
        </p>
        <button
          type="button"
          onClick={onOpenAuth}
          className="px-6 py-2.5 text-sm font-semibold rounded-lg bg-[#0C1322] dark:bg-[#E0B44A] text-white dark:text-[#0C1322] cursor-pointer"
        >
          Sign In with Google
        </button>
      </div>
    );
  }

  const handleSave = async () => {
    setSaving(true);
    setSavedNotice(null);
    try {
      await updateProfileState({
        displayName: displayName.trim() || profile.displayName,
        language,
        dailyTargetMinutes: Number(dailyTarget),
        selectedClass: Number(selectedClass),
      });
      setSavedNotice('Profile preferences saved and synced to Firestore.');
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="max-w-[820px] mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      <div className="pb-6 border-b border-slate-200 dark:border-slate-800 flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-xs text-[#B88A24] dark:text-[#E0B44A] font-medium">
            {isAdmin ? 'Verified Administrator Account' : 'Student Account'} · Synced Across Web &amp; App
          </p>
          <h1 className="font-editorial text-3xl font-semibold text-[#0C1322] dark:text-white mt-1">
            Profile &amp; Settings
          </h1>
          <p className="text-sm text-slate-500 mt-1">{profile.email}</p>
        </div>
        <button
          type="button"
          onClick={async () => {
            await signOut();
            navigate({ page: 'home' });
          }}
          className="inline-flex items-center gap-2 px-4 py-2 text-xs font-medium rounded-lg border border-slate-300 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
        >
          <LogOut className="w-4 h-4" />
          Sign Out
        </button>
      </div>

      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 sm:p-8 space-y-5">
        <label className="block text-sm space-y-1.5">
          <span className="font-medium text-[#0C1322] dark:text-white">Full Name</span>
          <input
            type="text"
            value={displayName}
            onChange={(e) => setDisplayName(e.target.value)}
            className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-transparent"
          />
        </label>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <label className="block text-sm space-y-1.5">
            <span className="font-medium text-[#0C1322] dark:text-white">Active Class</span>
            <select
              value={selectedClass}
              onChange={(e) => setSelectedClass(Number(e.target.value))}
              className="w-full px-3 py-2.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900"
            >
              {Array.from({ length: 12 }, (_, i) => i + 1).map((lvl) => (
                <option key={lvl} value={lvl}>
                  Class {lvl}
                </option>
              ))}
            </select>
          </label>

          <label className="block text-sm space-y-1.5">
            <span className="font-medium text-[#0C1322] dark:text-white">Study Language</span>
            <select
              value={language}
              onChange={(e) => setLanguage(e.target.value as StudyLanguage)}
              className="w-full px-3 py-2.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900"
            >
              <option value="en">English</option>
              <option value="hi">Hindi (हिन्दी)</option>
              <option value="hinglish">Hinglish</option>
            </select>
          </label>

          <label className="block text-sm space-y-1.5">
            <span className="font-medium text-[#0C1322] dark:text-white">Daily Target (min)</span>
            <input
              type="number"
              min={15}
              max={480}
              value={dailyTarget}
              onChange={(e) => setDailyTarget(Number(e.target.value) || 60)}
              className="w-full px-3 py-2.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-transparent font-mono tabular-nums"
            />
          </label>
        </div>

        {savedNotice && (
          <p className="text-xs font-medium text-emerald-700 dark:text-emerald-400">
            {savedNotice}
          </p>
        )}

        <div className="pt-4 border-t border-slate-200 dark:border-slate-800 flex flex-wrap justify-between gap-3">
          <button
            type="button"
            onClick={() => navigate({ page: 'class', classLevel: selectedClass })}
            className="text-sm font-medium text-[#1B4D89] dark:text-[#E0B44A] hover:underline cursor-pointer"
          >
            Customize Stream &amp; Subjects →
          </button>
          <button
            type="button"
            disabled={saving}
            onClick={handleSave}
            className="px-6 py-2.5 text-sm font-semibold rounded-lg bg-[#0C1322] dark:bg-[#E0B44A] text-white dark:text-[#0C1322] cursor-pointer"
          >
            {saving ? 'Saving…' : 'Save Preferences'}
          </button>
        </div>
      </div>
    </div>
  );
}
