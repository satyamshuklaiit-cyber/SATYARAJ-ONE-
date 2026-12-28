import { X } from 'lucide-react';
import { BrandMark } from './BrandMark';
import { useAuth } from '@/contexts/AuthContext';

export function AuthModal({ open, onClose }: { open: boolean; onClose: () => void }) {
  const { signInWithGoogle, signingIn, authError } = useAuth();

  if (!open) return null;

  const handleSignIn = async () => {
    await signInWithGoogle();
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/55 backdrop-blur-sm p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="auth-modal-title"
    >
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl max-w-md w-full p-8 relative">
        <button
          type="button"
          onClick={onClose}
          className="absolute top-4 right-4 p-2 rounded-lg text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
          aria-label="Close sign in dialog"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="mb-6">
          <BrandMark size="lg" />
          <h2
            id="auth-modal-title"
            className="font-editorial text-2xl font-semibold text-[#0C1322] dark:text-white mt-4"
          >
            Sign in to sync your learning
          </h2>
          <p className="text-sm text-slate-600 dark:text-slate-300 mt-2 leading-relaxed">
            Use one Google account across the SatyaRaj ONE mobile app and website to synchronize your class, subjects, language, notes, bookmarks, timed tests, and report cards.
          </p>
        </div>

        {authError && (
          <div className="mb-4 p-3 rounded-lg bg-red-50 dark:bg-red-950/40 border border-red-200 dark:border-red-900 text-xs text-red-700 dark:text-red-300">
            {authError}
          </div>
        )}

        <button
          type="button"
          disabled={signingIn}
          onClick={handleSignIn}
          className="w-full py-3 px-4 rounded-lg bg-[#0C1322] dark:bg-[#E0B44A] text-white dark:text-[#0C1322] font-semibold text-sm hover:bg-[#1B4D89] dark:hover:bg-[#d1a236] transition-colors disabled:opacity-60 cursor-pointer"
        >
          {signingIn ? 'Opening Google Sign-In…' : 'Continue with Google'}
        </button>

        <p className="text-xs text-slate-500 dark:text-slate-400 mt-5 leading-relaxed">
          You can browse CBSE syllabi, flagship notes, and sample practice questions as a guest. Sign in whenever you want cloud progress tracking, test report cards, and personalized analytics.
        </p>
      </div>
    </div>
  );
}
