import { createContext, useContext, useEffect, useMemo, useRef, useState } from 'react';
import {
  DEFAULT_CALENDAR_EVENTS,
  DEFAULT_LEARNING_MEDIA,
  DEFAULT_NEWS_ITEMS,
  DEFAULT_SCHOOL_INFO,
  DEFAULT_STAFF_DIRECTORY,
  INITIAL_PETITIONS,
  VIDEO_NEWS,
} from '../data/schoolData';
import { STUDENTS_LIST } from '../data/studentsData';
import { DEFAULT_FESTIVAL_THEME, DEFAULT_WELCOME_CONFIG } from '../data/festivalThemes';
import { sortCalendarEventsUpcomingFirst } from '../utils/calendarSort';
import {
  fetchLatestSchoolDb,
  loadGithubConfig,
  persistDatabaseToRemote,
} from '../utils/githubDbSync';

const STORAGE_KEY = 'skm_school_cms_v2';

const SchoolStoreContext = createContext(null);

function loadInitialState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      const mergedInfo = { ...DEFAULT_SCHOOL_INFO, ...(parsed.schoolInfo || {}) };
      if (mergedInfo.shortCode === 'ศ.ข.ม.') {
        mergedInfo.shortCode = 'ศ.ม.';
      }
      if (mergedInfo.stats?.students === '312') {
        mergedInfo.stats = { ...mergedInfo.stats, students: '249' };
      }
      if (mergedInfo.foundedYear === 'พ.ศ. 2512') {
        mergedInfo.foundedYear = 'พ.ศ. 2525';
        mergedInfo.ageYears = 44;
      }
      return {
        schoolInfo: mergedInfo,
        newsItems: parsed.newsItems || DEFAULT_NEWS_ITEMS,
        videoNews: parsed.videoNews || VIDEO_NEWS,
        calendarEvents: parsed.calendarEvents || DEFAULT_CALENDAR_EVENTS,
        staffList: parsed.staffList || DEFAULT_STAFF_DIRECTORY,
        learningMedia: parsed.learningMedia || DEFAULT_LEARNING_MEDIA,
        petitions: parsed.petitions || INITIAL_PETITIONS,
        studentsByYear: parsed.studentsByYear || { '2569': STUDENTS_LIST },
        activeStudentYear: parsed.activeStudentYear || '2569',
        welcomeConfig: { ...DEFAULT_WELCOME_CONFIG, ...(parsed.welcomeConfig || {}) },
        festivalTheme: { ...DEFAULT_FESTIVAL_THEME, ...(parsed.festivalTheme || {}) },
      };
    }
  } catch {
    // fallback to defaults
  }
  return {
    schoolInfo: DEFAULT_SCHOOL_INFO,
    newsItems: DEFAULT_NEWS_ITEMS,
    videoNews: VIDEO_NEWS,
    calendarEvents: DEFAULT_CALENDAR_EVENTS,
    staffList: DEFAULT_STAFF_DIRECTORY,
    learningMedia: DEFAULT_LEARNING_MEDIA,
    petitions: INITIAL_PETITIONS,
    studentsByYear: { '2569': STUDENTS_LIST },
    activeStudentYear: '2569',
    welcomeConfig: DEFAULT_WELCOME_CONFIG,
    festivalTheme: DEFAULT_FESTIVAL_THEME,
  };
}

export function SchoolStoreProvider({ children }) {
  const [store, setStore] = useState(loadInitialState);
  const [dbSyncStatus, setDbSyncStatus] = useState({ state: 'idle', message: '' });
  const hasHydratedRef = useRef(false);
  const isDirtyRef = useRef(false);

  // Hydrate from freshest school-db.json (raw.githubusercontent.com or ./data/school-db.json)
  useEffect(() => {
    let cancelled = false;
    fetchLatestSchoolDb().then((db) => {
      if (cancelled) return;
      if (db && db.schoolInfo) {
        setStore((prev) => ({
          ...prev,
          schoolInfo: { ...prev.schoolInfo, ...db.schoolInfo },
          newsItems: db.newsItems || prev.newsItems,
          videoNews: db.videoNews || prev.videoNews,
          calendarEvents: db.calendarEvents || prev.calendarEvents,
          staffList: db.staffList || prev.staffList,
          learningMedia: db.learningMedia || prev.learningMedia,
          petitions: db.petitions || prev.petitions,
          studentsByYear: db.studentsByYear || prev.studentsByYear,
          activeStudentYear: db.activeStudentYear || prev.activeStudentYear,
          welcomeConfig: db.welcomeConfig
            ? { ...DEFAULT_WELCOME_CONFIG, ...db.welcomeConfig }
            : prev.welcomeConfig,
          festivalTheme: db.festivalTheme
            ? { ...DEFAULT_FESTIVAL_THEME, ...db.festivalTheme }
            : prev.festivalTheme,
        }));
      }
      hasHydratedRef.current = true;
    });
    return () => {
      cancelled = true;
    };
  }, []);

  const saveDatabaseNow = async (commitMsg = 'chore(admin): update school-db.json') => {
    setDbSyncStatus({ state: 'saving', message: 'กำลังบันทึกลงฐานข้อมูล...' });
    try {
      const sortedStore = {
        ...store,
        calendarEvents: sortCalendarEventsUpcomingFirst(store.calendarEvents),
      };
      const res = await persistDatabaseToRemote(sortedStore, commitMsg);
      if (res.ok) {
        isDirtyRef.current = false;
        setDbSyncStatus({ state: 'saved', message: res.message });
      } else {
        setDbSyncStatus({ state: 'needsToken', message: res.message });
      }
      return res;
    } catch (err) {
      const msg = err?.message || 'เกิดข้อผิดพลาดในการบันทึกฐานข้อมูล';
      setDbSyncStatus({ state: 'error', message: msg });
      return { ok: false, message: msg };
    }
  };

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(store));
    } catch {
      // ignore quota errors
    }

    if (!hasHydratedRef.current) return;
    isDirtyRef.current = true;

    const cfg = loadGithubConfig();
    const canAutoSync = import.meta.env.DEV || (cfg.autoSync && Boolean(cfg.token?.trim()));
    if (!canAutoSync) return;

    const timer = setTimeout(() => {
      saveDatabaseNow('chore(admin): auto-save school-db.json');
    }, 900);
    return () => clearTimeout(timer);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [store]);

  const sortedCalendarEvents = useMemo(
    () => sortCalendarEventsUpcomingFirst(store.calendarEvents),
    [store.calendarEvents]
  );

  const updateSchoolInfo = (patch) => {
    setStore((prev) => ({
      ...prev,
      schoolInfo: {
        ...prev.schoolInfo,
        ...patch,
        stats: {
          ...prev.schoolInfo.stats,
          ...(patch.stats || {}),
        },
      },
    }));
  };

  // Welcome Popup Config
  const updateWelcomeConfig = (patch) => {
    setStore((prev) => ({
      ...prev,
      welcomeConfig: {
        ...DEFAULT_WELCOME_CONFIG,
        ...(prev.welcomeConfig || {}),
        ...patch,
        updatedKey: patch.updatedKey || `w-${Date.now()}`,
      },
    }));
  };

  // Festival / Seasonal Theme Config
  const updateFestivalTheme = (patch) => {
    setStore((prev) => ({
      ...prev,
      festivalTheme: {
        ...DEFAULT_FESTIVAL_THEME,
        ...(prev.festivalTheme || {}),
        ...patch,
      },
    }));
  };

  // News CRUD
  const addNews = (item) => {
    setStore((prev) => ({
      ...prev,
      newsItems: [{ ...item, id: `news-${Date.now()}` }, ...prev.newsItems],
    }));
  };
  const updateNews = (id, patch) => {
    setStore((prev) => ({
      ...prev,
      newsItems: prev.newsItems.map((n) => (n.id === id ? { ...n, ...patch } : n)),
    }));
  };
  const deleteNews = (id) => {
    setStore((prev) => ({
      ...prev,
      newsItems: prev.newsItems.filter((n) => n.id !== id),
    }));
  };

  // Video News CRUD
  const addVideoNews = (item) => {
    setStore((prev) => ({
      ...prev,
      videoNews: [{ ...item, id: `vid-${Date.now()}` }, ...prev.videoNews],
    }));
  };
  const updateVideoNews = (id, patch) => {
    setStore((prev) => ({
      ...prev,
      videoNews: prev.videoNews.map((v) => (v.id === id ? { ...v, ...patch } : v)),
    }));
  };
  const deleteVideoNews = (id) => {
    setStore((prev) => ({
      ...prev,
      videoNews: prev.videoNews.filter((v) => v.id !== id),
    }));
  };

  // Calendar CRUD (auto-sorted nearest upcoming date first)
  const addCalendarEvent = (ev) => {
    setStore((prev) => ({
      ...prev,
      calendarEvents: sortCalendarEventsUpcomingFirst([
        { ...ev, id: `cal-${Date.now()}` },
        ...prev.calendarEvents,
      ]),
    }));
  };
  const updateCalendarEvent = (id, patch) => {
    setStore((prev) => ({
      ...prev,
      calendarEvents: sortCalendarEventsUpcomingFirst(
        prev.calendarEvents.map((e) => (e.id === id ? { ...e, ...patch } : e))
      ),
    }));
  };
  const deleteCalendarEvent = (id) => {
    setStore((prev) => ({
      ...prev,
      calendarEvents: prev.calendarEvents.filter((e) => e.id !== id),
    }));
  };

  // Staff CRUD
  const addStaff = (person) => {
    setStore((prev) => ({
      ...prev,
      staffList: [...prev.staffList, { ...person, id: `st-${Date.now()}` }],
    }));
  };
  const updateStaff = (id, patch) => {
    setStore((prev) => ({
      ...prev,
      staffList: prev.staffList.map((s) => (s.id === id ? { ...s, ...patch } : s)),
    }));
  };
  const deleteStaff = (id) => {
    setStore((prev) => ({
      ...prev,
      staffList: prev.staffList.filter((s) => s.id !== id),
    }));
  };

  // Learning Media CRUD
  const addLearningMedia = (media) => {
    setStore((prev) => ({
      ...prev,
      learningMedia: [{ ...media, id: `lm-${Date.now()}` }, ...prev.learningMedia],
    }));
  };
  const deleteLearningMedia = (id) => {
    setStore((prev) => ({
      ...prev,
      learningMedia: prev.learningMedia.filter((m) => m.id !== id),
    }));
  };

  // Petitions CRUD
  const addPetition = (record) => {
    setStore((prev) => ({
      ...prev,
      petitions: [record, ...prev.petitions],
    }));
  };
  const updatePetitionStatus = (id, status, step) => {
    setStore((prev) => ({
      ...prev,
      petitions: prev.petitions.map((p) => (p.id === id ? { ...p, status, step } : p)),
    }));
  };

  // Multi-Year Students CRUD
  const addAcademicYear = (yearStr) => {
    const clean = String(yearStr).trim();
    if (!clean) return false;
    setStore((prev) => {
      if (prev.studentsByYear[clean]) return prev;
      return {
        ...prev,
        studentsByYear: { ...prev.studentsByYear, [clean]: [] },
      };
    });
    return true;
  };

  const setActiveStudentYear = (yearStr) => {
    setStore((prev) => ({
      ...prev,
      activeStudentYear: yearStr,
      schoolInfo: {
        ...prev.schoolInfo,
        academicYear: yearStr,
        stats: {
          ...prev.schoolInfo.stats,
          students: String((prev.studentsByYear[yearStr] || []).length),
        },
      },
    }));
  };

  const addStudent = (yearStr, student) => {
    setStore((prev) => {
      const list = prev.studentsByYear[yearStr] || [];
      const nextList = [
        { ...student, key: `${yearStr}-${student.grade}-${Date.now()}` },
        ...list,
      ];
      const nextByYear = { ...prev.studentsByYear, [yearStr]: nextList };
      return {
        ...prev,
        studentsByYear: nextByYear,
        schoolInfo:
          prev.activeStudentYear === yearStr
            ? {
                ...prev.schoolInfo,
                stats: { ...prev.schoolInfo.stats, students: String(nextList.length) },
              }
            : prev.schoolInfo,
      };
    });
  };

  const updateStudent = (yearStr, key, patch) => {
    setStore((prev) => {
      const list = prev.studentsByYear[yearStr] || [];
      const nextList = list.map((s) => (s.key === key ? { ...s, ...patch } : s));
      return {
        ...prev,
        studentsByYear: { ...prev.studentsByYear, [yearStr]: nextList },
      };
    });
  };

  const deleteStudent = (yearStr, key) => {
    setStore((prev) => {
      const list = prev.studentsByYear[yearStr] || [];
      const nextList = list.filter((s) => s.key !== key);
      return {
        ...prev,
        studentsByYear: { ...prev.studentsByYear, [yearStr]: nextList },
        schoolInfo:
          prev.activeStudentYear === yearStr
            ? {
                ...prev.schoolInfo,
                stats: { ...prev.schoolInfo.stats, students: String(nextList.length) },
              }
            : prev.schoolInfo,
      };
    });
  };

  const exportDatabaseJson = () => {
    const payload = {
      version: 2,
      updatedAt: new Date().toISOString().slice(0, 10),
      ...store,
      calendarEvents: sortedCalendarEvents,
    };
    const blob = new Blob([JSON.stringify(payload, null, 2)], {
      type: 'application/json;charset=utf-8',
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'school-db.json';
    a.click();
    URL.revokeObjectURL(url);
  };

  const importDatabaseJson = (jsonText) => {
    const parsed = JSON.parse(jsonText);
    if (!parsed || !parsed.schoolInfo) {
      throw new Error('ไฟล์ฐานข้อมูลไม่ถูกต้อง (ไม่พบโครงสร้าง schoolInfo)');
    }
    setStore((prev) => ({
      schoolInfo: { ...DEFAULT_SCHOOL_INFO, ...parsed.schoolInfo },
      newsItems: parsed.newsItems || prev.newsItems,
      videoNews: parsed.videoNews || prev.videoNews,
      calendarEvents: parsed.calendarEvents || prev.calendarEvents,
      staffList: parsed.staffList || prev.staffList,
      learningMedia: parsed.learningMedia || prev.learningMedia,
      petitions: parsed.petitions || prev.petitions,
      studentsByYear: parsed.studentsByYear || prev.studentsByYear,
      activeStudentYear: parsed.activeStudentYear || prev.activeStudentYear,
      welcomeConfig: parsed.welcomeConfig
        ? { ...DEFAULT_WELCOME_CONFIG, ...parsed.welcomeConfig }
        : prev.welcomeConfig,
      festivalTheme: parsed.festivalTheme
        ? { ...DEFAULT_FESTIVAL_THEME, ...parsed.festivalTheme }
        : prev.festivalTheme,
    }));
  };

  const resetAllData = () => {
    const fresh = {
      schoolInfo: DEFAULT_SCHOOL_INFO,
      newsItems: DEFAULT_NEWS_ITEMS,
      videoNews: VIDEO_NEWS,
      calendarEvents: DEFAULT_CALENDAR_EVENTS,
      staffList: DEFAULT_STAFF_DIRECTORY,
      learningMedia: DEFAULT_LEARNING_MEDIA,
      petitions: INITIAL_PETITIONS,
      studentsByYear: { '2569': STUDENTS_LIST },
      activeStudentYear: '2569',
      welcomeConfig: DEFAULT_WELCOME_CONFIG,
      festivalTheme: DEFAULT_FESTIVAL_THEME,
    };
    setStore(fresh);
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch {
      // ignore
    }
  };

  return (
    <SchoolStoreContext.Provider
      value={{
        ...store,
        calendarEvents: sortedCalendarEvents,
        updateSchoolInfo,
        updateWelcomeConfig,
        updateFestivalTheme,
        addNews,
        updateNews,
        deleteNews,
        addVideoNews,
        updateVideoNews,
        deleteVideoNews,
        addCalendarEvent,
        updateCalendarEvent,
        deleteCalendarEvent,
        addStaff,
        updateStaff,
        deleteStaff,
        addLearningMedia,
        deleteLearningMedia,
        addPetition,
        updatePetitionStatus,
        addAcademicYear,
        setActiveStudentYear,
        addStudent,
        updateStudent,
        deleteStudent,
        dbSyncStatus,
        saveDatabaseNow,
        exportDatabaseJson,
        importDatabaseJson,
        resetAllData,
      }}
    >
      {children}
    </SchoolStoreContext.Provider>
  );
}

export function useSchoolStore() {
  const ctx = useContext(SchoolStoreContext);
  if (!ctx) throw new Error('useSchoolStore must be used inside SchoolStoreProvider');
  return ctx;
}
