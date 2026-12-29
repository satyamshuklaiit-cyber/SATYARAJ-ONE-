import { useEffect, useMemo, useState } from 'react';
import { Loader2, RefreshCw, Shield } from 'lucide-react';
import { useAuth } from '@/contexts/AuthContext';
import { getSubjectsForClass } from '@/data/cbseSyllabus';
import { listAllFlagshipContents } from '@/data/flagshipContent';
import { VERIFIED_QUESTION_BANK } from '@/data/questionBank';
import { type DocumentData, type QueryDocumentSnapshot } from 'firebase/firestore';
import {
  fetchAcademicConfig,
  getVerifiedQuestionCount,
  listFirestoreQuestionsPage,
  listStoredTopicContentsPage,
  listStudentsPageForAdmin,
  saveAcademicConfigAdmin,
  saveQuestionAdmin,
  saveTopicContentAdmin,
} from '@/lib/firestoreService';
import {
  QuestionItem,
  RoutePath,
  StoredTopicContent,
  StudyLanguage,
  UserProfile,
  countMeaningfulWords,
  countMindMapWords,
} from '@/types/platform';
import { AdminUniversalPage } from '@/pages/AdminUniversalPage';
import { AdminBlogsPanel } from '@/pages/AdminBlogsPanel';
import { AdminEditorialRegistryPanel } from '@/pages/AdminEditorialRegistryPanel';
import { RouteState } from '@/types/platform';

type AdminTab = 'studio' | 'registry' | 'blogs' | 'audit' | 'students' | 'questions' | 'session';

export function AdminCmsPage({
  onOpenAuth,
  onNavigate,
  onNavigateRoute,
}: {
  onOpenAuth: () => void;
  onNavigate?: (path: RoutePath, opts?: { universalChapterId?: string }) => void;
  onNavigateRoute?: (next: RouteState) => void;
}) {
  const { firebaseUser, isAdmin } = useAuth();
  const [tab, setTab] = useState<AdminTab>('studio');
  const [students, setStudents] = useState<UserProfile[]>([]);
  const [storedContents, setStoredContents] = useState<StoredTopicContent[]>([]);
  const [remoteQuestions, setRemoteQuestions] = useState<QuestionItem[]>([]);
  const [verifiedQCount, setVerifiedQCount] = useState<number | null>(null);
  const [studentsCursor, setStudentsCursor] = useState<QueryDocumentSnapshot<DocumentData> | null>(null);
  const [studentsHasMore, setStudentsHasMore] = useState(false);
  const [studentsLoaded, setStudentsLoaded] = useState(false);
  const [contentsCursor, setContentsCursor] = useState<QueryDocumentSnapshot<DocumentData> | null>(null);
  const [contentsHasMore, setContentsHasMore] = useState(false);
  const [contentsLoaded, setContentsLoaded] = useState(false);
  const [questionsCursor, setQuestionsCursor] = useState<QueryDocumentSnapshot<DocumentData> | null>(null);
  const [questionsHasMore, setQuestionsHasMore] = useState(false);
  const [questionsLoaded, setQuestionsLoaded] = useState(false);
  const [loadingMore, setLoadingMore] = useState(false);
  const [sessionForm, setSessionForm] = useState({
    session: '2026-27',
    noticeTitle: 'CBSE Academic Session 2026–27 Active',
    noticeBody: 'Full syllabus guides and 5 to 120-minute tests are open for Classes 1–12.',
  });
  const [busyTopicId, setBusyTopicId] = useState<string | null>(null);
  const [statusMessage, setStatusMessage] = useState<string | null>(null);
  const [newQPrompt, setNewQPrompt] = useState('');
  const [newQOptions, setNewQOptions] = useState<[string, string, string, string]>(['', '', '', '']);
  const [newQCorrect, setNewQCorrect] = useState(0);
  const [newQExplanation, setNewQExplanation] = useState('');

  useEffect(() => {
    if (!isAdmin) return;
    fetchAcademicConfig()
      .then((cfg) => {
        if (cfg) setSessionForm(cfg);
      })
      .catch(() => undefined);
  }, [isAdmin]);

  useEffect(() => {
    if (!isAdmin) return;
    if (tab === 'students' && !studentsLoaded) {
      listStudentsPageForAdmin(25)
        .then((page) => {
          setStudents(page.items);
          setStudentsCursor(page.lastDoc);
          setStudentsHasMore(page.hasMore);
          setStudentsLoaded(true);
        })
        .catch(() => undefined);
    } else if (tab === 'audit' && !contentsLoaded) {
      listStoredTopicContentsPage(50)
        .then((page) => {
          setStoredContents(page.items);
          setContentsCursor(page.lastDoc);
          setContentsHasMore(page.hasMore);
          setContentsLoaded(true);
        })
        .catch(() => undefined);
    } else if (tab === 'questions' && !questionsLoaded) {
      Promise.all([
        listFirestoreQuestionsPage(25),
        getVerifiedQuestionCount().catch(() => null),
      ])
        .then(([page, total]) => {
          setRemoteQuestions(page.items);
          setQuestionsCursor(page.lastDoc);
          setQuestionsHasMore(page.hasMore);
          setVerifiedQCount(total);
          setQuestionsLoaded(true);
        })
        .catch(() => undefined);
    }
  }, [isAdmin, tab, studentsLoaded, contentsLoaded, questionsLoaded]);

  const loadMoreStudents = async () => {
    if (!studentsCursor || loadingMore) return;
    setLoadingMore(true);
    try {
      const page = await listStudentsPageForAdmin(25, studentsCursor);
      setStudents((prev) => [...prev, ...page.items]);
      setStudentsCursor(page.lastDoc);
      setStudentsHasMore(page.hasMore);
    } finally {
      setLoadingMore(false);
    }
  };

  const loadMoreContents = async () => {
    if (!contentsCursor || loadingMore) return;
    setLoadingMore(true);
    try {
      const page = await listStoredTopicContentsPage(50, contentsCursor);
      setStoredContents((prev) => [...prev, ...page.items]);
      setContentsCursor(page.lastDoc);
      setContentsHasMore(page.hasMore);
    } finally {
      setLoadingMore(false);
    }
  };

  const loadMoreQuestions = async () => {
    if (!questionsCursor || loadingMore) return;
    setLoadingMore(true);
    try {
      const page = await listFirestoreQuestionsPage(25, questionsCursor);
      setRemoteQuestions((prev) => [...prev, ...page.items]);
      setQuestionsCursor(page.lastDoc);
      setQuestionsHasMore(page.hasMore);
    } finally {
      setLoadingMore(false);
    }
  };

  const auditRows = useMemo(() => {
    const flagshipMap = new Map(
      listAllFlagshipContents().map((c) => [`${c.topicId}__${c.language}`, c]),
    );
    const dbMap = new Map(storedContents.map((c) => [`${c.topicId}__${c.language}`, c]));
    const rows: Array<{
      classLevel: number;
      subjectId: string;
      subjectName: string;
      chapterId: string;
      chapterTitle: string;
      topicId: string;
      topicTitle: string;
      detailed: number;
      revision: number;
      mindMap: number;
      status: string;
    }> = [];

    for (const lvl of [12, 10]) {
      for (const subj of getSubjectsForClass(lvl)) {
        for (const ch of subj.chapters) {
          for (const t of ch.topics) {
            const key = `${t.id}__en`;
            const rec = dbMap.get(key) || flagshipMap.get(key);
            rows.push({
              classLevel: lvl,
              subjectId: subj.id,
              subjectName: subj.name,
              chapterId: ch.id,
              chapterTitle: ch.title,
              topicId: t.id,
              topicTitle: t.title,
              detailed: rec?.detailedWordCount || 0,
              revision: rec?.revisionWordCount || 0,
              mindMap: rec?.mindMapWordCount || 0,
              status: rec?.status || 'incomplete',
            });
          }
        }
      }
    }
    return rows;
  }, [storedContents]);

  if (!firebaseUser) {
    return (
      <div className="max-w-[780px] mx-auto px-4 py-20 text-center space-y-5">
        <Shield className="w-8 h-8 text-[#B88A24] mx-auto" />
        <h1 className="font-editorial text-3xl font-semibold text-[#0C1322] dark:text-white">
          Admin CMS Sign-In Required
        </h1>
        <p className="text-sm text-slate-600 dark:text-slate-300">
          Sign in with an authorized administrator Google account to manage students, approve 1,000+ word educational materials, curate the question bank, and update academic sessions.
        </p>
        <button
          type="button"
          onClick={onOpenAuth}
          className="px-6 py-2.5 text-sm font-semibold rounded-lg bg-[#0C1322] dark:bg-[#E0B44A] text-white dark:text-[#0C1322] cursor-pointer"
        >
          Sign In
        </button>
      </div>
    );
  }

  if (!isAdmin) {
    return (
      <div className="max-w-[780px] mx-auto px-4 py-20 text-center space-y-4">
        <Shield className="w-8 h-8 text-red-600 mx-auto" />
        <h1 className="font-editorial text-3xl font-semibold text-[#0C1322] dark:text-white">
          Administrator Access Restricted
        </h1>
        <p className="text-sm text-slate-600 dark:text-slate-300">
          Signed in as <strong>{firebaseUser.email}</strong>. This account does not have Admin CMS permissions in Firestore RBAC.
        </p>
      </div>
    );
  }

  const generateAndApproveAll = async (row: (typeof auditRows)[number], language: StudyLanguage = 'en') => {
    setBusyTopicId(row.topicId);
    setStatusMessage(null);
    try {
      const [detRes, revRes, mmRes] = await Promise.all([
        fetch('/api/content/generate', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            classLevel: row.classLevel,
            subjectName: row.subjectName,
            chapterTitle: row.chapterTitle,
            topicTitle: row.topicTitle,
            language,
            section: 'detailed',
          }),
        }).then((r) => r.json()),
        fetch('/api/content/generate', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            classLevel: row.classLevel,
            subjectName: row.subjectName,
            chapterTitle: row.chapterTitle,
            topicTitle: row.topicTitle,
            language,
            section: 'revision',
          }),
        }).then((r) => r.json()),
        fetch('/api/content/generate', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            classLevel: row.classLevel,
            subjectName: row.subjectName,
            chapterTitle: row.chapterTitle,
            topicTitle: row.topicTitle,
            language,
            section: 'mindmap',
          }),
        }).then((r) => r.json()),
      ]);

      const detailedMd = detRes.markdown || '';
      const revisionMd = revRes.markdown || '';
      const mindMap = mmRes.mindMap;
      const dCount = countMeaningfulWords(detailedMd);
      const rCount = countMeaningfulWords(revisionMd);
      const mCount = countMindMapWords(mindMap);
      const status = dCount >= 1000 && rCount >= 1000 && mCount >= 1000 ? 'approved' : 'draft';

      const payload: StoredTopicContent = {
        topicId: row.topicId,
        subjectId: row.subjectId,
        chapterId: row.chapterId,
        classLevel: row.classLevel,
        language,
        detailedMarkdown: detailedMd,
        revisionMarkdown: revisionMd,
        mindMapData: mindMap,
        detailedWordCount: dCount,
        revisionWordCount: rCount,
        mindMapWordCount: mCount,
        status,
        updatedBy: firebaseUser.email || 'Admin',
        source: 'firestore',
      };
      await saveTopicContentAdmin(payload);
      setStoredContents((prev) => [
        ...prev.filter((c) => !(c.topicId === row.topicId && c.language === language)),
        payload,
      ]);
      setStatusMessage(
        `Saved "${row.topicTitle}" (${dCount} / ${rCount} / ${mCount} words) as ${status.toUpperCase()}.`,
      );
    } catch (err) {
      setStatusMessage(err instanceof Error ? err.message : 'Generation failed.');
    } finally {
      setBusyTopicId(null);
    }
  };

  const handleAddQuestion = async () => {
    if (!newQPrompt.trim() || newQOptions.some((o) => !o.trim())) {
      setStatusMessage('Please fill the question prompt and all 4 options.');
      return;
    }
    const q: QuestionItem = {
      id: `q_cms_${Date.now()}`,
      classLevel: 12,
      subjectId: 'c12-phy',
      chapterId: 'c12-phy-ch1',
      topicId: 'c12-phy-coulomb-gauss',
      difficulty: 'medium',
      examTag: 'CMS Verified',
      prompt: newQPrompt.trim(),
      options: newQOptions.map((o) => o.trim()) as [string, string, string, string],
      correctIndex: newQCorrect,
      explanation: newQExplanation.trim() || 'Verified by SatyaRaj ONE Academic Board.',
      language: 'en',
      status: 'verified',
    };
    await saveQuestionAdmin(q, firebaseUser.email || 'Admin');
    setRemoteQuestions((prev) => [q, ...prev]);
    setNewQPrompt('');
    setNewQOptions(['', '', '', '']);
    setNewQExplanation('');
    setStatusMessage('Added verified question to shared Firestore Question Bank.');
  };

  const handleSaveSession = async () => {
    await saveAcademicConfigAdmin({
      ...sessionForm,
      updatedBy: firebaseUser.email || 'Admin',
    });
    setStatusMessage('Academic session configuration published to all clients.');
  };

  return (
    <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      <div className="pb-6 border-b border-slate-200 dark:border-slate-800 space-y-4">
        <div>
          <p className="text-xs text-[#B88A24] dark:text-[#E0B44A] font-medium">
            SatyaRaj ONE · Shared Admin Content Management System
          </p>
          <h1 className="font-editorial text-3xl sm:text-4xl font-semibold text-[#0C1322] dark:text-white mt-1">
            Admin CMS &amp; Word-Count Audit
          </h1>
        </div>

        <div className="flex flex-wrap gap-2">
          {(
            [
              ['studio', 'No-Code 7-Tab AI Studio'],
              ['registry', 'Editorial Registry (500)'],
              ['blogs', 'My Blogs & News'],
              ['audit', 'Content & Word-Count Audit'],
              ['students', `Students (${students.length})`],
              ['questions', `Question Bank (${VERIFIED_QUESTION_BANK.length + remoteQuestions.length})`],
              ['session', 'Academic Session'],
            ] as const
          ).map(([id, label]) => (
            <button
              key={id}
              type="button"
              onClick={() => setTab(id)}
              className={`px-4 py-2 text-xs sm:text-sm font-medium rounded-lg transition-colors cursor-pointer ${
                tab === id
                  ? 'bg-[#4F46E5] text-white shadow-sm'
                  : 'bg-slate-100 dark:bg-slate-900 text-slate-700 dark:text-slate-300'
              }`}
            >
              {label}
            </button>
          ))}
        </div>

        {statusMessage && (
          <div className="p-3 rounded-lg bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-900 text-xs text-emerald-800 dark:text-emerald-300">
            {statusMessage}
          </div>
        )}
      </div>

      {tab === 'studio' && (
        <AdminUniversalPage
          adminEmail={firebaseUser.email || 'admin'}
          onNavigate={onNavigate || (() => {})}
        />
      )}

      {tab === 'registry' && (
        <AdminEditorialRegistryPanel
          adminEmail={firebaseUser.email || 'admin'}
          onNavigateRoute={onNavigateRoute}
        />
      )}

      {tab === 'blogs' && (
        <AdminBlogsPanel
          adminEmail={firebaseUser.email || 'admin'}
          onNavigate={onNavigate}
        />
      )}

      {tab === 'audit' && (
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl overflow-x-auto">
          <table className="w-full text-sm text-left">
            <thead className="bg-slate-50 dark:bg-slate-800/70 text-xs text-slate-500 dark:text-slate-400">
              <tr>
                <th className="py-3.5 px-4">Class / Subject</th>
                <th className="py-3.5 px-4">Topic</th>
                <th className="py-3.5 px-4 text-right">Detailed</th>
                <th className="py-3.5 px-4 text-right">Revision</th>
                <th className="py-3.5 px-4 text-right">Mind Map</th>
                <th className="py-3.5 px-4">Status</th>
                <th className="py-3.5 px-4 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800 tabular-nums">
              {auditRows.map((row) => (
                <tr key={row.topicId}>
                  <td className="py-3 px-4 whitespace-nowrap text-xs text-slate-600 dark:text-slate-300">
                    Class {row.classLevel} · {row.subjectName}
                  </td>
                  <td className="py-3 px-4 font-medium text-[#0C1322] dark:text-white max-w-xs">
                    {row.topicTitle}
                  </td>
                  <td className={`py-3 px-4 text-right font-mono text-xs ${row.detailed >= 1000 ? 'text-emerald-700 dark:text-emerald-400' : 'text-amber-700 dark:text-amber-400'}`}>
                    {row.detailed}
                  </td>
                  <td className={`py-3 px-4 text-right font-mono text-xs ${row.revision >= 1000 ? 'text-emerald-700 dark:text-emerald-400' : 'text-amber-700 dark:text-amber-400'}`}>
                    {row.revision}
                  </td>
                  <td className={`py-3 px-4 text-right font-mono text-xs ${row.mindMap >= 1000 ? 'text-emerald-700 dark:text-emerald-400' : 'text-amber-700 dark:text-amber-400'}`}>
                    {row.mindMap}
                  </td>
                  <td className="py-3 px-4 text-xs capitalize">
                    <span className={row.status === 'approved' ? 'text-emerald-700 dark:text-emerald-400 font-semibold' : 'text-amber-700 dark:text-amber-400'}>
                      {row.status}
                    </span>
                  </td>
                  <td className="py-3 px-4 text-right">
                    <button
                      type="button"
                      disabled={busyTopicId !== null}
                      onClick={() => generateAndApproveAll(row, 'en')}
                      className="inline-flex items-center gap-1 px-3 py-1.5 text-xs font-medium rounded-md bg-[#1B4D89] text-white hover:bg-[#153e70] disabled:opacity-50 whitespace-nowrap cursor-pointer"
                    >
                      {busyTopicId === row.topicId ? (
                        <Loader2 className="w-3 h-3 animate-spin" />
                      ) : (
                        <RefreshCw className="w-3 h-3" />
                      )}
                      Generate &amp; Save
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          {contentsHasMore && (
            <div className="p-4 border-t border-slate-100 dark:border-slate-800 text-center">
              <button
                type="button"
                onClick={loadMoreContents}
                disabled={loadingMore}
                className="px-4 py-2 text-xs font-semibold rounded-lg border border-slate-300 dark:border-slate-700 text-[#0C1322] dark:text-slate-200 cursor-pointer disabled:opacity-50"
              >
                {loadingMore ? 'Loading…' : 'Load more saved contents'}
              </button>
            </div>
          )}
        </div>
      )}

      {tab === 'students' && (
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl overflow-x-auto">
          <table className="w-full text-sm text-left">
            <thead className="bg-slate-50 dark:bg-slate-800/70 text-xs text-slate-500">
              <tr>
                <th className="py-3.5 px-4">Student</th>
                <th className="py-3.5 px-4">Email</th>
                <th className="py-3.5 px-4">Class / Stream</th>
                <th className="py-3.5 px-4">Language</th>
                <th className="py-3.5 px-4 text-right">Streak</th>
                <th className="py-3.5 px-4 text-right">Minutes</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800 tabular-nums">
              {students.map((st) => (
                <tr key={st.uid}>
                  <td className="py-3 px-4 font-medium text-[#0C1322] dark:text-white">{st.displayName}</td>
                  <td className="py-3 px-4 text-xs text-slate-600 dark:text-slate-300">{st.email}</td>
                  <td className="py-3 px-4 text-xs">Class {st.selectedClass} · {st.stream}</td>
                  <td className="py-3 px-4 text-xs uppercase">{st.language}</td>
                  <td className="py-3 px-4 text-right font-mono">{st.streakDays}d</td>
                  <td className="py-3 px-4 text-right font-mono">{st.totalStudyMinutes}</td>
                </tr>
              ))}
            </tbody>
          </table>
          {studentsHasMore && (
            <div className="p-4 border-t border-slate-100 dark:border-slate-800 text-center">
              <button
                type="button"
                onClick={loadMoreStudents}
                disabled={loadingMore}
                className="px-4 py-2 text-xs font-semibold rounded-lg border border-slate-300 dark:border-slate-700 text-[#0C1322] dark:text-slate-200 cursor-pointer disabled:opacity-50"
              >
                {loadingMore ? 'Loading…' : 'Load more students'}
              </button>
            </div>
          )}
        </div>
      )}

      {tab === 'questions' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-5 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 space-y-4">
            <h2 className="font-editorial text-xl font-semibold text-[#0C1322] dark:text-white">
              Add Verified Question
            </h2>
            <textarea
              rows={3}
              placeholder="Enter question prompt…"
              value={newQPrompt}
              onChange={(e) => setNewQPrompt(e.target.value)}
              className="w-full p-3 text-sm rounded-lg border border-slate-300 dark:border-slate-700 bg-transparent"
            />
            {newQOptions.map((opt, idx) => (
              <input
                key={idx}
                type="text"
                placeholder={`Option ${String.fromCharCode(65 + idx)}`}
                value={opt}
                onChange={(e) => {
                  const next = [...newQOptions] as [string, string, string, string];
                  next[idx] = e.target.value;
                  setNewQOptions(next);
                }}
                className="w-full px-3 py-2 text-sm rounded-lg border border-slate-300 dark:border-slate-700 bg-transparent"
              />
            ))}
            <label className="block text-xs space-y-1">
              <span>Correct Option</span>
              <select
                value={newQCorrect}
                onChange={(e) => setNewQCorrect(Number(e.target.value))}
                className="w-full px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900"
              >
                <option value={0}>Option A</option>
                <option value={1}>Option B</option>
                <option value={2}>Option C</option>
                <option value={3}>Option D</option>
              </select>
            </label>
            <textarea
              rows={2}
              placeholder="Step-by-step explanation…"
              value={newQExplanation}
              onChange={(e) => setNewQExplanation(e.target.value)}
              className="w-full p-3 text-sm rounded-lg border border-slate-300 dark:border-slate-700 bg-transparent"
            />
            <button
              type="button"
              onClick={handleAddQuestion}
              className="w-full py-2.5 text-sm font-semibold rounded-lg bg-[#0C1322] dark:bg-[#E0B44A] text-white dark:text-[#0C1322] cursor-pointer"
            >
              Publish Verified Question
            </button>
          </div>
          <div className="lg:col-span-7 space-y-3">
            <h2 className="font-editorial text-xl font-semibold text-[#0C1322] dark:text-white">
              Verified Question Bank ({VERIFIED_QUESTION_BANK.length + (verifiedQCount ?? remoteQuestions.length)})
            </h2>
            {[...remoteQuestions, ...VERIFIED_QUESTION_BANK].slice(0, 25).map((q) => (
              <div key={q.id} className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-4 space-y-1">
                <p className="text-xs text-slate-500">Class {q.classLevel} · {q.examTag} · {q.difficulty}</p>
                <p className="text-sm font-medium text-[#0C1322] dark:text-white">{q.prompt}</p>
              </div>
            ))}
            {questionsHasMore && (
              <button
                type="button"
                onClick={loadMoreQuestions}
                disabled={loadingMore}
                className="w-full py-2 text-xs font-semibold rounded-lg border border-slate-300 dark:border-slate-700 text-[#0C1322] dark:text-slate-200 cursor-pointer disabled:opacity-50"
              >
                {loadingMore ? 'Loading…' : 'Load more verified questions'}
              </button>
            )}
          </div>
        </div>
      )}

      {tab === 'session' && (
        <div className="max-w-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 space-y-4">
          <h2 className="font-editorial text-xl font-semibold text-[#0C1322] dark:text-white">
            Academic Session Management
          </h2>
          <label className="block text-sm space-y-1">
            <span>Active Session Label</span>
            <input
              type="text"
              value={sessionForm.session}
              onChange={(e) => setSessionForm((f) => ({ ...f, session: e.target.value }))}
              className="w-full px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-transparent"
            />
          </label>
          <label className="block text-sm space-y-1">
            <span>Announcement Title</span>
            <input
              type="text"
              value={sessionForm.noticeTitle}
              onChange={(e) => setSessionForm((f) => ({ ...f, noticeTitle: e.target.value }))}
              className="w-full px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-transparent"
            />
          </label>
          <label className="block text-sm space-y-1">
            <span>Announcement Body</span>
            <textarea
              rows={3}
              value={sessionForm.noticeBody}
              onChange={(e) => setSessionForm((f) => ({ ...f, noticeBody: e.target.value }))}
              className="w-full p-3 rounded-lg border border-slate-300 dark:border-slate-700 bg-transparent"
            />
          </label>
          <button
            type="button"
            onClick={handleSaveSession}
            className="px-5 py-2.5 text-sm font-semibold rounded-lg bg-[#0C1322] dark:bg-[#E0B44A] text-white dark:text-[#0C1322] cursor-pointer"
          >
            Publish Session Config
          </button>
        </div>
      )}
    </div>
  );
}
