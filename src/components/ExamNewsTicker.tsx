import { useCallback, useEffect, useMemo, useState } from 'react';
import { createPortal } from 'react-dom';
import {
  ArrowUpRight,
  BellRing,
  CalendarClock,
  ExternalLink,
  Pause,
  Play,
  RefreshCw,
  X,
} from 'lucide-react';
import {
  FALLBACK_EVERGREEN_ALERTS,
  LiveExamAlert,
  LiveExamCategory,
  fetchLiveExamAlerts,
  formatAlertDate,
  getModalBadgeClasses,
  getTickerBadgeClasses,
  isSafeExternalUrl,
} from '@/data/liveExamAlerts';
import { useLanguage } from '@/contexts/LanguageContext';
import { RouteState } from '@/types/platform';

interface ExamNewsTickerProps {
  navigate: (next: RouteState) => void;
}

const FILTER_ORDER: Array<'ALL' | LiveExamCategory> = [
  'ALL',
  'UPSC',
  'SSC',
  'NTA / JEE-NEET',
  'CBSE',
  'CUET',
  'CLAT',
  'State PSC',
  'Exam Alert',
];

export function ExamNewsTicker({ navigate }: ExamNewsTickerProps) {
  const { t } = useLanguage();
  const [alerts, setAlerts] = useState<LiveExamAlert[]>(FALLBACK_EVERGREEN_ALERTS);
  const [isLive, setIsLive] = useState(false);
  const [updatedAtMs, setUpdatedAtMs] = useState<number>(Date.now());
  const [loading, setLoading] = useState(true);
  const [paused, setPaused] = useState(false);

  // Modal state
  const [modalOpen, setModalOpen] = useState(false);
  const [selectedAlert, setSelectedAlert] = useState<LiveExamAlert | null>(null);
  const [categoryFilter, setCategoryFilter] = useState<'ALL' | LiveExamCategory>('ALL');

  const loadAlerts = useCallback(async (forceRefresh = false) => {
    setLoading(true);
    const result = await fetchLiveExamAlerts(forceRefresh);
    setAlerts(result.items);
    setIsLive(result.isLive);
    setUpdatedAtMs(result.updatedAtMs);
    setLoading(false);
  }, []);

  useEffect(() => {
    loadAlerts(false);
  }, [loadAlerts]);

  useEffect(() => {
    if (!modalOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setModalOpen(false);
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [modalOpen]);

  const openModalWithAlert = (item: LiveExamAlert | null) => {
    setSelectedAlert(item);
    setCategoryFilter('ALL');
    setModalOpen(true);
  };

  const openStudyPortal = (alert: LiveExamAlert) => {
    setModalOpen(false);
    if (alert.targetPortal === 'cbse') {
      navigate({ page: 'sample-papers' });
    } else if (alert.targetPortal) {
      navigate({ page: 'portal', portalId: alert.targetPortal });
    } else {
      navigate({ page: 'tracker' });
    }
  };

  const availableCategories = useMemo(() => {
    const present = new Set<LiveExamCategory>(alerts.map((a) => a.category));
    return FILTER_ORDER.filter((cat) => cat === 'ALL' || present.has(cat));
  }, [alerts]);

  const filteredAlerts = useMemo(() => {
    if (categoryFilter === 'ALL') return alerts;
    return alerts.filter((a) => a.category === categoryFilter);
  }, [alerts, categoryFilter]);

  const updatedLabel = useMemo(() => {
    const minsAgo = Math.max(0, Math.floor((Date.now() - updatedAtMs) / 60000));
    if (minsAgo < 1) return t('Updated just now', 'अभी अपडेट किया गया');
    if (minsAgo < 60) return `${minsAgo}m ago`;
    return new Date(updatedAtMs).toLocaleTimeString('en-IN', {
      hour: '2-digit',
      minute: '2-digit',
    });
  }, [updatedAtMs, t]);

  // Duplicate list once for seamless continuous marquee loop
  const trackItems = [...alerts, ...alerts];

  return (
    <>
      <div
        role="region"
        aria-label="Live Indian exam alerts"
        className="w-full h-8 sm:h-9 bg-[#0C1322] dark:bg-slate-950 text-slate-100 border-b border-slate-800/90 flex items-center overflow-hidden no-print"
      >
        {/* Left Fixed Pulsing LIVE ALERTS Badge */}
        <button
          type="button"
          onClick={() => openModalWithAlert(null)}
          className="shrink-0 h-full px-2.5 sm:px-3.5 bg-gradient-to-r from-[#B88A24] to-[#D6A83F] text-[#0C1322] text-[10px] sm:text-[11px] font-extrabold tracking-wide uppercase inline-flex items-center gap-1.5 z-10 cursor-pointer hover:brightness-105 transition"
          title={t('Open all live exam alerts', 'सभी लाइव परीक्षा अलर्ट देखें')}
        >
          <span className="relative flex h-2 w-2 shrink-0">
            <span
              className={`animate-ping absolute inline-flex h-full w-full rounded-full opacity-80 ${
                isLive ? 'bg-red-600' : 'bg-[#0C1322]'
              }`}
            />
            <span
              className={`relative inline-flex rounded-full h-2 w-2 ${
                isLive ? 'bg-red-600' : 'bg-[#0C1322]'
              }`}
            />
          </span>
          <BellRing className="w-3 h-3 hidden sm:inline shrink-0" />
          <span className="whitespace-nowrap">
            {isLive ? t('LIVE ALERTS', 'लाइव अलर्ट') : t('EXAM ALERTS', 'परीक्षा अलर्ट')}
          </span>
        </button>

        {/* Scrolling Track (pauses on hover) */}
        <div className="relative flex-1 overflow-hidden h-full flex items-center">
          <div
            className={`flex items-center gap-6 whitespace-nowrap w-max pr-6 ${
              paused ? '' : 'animate-sr1-marquee hover:[animation-play-state:paused]'
            }`}
          >
            {trackItems.map((item, idx) => (
              <button
                key={`${item.id}-${idx}`}
                type="button"
                onClick={() => openModalWithAlert(item)}
                className="inline-flex items-center gap-2 text-[11px] sm:text-xs text-slate-200 hover:text-amber-300 transition-colors cursor-pointer group shrink-0"
              >
                <span
                  className={`px-1.5 py-0.5 rounded text-[9px] sm:text-[10px] font-bold tracking-wide border ${getTickerBadgeClasses(
                    item.category,
                  )}`}
                >
                  {item.category}
                </span>
                <span className="max-w-[520px] truncate">{item.title}</span>
                <span className="text-[10px] text-slate-400 group-hover:text-amber-200 hidden md:inline">
                  — {item.source}
                </span>
                <span className="text-slate-600 text-[10px] font-bold group-hover:text-amber-400">
                  •
                </span>
              </button>
            ))}
          </div>
        </div>

        {/* Right Controls: Pause/Play & View All Modal Trigger */}
        <div className="shrink-0 h-full flex items-center border-l border-slate-800 bg-[#0C1322] dark:bg-slate-950 z-10">
          <button
            type="button"
            onClick={() => setPaused((p) => !p)}
            className="h-full px-2 sm:px-2.5 text-slate-300 hover:text-white transition-colors cursor-pointer inline-flex items-center justify-center"
            aria-label={paused ? 'Resume live alerts ticker' : 'Pause live alerts ticker'}
            title={paused ? t('Play ticker', 'चालू करें') : t('Pause ticker', 'रोकें')}
          >
            {paused ? <Play className="w-3 h-3" /> : <Pause className="w-3 h-3" />}
          </button>
          <button
            type="button"
            onClick={() => openModalWithAlert(null)}
            className="inline-flex items-center gap-1 h-full px-2.5 sm:px-3 border-l border-slate-800 text-[10px] sm:text-[11px] font-bold text-amber-300 hover:text-amber-200 hover:bg-slate-900 whitespace-nowrap cursor-pointer transition-colors"
          >
            <span>{t('View All', 'सभी देखें')}</span>
            <span className="hidden sm:inline text-[10px] text-slate-400">({alerts.length})</span>
          </button>
        </div>
      </div>

      {/* View All Live Exam Alerts Modal (Portal avoids header backdrop clipping) */}
      {modalOpen &&
        typeof document !== 'undefined' &&
        createPortal(
          <div
            className="fixed inset-0 z-[100] bg-slate-950/65 backdrop-blur-sm flex items-center justify-center p-3 sm:p-6 no-print"
            onClick={() => setModalOpen(false)}
            role="dialog"
            aria-modal="true"
            aria-labelledby="sr1-live-alerts-title"
          >
            <div
              className="w-full max-w-2xl max-h-[86vh] flex flex-col rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 shadow-2xl overflow-hidden animate-glass-in"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Modal Header */}
              <div className="flex items-start justify-between gap-3 px-5 py-4 bg-gradient-to-r from-[#0C1322] via-[#1B4D89] to-[#273c75] text-white shrink-0">
                <div className="space-y-1 min-w-0">
                  <div className="flex items-center gap-2">
                    <span className="relative flex h-2.5 w-2.5 shrink-0">
                      <span
                        className={`animate-ping absolute inline-flex h-full w-full rounded-full opacity-75 ${
                          isLive ? 'bg-red-400' : 'bg-amber-300'
                        }`}
                      />
                      <span
                        className={`relative inline-flex rounded-full h-2.5 w-2.5 ${
                          isLive ? 'bg-red-500' : 'bg-amber-400'
                        }`}
                      />
                    </span>
                    <h2 id="sr1-live-alerts-title" className="text-base sm:text-lg font-extrabold">
                      {t('Live Indian Exam Alerts', 'लाइव भारतीय परीक्षा अलर्ट')}
                    </h2>
                  </div>
                  <p className="text-[11px] text-indigo-100">
                    {isLive
                      ? `Live Google News RSS feed · Cached 30 min · ${updatedLabel}`
                      : 'Showing verified official portal links (live feed currently unreachable)'}
                  </p>
                </div>
                <div className="flex items-center gap-1.5 shrink-0">
                  <button
                    type="button"
                    onClick={() => loadAlerts(true)}
                    disabled={loading}
                    className="p-2 rounded-lg bg-white/10 hover:bg-white/20 text-white cursor-pointer disabled:opacity-50"
                    title={t('Refresh live news now', 'अभी रिफ्रेश करें')}
                    aria-label="Refresh live exam alerts"
                  >
                    <RefreshCw className={`w-4 h-4 ${loading ? 'animate-spin' : ''}`} />
                  </button>
                  <button
                    type="button"
                    onClick={() => setModalOpen(false)}
                    className="p-2 rounded-lg bg-white/10 hover:bg-white/20 text-white cursor-pointer"
                    aria-label="Close alerts modal"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
              </div>

              {/* Selected Headline Spotlight */}
              {selectedAlert && (
                <div className="px-5 py-4 bg-amber-50/90 dark:bg-amber-950/35 border-b border-amber-200/80 dark:border-amber-900/60 shrink-0 space-y-2">
                  <div className="flex flex-wrap items-center gap-2 text-[11px]">
                    <span
                      className={`px-2 py-0.5 rounded-full font-bold border ${getModalBadgeClasses(
                        selectedAlert.category,
                      )}`}
                    >
                      {selectedAlert.category}
                    </span>
                    <span className="font-semibold text-slate-600 dark:text-slate-300">
                      {selectedAlert.source}
                    </span>
                    <span className="text-slate-500 dark:text-slate-400 inline-flex items-center gap-1">
                      <CalendarClock className="w-3 h-3" />
                      {formatAlertDate(selectedAlert.pubDate)}
                    </span>
                  </div>
                  <p className="text-sm sm:text-base font-bold text-slate-900 dark:text-white leading-snug">
                    {selectedAlert.title}
                  </p>
                  <div className="flex flex-wrap items-center gap-2 pt-1">
                    {isSafeExternalUrl(selectedAlert.link) && (
                      <a
                        href={selectedAlert.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#0C1322] dark:bg-[#E0B44A] text-white dark:text-[#0C1322] text-xs font-bold hover:opacity-90 transition"
                      >
                        <ExternalLink className="w-3.5 h-3.5" />
                        {selectedAlert.isFallback
                          ? t('Open Official Portal', 'आधिकारिक पोर्टल खोलें')
                          : t('Read Full Article', 'पूरी खबर पढ़ें')}
                      </a>
                    )}
                    {selectedAlert.targetPortal && (
                      <button
                        type="button"
                        onClick={() => openStudyPortal(selectedAlert)}
                        className="inline-flex items-center gap-1 px-3.5 py-2 rounded-lg border border-slate-300 dark:border-slate-600 text-xs font-semibold text-slate-800 dark:text-slate-100 hover:bg-white dark:hover:bg-slate-800 cursor-pointer"
                      >
                        {t('Open Study Material', 'स्टडी मटेरियल खोलें')}
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </button>
                    )}
                  </div>
                </div>
              )}

              {/* Category Filter Pills */}
              <div className="px-5 py-2.5 border-b border-slate-200 dark:border-slate-800 flex items-center gap-1.5 overflow-x-auto no-scrollbar shrink-0 bg-slate-50/80 dark:bg-slate-900/70">
                {availableCategories.map((cat) => {
                  const active = categoryFilter === cat;
                  const count =
                    cat === 'ALL'
                      ? alerts.length
                      : alerts.filter((a) => a.category === cat).length;
                  return (
                    <button
                      key={cat}
                      type="button"
                      onClick={() => setCategoryFilter(cat)}
                      className={`shrink-0 px-3 py-1.5 rounded-full text-[11px] font-bold transition cursor-pointer ${
                        active
                          ? 'bg-[#1B4D89] text-white shadow-sm'
                          : 'bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:border-[#1B4D89]'
                      }`}
                    >
                      {cat === 'ALL' ? `All (${count})` : `${cat} (${count})`}
                    </button>
                  );
                })}
              </div>

              {/* Scrollable Feed List */}
              <div className="flex-1 overflow-y-auto divide-y divide-slate-100 dark:divide-slate-800 px-5 py-1">
                {filteredAlerts.map((item) => {
                  const isHighlighted = selectedAlert?.id === item.id;
                  return (
                    <div
                      key={item.id}
                      className={`py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3 ${
                        isHighlighted ? 'opacity-65' : ''
                      }`}
                    >
                      <div className="min-w-0 space-y-1">
                        <div className="flex flex-wrap items-center gap-2 text-[10px] sm:text-[11px]">
                          <span
                            className={`px-2 py-0.5 rounded-full font-bold border ${getModalBadgeClasses(
                              item.category,
                            )}`}
                          >
                            {item.category}
                          </span>
                          <span className="font-semibold text-slate-500 dark:text-slate-400">
                            {item.source}
                          </span>
                          <span className="text-slate-400 dark:text-slate-500">
                            · {formatAlertDate(item.pubDate)}
                          </span>
                        </div>
                        <p className="text-xs sm:text-sm font-semibold text-slate-900 dark:text-slate-100 leading-snug">
                          {item.title}
                        </p>
                      </div>
                      <div className="flex items-center gap-2 shrink-0">
                        {isSafeExternalUrl(item.link) && (
                          <a
                            href={item.link}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-slate-900 dark:bg-slate-100 text-white dark:text-slate-900 text-[11px] font-bold hover:opacity-90 transition whitespace-nowrap"
                          >
                            {item.isFallback ? t('Portal', 'पोर्टल') : t('Read', 'पढ़ें')}
                            <ExternalLink className="w-3 h-3" />
                          </a>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Modal Footer */}
              <div className="px-5 py-3 border-t border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950/70 flex flex-wrap items-center justify-between gap-2 shrink-0 text-[11px] text-slate-500 dark:text-slate-400">
                <span>
                  {t(
                    'Always confirm final exam dates & admit cards on official commission websites.',
                    'अंतिम तिथियाँ व एडमिट कार्ड हमेशा आधिकारिक वेबसाइट पर सत्यापित करें।',
                  )}
                </span>
                <button
                  type="button"
                  onClick={() => {
                    setModalOpen(false);
                    navigate({ page: 'tracker' });
                  }}
                  className="font-bold text-[#1B4D89] dark:text-[#E0B44A] hover:underline cursor-pointer"
                >
                  {t('Open Exam Tracker →', 'एग्ज़ाम ट्रैकर खोलें →')}
                </button>
              </div>
            </div>
          </div>,
          document.body,
        )}
    </>
  );
}
