import React, { useEffect, useRef, useState } from 'react';
import { Phone, X } from 'lucide-react';
import { ConfirmationResult, RecaptchaVerifier, signInWithPhoneNumber } from 'firebase/auth';
import { BrandMark } from './BrandMark';
import { useAuth } from '@/contexts/AuthContext';
import { auth } from '@/lib/firebase';
import { useLanguage } from '@/contexts/LanguageContext';

export function AuthModal({ open, onClose }: { open: boolean; onClose: () => void }) {
  const { signInWithGoogle, signingIn, authError } = useAuth();
  const { t } = useLanguage();
  const [method, setMethod] = useState<'google' | 'phone'>('google');
  const [phoneNumber, setPhoneNumber] = useState('+91');
  const [otp, setOtp] = useState('');
  const [confirmation, setConfirmation] = useState<ConfirmationResult | null>(null);
  const [phoneBusy, setPhoneBusy] = useState(false);
  const [phoneMsg, setPhoneMsg] = useState('');
  const recaptchaRef = useRef<RecaptchaVerifier | null>(null);

  useEffect(() => {
    if (!open && recaptchaRef.current) {
      try {
        recaptchaRef.current.clear();
      } catch {
        // ignore cleanup error
      }
      recaptchaRef.current = null;
    }
  }, [open]);

  if (!open) return null;

  const handleGoogleSignIn = async () => {
    await signInWithGoogle();
    onClose();
  };

  const handleSendOtp = async (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = phoneNumber.replace(/\s+/g, '');
    if (!/^\+\d{10,14}$/.test(cleaned)) {
      setPhoneMsg(t('Enter a valid phone number with country code (e.g., +919876543210).', 'देश कोड सहित सही मोबाइल नंबर दर्ज करें (जैसे +919876543210)।'));
      return;
    }
    setPhoneBusy(true);
    setPhoneMsg('');
    try {
      if (!recaptchaRef.current) {
        recaptchaRef.current = new RecaptchaVerifier(auth, 'sr1-recaptcha-container', {
          size: 'invisible',
        });
      }
      const result = await signInWithPhoneNumber(auth, cleaned, recaptchaRef.current);
      setConfirmation(result);
      setPhoneMsg(t('OTP sent! Please check your SMS.', 'OTP भेज दिया गया है! कृपया SMS देखें।'));
    } catch (err) {
      const msg = err instanceof Error ? err.message : 'Unable to send OTP.';
      if (msg.includes('operation-not-allowed') || msg.includes('configuration-not-found')) {
        setPhoneMsg(t('Phone OTP is not enabled yet in Firebase Console. Please use Google Sign-In for now.', 'Firebase Console में Phone OTP अभी सक्षम नहीं है। कृपया Google साइन-इन उपयोग करें।'));
      } else {
        setPhoneMsg(msg);
      }
    } finally {
      setPhoneBusy(false);
    }
  };

  const handleVerifyOtp = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!confirmation || otp.trim().length < 4) return;
    setPhoneBusy(true);
    setPhoneMsg('');
    try {
      await confirmation.confirm(otp.trim());
      setConfirmation(null);
      setOtp('');
      onClose();
    } catch {
      setPhoneMsg(t('Invalid OTP code. Please try again.', 'गलत OTP कोड। कृपया पुनः प्रयास करें।'));
    } finally {
      setPhoneBusy(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/55 backdrop-blur-sm p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="auth-modal-title"
    >
      <div className="glass-card bg-white/95 dark:bg-slate-900/95 max-w-md w-full p-7 sm:p-8 relative shadow-2xl">
        <button
          type="button"
          onClick={onClose}
          className="absolute top-4 right-4 p-2 rounded-lg text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
          aria-label="Close sign in dialog"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="mb-5">
          <BrandMark size="md" />
          <h2
            id="auth-modal-title"
            className="font-display text-2xl font-extrabold text-slate-900 dark:text-white mt-4"
          >
            {t('Sign in to sync your learning', 'प्रगति सहेजने हेतु साइन इन करें')}
          </h2>
          <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 mt-1.5 leading-relaxed">
            {t(
              'Sync streaks, spaced revision reminders, mistake bank, bookmarks & CBT reports across devices.',
              'स्ट्रीक, रिवीज़न रिमाइंडर, मिस्टेक बैंक और CBT रिपोर्ट हर डिवाइस पर सिंक करें।',
            )}
          </p>
        </div>

        {/* Auth Method Tabs */}
        <div className="grid grid-cols-2 gap-1 p-1 rounded-xl bg-slate-100 dark:bg-slate-800 mb-5">
          <button
            type="button"
            onClick={() => setMethod('google')}
            className={`py-2 rounded-lg text-xs font-bold transition-all cursor-pointer ${
              method === 'google'
                ? 'bg-[#4F46E5] text-white shadow-sm'
                : 'text-slate-600 dark:text-slate-300'
            }`}
          >
            Google Login
          </button>
          <button
            type="button"
            onClick={() => setMethod('phone')}
            className={`py-2 rounded-lg text-xs font-bold transition-all inline-flex items-center justify-center gap-1.5 cursor-pointer ${
              method === 'phone'
                ? 'bg-[#4F46E5] text-white shadow-sm'
                : 'text-slate-600 dark:text-slate-300'
            }`}
          >
            <Phone className="w-3.5 h-3.5" />
            Phone OTP
          </button>
        </div>

        {authError && (
          <div className="mb-4 p-3 rounded-xl bg-rose-50 dark:bg-rose-950/40 border border-rose-200 dark:border-rose-900 text-xs text-rose-700 dark:text-rose-300">
            {authError}
          </div>
        )}

        {method === 'google' ? (
          <button
            type="button"
            disabled={signingIn}
            onClick={handleGoogleSignIn}
            className="w-full py-3.5 px-4 rounded-xl bg-[#4F46E5] hover:bg-indigo-700 text-white font-bold text-sm shadow-lg shadow-indigo-500/25 transition-all disabled:opacity-60 cursor-pointer"
          >
            {signingIn
              ? t('Opening Google Sign-In…', 'Google साइन-इन खुल रहा है…')
              : t('Continue with Google', 'Google से जारी रखें')}
          </button>
        ) : (
          <div className="space-y-3">
            {!confirmation ? (
              <form onSubmit={handleSendOtp} className="space-y-3">
                <input
                  type="tel"
                  value={phoneNumber}
                  onChange={(e) => setPhoneNumber(e.target.value)}
                  placeholder="+919876543210"
                  className="w-full px-4 py-3 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-sm text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-[#4F46E5]"
                />
                <button
                  type="submit"
                  disabled={phoneBusy}
                  className="w-full py-3 rounded-xl bg-[#4F46E5] hover:bg-indigo-700 text-white font-bold text-sm disabled:opacity-60 cursor-pointer"
                >
                  {phoneBusy ? t('Sending OTP…', 'OTP भेजा जा रहा है…') : t('Send SMS OTP', 'SMS OTP भेजें')}
                </button>
              </form>
            ) : (
              <form onSubmit={handleVerifyOtp} className="space-y-3">
                <input
                  type="text"
                  inputMode="numeric"
                  value={otp}
                  onChange={(e) => setOtp(e.target.value)}
                  placeholder="Enter 6-digit OTP"
                  className="w-full px-4 py-3 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-sm font-mono tracking-widest text-center text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-[#4F46E5]"
                />
                <button
                  type="submit"
                  disabled={phoneBusy}
                  className="w-full py-3 rounded-xl bg-[#10B981] hover:bg-emerald-600 text-white font-bold text-sm disabled:opacity-60 cursor-pointer"
                >
                  {phoneBusy ? t('Verifying…', 'सत्यापन हो रहा है…') : t('Verify OTP & Sign In', 'OTP सत्यापित करें')}
                </button>
              </form>
            )}
            {phoneMsg && (
              <p className="text-xs text-slate-600 dark:text-slate-300 bg-slate-50 dark:bg-slate-800/70 p-2.5 rounded-xl border border-slate-200 dark:border-slate-700">
                {phoneMsg}
              </p>
            )}
          </div>
        )}

        <div id="sr1-recaptcha-container" />

        <p className="text-xs text-slate-500 dark:text-slate-400 mt-5 leading-relaxed">
          {t(
            'You can explore all 7-tab chapters, mindmaps, flashcards & CBT mocks as a guest anytime.',
            'आप बिना साइन-इन किए भी सभी 7-टैब अध्याय, माइंडमैप, फ्लैशकार्ड और मॉक टेस्ट का उपयोग कर सकते हैं।',
          )}
        </p>
      </div>
    </div>
  );
}

