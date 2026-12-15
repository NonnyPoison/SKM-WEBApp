import { createContext, useContext, useEffect, useState } from 'react';

const LangContext = createContext(null);

const LABEL_EN_MAP = {
  // Categories & Filters
  ทั้งหมด: 'All',
  ทุกฝ่าย: 'All Departments',
  ทุกระดับ: 'All Levels',
  ประกาศรับสมัคร: 'Admissions',
  กิจกรรม: 'Activities',
  วิชาการ: 'Academics',
  รางวัล: 'Awards',
  ประชาสัมพันธ์: 'Announcements',
  นักเรียน: 'Students',
  ครูและบุคลากร: 'Teachers & Staff',
  โรงเรียน: 'School',

  // Departments & Levels
  ฝ่ายบริหาร: 'Administration',
  ระดับปฐมวัย: 'Early Childhood',
  ระดับประถมศึกษา: 'Primary Level',
  ระดับมัธยมศึกษาตอนต้น: 'Lower Secondary',
  อนุบาล: 'Kindergarten',
  ประถมศึกษา: 'Primary',
  มัธยมศึกษาตอนต้น: 'Lower Secondary',

  // OBEC Categories
  ข้อมูลสารสนเทศ: 'Information Systems',
  บุคลากรและเงินเดือน: 'HR & Payroll',
  วิชาการและการแข่งขัน: 'Academics & Contests',
  งบประมาณและพัสดุ: 'Budget & Procurement',
  ดูแลนักเรียน: 'Student Care',

  // Grades
  'อบ.2': 'K.2',
  'อบ.3': 'K.3',
  'อ.2–อ.3': 'K.2–K.3',
  'อ.2 – ม.3': 'K.2 – M.3',
  'ป.1': 'G.1',
  'ป.2': 'G.2',
  'ป.3': 'G.3',
  'ป.4': 'G.4',
  'ป.5': 'G.5',
  'ป.6': 'G.6',
  'ม.1': 'M.1',
  'ม.2': 'M.2',
  'ม.3': 'M.3',
  'ม.1/1': 'M.1/1',
  'ม.1/2': 'M.1/2',
  'ม.2/1': 'M.2/1',
  'ม.2/2': 'M.2/2',
  'ม.3/1': 'M.3/1',
  'ม.3/2': 'M.3/2',

  // SAR & O-NET
  ยอดเยี่ยม: 'Excellent',
  'มาตรฐานที่ 1': 'Standard 1',
  'มาตรฐานที่ 2': 'Standard 2',
  'มาตรฐานที่ 3': 'Standard 3',
  'ภาษาไทย (ป.6)': 'Thai Language (G.6)',
  'ภาษาอังกฤษ (ป.6)': 'English (G.6)',
  'คณิตศาสตร์ (ป.6)': 'Mathematics (G.6)',
  'วิทยาศาสตร์ (ป.6)': 'Science (G.6)',

  // Roles
  ผู้อำนวยการโรงเรียน: 'School Director',
  รองผู้อำนวยการโรงเรียน: 'Deputy Director',
  'ครูประจำชั้น อนุบาล 2': 'Homeroom Teacher (K.2)',
  'ครูประจำชั้น อนุบาล 3': 'Homeroom Teacher (K.3)',
  'ครูประจำชั้น ประถมศึกษาปีที่ 1': 'Homeroom Teacher (Grade 1)',
  'ครูประจำชั้น ประถมศึกษาปีที่ 2': 'Homeroom Teacher (Grade 2)',
  'ครูประจำชั้น ประถมศึกษาปีที่ 3': 'Homeroom Teacher (Grade 3)',
  'ครูประจำชั้น ประถมศึกษาปีที่ 4': 'Homeroom Teacher (Grade 4)',
  'ครูประจำชั้น ประถมศึกษาปีที่ 5': 'Homeroom Teacher (Grade 5)',
  'ครูประจำชั้น ประถมศึกษาปีที่ 6': 'Homeroom Teacher (Grade 6)',
  ครูพิเศษประถมศึกษา: 'Primary Specialist Teacher',
  'ครูพิเศษประถมศึกษา (นักศึกษาฝึกประสบการณ์ฯ 1)': 'Primary Teaching Intern 1',
  'ครูพิเศษประถมศึกษา (นักศึกษาฝึกประสบการณ์ฯ 2)': 'Primary Teaching Intern 2',
  'ครูที่ปรึกษา มัธยมศึกษาปีที่ 1/1': 'Advisor (M.1/1)',
  'ครูที่ปรึกษา มัธยมศึกษาปีที่ 1/2': 'Advisor (M.1/2)',
  'ครูที่ปรึกษา มัธยมศึกษาปีที่ 2/1': 'Advisor (M.2/1)',
  'ครูที่ปรึกษา มัธยมศึกษาปีที่ 2/2': 'Advisor (M.2/2)',
  'ครูที่ปรึกษา มัธยมศึกษาปีที่ 3/1': 'Advisor (M.3/1)',
  'ครูที่ปรึกษา มัธยมศึกษาปีที่ 3/2': 'Advisor (M.3/2)',
  ครูพิเศษระดับมัธยมศึกษา: 'Secondary Specialist Teacher',
};

export const IDENTITY_EN = {
  philosophy: {
    label: 'Philosophy',
    title: 'Knowledge with Virtue Leads to a Prosperous Life',
    desc: 'Committed to developing learners from kindergarten through lower secondary with strong academics, moral integrity, and happy lifelong growth.',
  },
  identity: {
    label: 'Identity',
    title: 'Good Health, Love of Reading, Vocational Foundations',
    desc: 'Srikhwanmuang students maintain strong health, cultivate a lifelong habit of reading, and build practical vocational foundations for the future.',
  },
  uniqueness: {
    label: 'Uniqueness',
    title: 'Building Discipline Through Scouting',
    desc: 'Instilling discipline, responsibility, public spirit, and teamwork through systematic Scout and Girl Guide activities.',
  },
  vision: {
    label: 'Vision',
    title: 'Model Extended-Opportunity School under Udon Thani PESAO 3 by 2029',
    desc: 'Elevating K.2–M.3 education to national quality standards with digital literacy, strong community engagement, and transparent data governance.',
  },
};

export function LangProvider({ children }) {
  const [lang, setLang] = useState(() => {
    try {
      return localStorage.getItem('skm_lang') === 'en' ? 'en' : 'th';
    } catch {
      return 'th';
    }
  });

  useEffect(() => {
    document.documentElement.lang = lang;
    try {
      localStorage.setItem('skm_lang', lang);
    } catch {
      // ignore
    }
  }, [lang]);

  const t = (th, en) => (lang === 'en' ? en : th);
  const tr = (label) => (lang === 'en' ? LABEL_EN_MAP[label] || label : label);

  return (
    <LangContext.Provider value={{ lang, setLang, t, tr }}>
      {children}
    </LangContext.Provider>
  );
}

export function useLang() {
  const ctx = useContext(LangContext);
  if (!ctx) throw new Error('useLang must be used inside LangProvider');
  return ctx;
}
