import {
  BUDGET_PLANS,
  CAMPUS_BUILDINGS,
  HALL_OF_PRIDE,
  OBEC_ESERVICES,
  ONET_DATA,
  SAR_STANDARDS,
  SCHOOL_IDENTITY,
} from '../data/schoolData';
import { STUDENT_CLASSES } from '../data/studentsData';

const SCHOOL_FALLBACK_REPLY = {
  text: 'สอบถามข้อมูลเพิ่มเติมได้ที่คณะครู หรือครูประจำชั้น',
  action: null,
};

const OUT_OF_SCOPE_REPLY = {
  text: 'ไม่สามารถให้ข้อมูลได้',
  action: null,
};

const SCHOOL_DOMAIN_KEYWORDS = [
  'โรงเรียน',
  'ศรีขวัญเมือง',
  'ศ.ม.',
  'นักเรียน',
  'เด็กชาย',
  'เด็กหญิง',
  'ด.ช.',
  'ด.ญ.',
  'ครู',
  'อาจารย์',
  'ผู้ปกครอง',
  'ผอ',
  'ผู้อำนวยการ',
  'ห้องเรียน',
  'ชั้น',
  'อนุบาล',
  'อบ.',
  'อ.2',
  'อ.3',
  'ประถม',
  'ป.1',
  'ป.2',
  'ป.3',
  'ป.4',
  'ป.5',
  'ป.6',
  'มัธยม',
  'ม.1',
  'ม.2',
  'ม.3',
  'เรียน',
  'สอน',
  'สอบ',
  'เกรด',
  'คะแนน',
  'ผลการเรียน',
  'การบ้าน',
  'ตารางเรียน',
  'ตารางสอน',
  'ชุดนักเรียน',
  'เครื่องแบบ',
  'ค่าเทอม',
  'ค่าบำรุง',
  'ทุนการศึกษา',
  'อาหารกลางวัน',
  'นมโรงเรียน',
  'รถรับส่ง',
  'เปิดเทอม',
  'ปิดเทอม',
  'ภาคเรียน',
  'ปีการศึกษา',
  'ย้ายเข้า',
  'ย้ายออก',
  'ลาหยุด',
  'ใบรับรอง',
  'ปพ.',
  'ลูกเสือ',
  'เนตรนารี',
  'ชุมนุม',
  'กิจกรรม',
  'กีฬาสี',
  'ทัศนศึกษา',
  'ประชุมผู้ปกครอง',
  'ห้องสมุด',
  'อาคาร',
  'สนาม',
  'วิชา',
  'หลักสูตร',
  'สพป',
  'สพฐ',
  'เว็บไซต์',
  'เว็บ',
  'ระบบ',
  'รหัส',
];

function isSchoolOrStudentRelated(rawText) {
  const lower = String(rawText || '').toLowerCase();
  return SCHOOL_DOMAIN_KEYWORDS.some((kw) => lower.includes(kw));
}

function getFallbackFor(rawQuestion) {
  return isSchoolOrStudentRelated(rawQuestion) ? SCHOOL_FALLBACK_REPLY : OUT_OF_SCOPE_REPLY;
}

const STOP_WORDS = [
  'ครับ',
  'ค่ะ',
  'คะ',
  'นะ',
  'หน่อย',
  'ช่วย',
  'อยากรู้',
  'อยากทราบ',
  'ขอทราบ',
  'ถามหน่อย',
  'คืออะไร',
  'อะไร',
  'คือ',
  'ใคร',
  'ที่ไหน',
  'เมื่อไหร่',
  'ยังไง',
  'อย่างไร',
  'กี่คน',
  'เท่าไหร่',
  'เท่าไร',
  'บ้าง',
  'ไหม',
  'มั้ย',
  'หรือเปล่า',
  'ของโรงเรียน',
  'โรงเรียนศรีขวัญเมือง',
  'โรงเรียน',
  '?',
  '؟',
];

function normalizeQuery(raw) {
  let s = String(raw || '').trim().toLowerCase();
  STOP_WORDS.forEach((w) => {
    s = s.split(w).join(' ');
  });
  return s.replace(/\s+/g, ' ').trim();
}

function scoreMatch(tokens, haystack) {
  const target = String(haystack || '').toLowerCase();
  let score = 0;
  for (const t of tokens) {
    if (t.length < 2) continue;
    if (target.includes(t)) {
      score += t.length >= 4 ? 3 : 2;
    }
  }
  return score;
}

/**
 * Answers strictly from the live website store & static site datasets.
 * Infers intent from natural Thai questions; returns the exact required fallback
 * message whenever the answer cannot be found in this website's data.
 */
export function answerFromSiteOnly(rawQuestion, store) {
  const q = String(rawQuestion || '').trim().toLowerCase();
  if (!q) return OUT_OF_SCOPE_REPLY;

  const {
    schoolInfo,
    newsItems = [],
    videoNews = [],
    calendarEvents = [],
    staffList = [],
    learningMedia = [],
    studentsByYear = {},
    activeStudentYear = '2569',
  } = store;

  const activeStudents = studentsByYear[activeStudentYear] || [];

  // 1. Direct school profile & identity inference
  if (q.includes('อักษรย่อ') || q.includes('ชื่อย่อ')) {
    return {
      text: `อักษรย่อของ${schoolInfo.nameTh} (${schoolInfo.nameEn}) คือ "${schoolInfo.shortCode}" ครับ`,
      action: { label: 'ดูข้อมูลเกี่ยวกับโรงเรียน', to: '/about' },
    };
  }

  if (q.includes('สังกัด') || q.includes('เขตพื้นที่') || q.includes('สพป')) {
    return {
      text: `${schoolInfo.nameTh} สังกัด${schoolInfo.districtTh} ครับ`,
      action: { label: 'ดูข้อมูลเกี่ยวกับโรงเรียน', to: '/about' },
    };
  }

  if (q.includes('ก่อตั้ง') || q.includes('ตั้งเมื่อ') || q.includes('กี่ปีแล้ว') || q.includes('อายุโรงเรียน')) {
    return {
      text: `${schoolInfo.nameTh} ก่อตั้งเมื่อ ${schoolInfo.foundedYear} (ปัจจุบันครบรอบ ${schoolInfo.ageYears} ปี) ครับ`,
      action: { label: 'อ่านประวัติโรงเรียน', to: '/about' },
    };
  }

  if (q.includes('อัตลักษณ์')) {
    return {
      text: `อัตลักษณ์ของ${schoolInfo.nameTh}: "${SCHOOL_IDENTITY.identity.title}"\n${SCHOOL_IDENTITY.identity.desc}`,
      action: { label: 'ดูอัตลักษณ์และวิสัยทัศน์', to: '/about' },
    };
  }

  if (q.includes('เอกลักษณ์')) {
    return {
      text: `เอกลักษณ์ของ${schoolInfo.nameTh}: "${SCHOOL_IDENTITY.uniqueness.title}"\n${SCHOOL_IDENTITY.uniqueness.desc}`,
      action: { label: 'ดูอัตลักษณ์และวิสัยทัศน์', to: '/about' },
    };
  }

  if (q.includes('ปรัชญา') || q.includes('คำขวัญ')) {
    return {
      text: `ปรัชญาโรงเรียน: "${SCHOOL_IDENTITY.philosophy.title}"\nคำขวัญ: ${schoolInfo.mottoTh}`,
      action: { label: 'ดูข้อมูลเกี่ยวกับโรงเรียน', to: '/about' },
    };
  }

  if (q.includes('วิสัยทัศน์')) {
    return {
      text: `วิสัยทัศน์ของ${schoolInfo.nameTh}: "${SCHOOL_IDENTITY.vision.title}"\n${SCHOOL_IDENTITY.vision.desc}`,
      action: { label: 'ดูข้อมูลเกี่ยวกับโรงเรียน', to: '/about' },
    };
  }

  if (q.includes('ที่อยู่') || q.includes('ตั้งอยู่') || q.includes('อำเภอ') || q.includes('จังหวัด') || q.includes('แผนที่')) {
    return {
      text: `${schoolInfo.nameTh} ตั้งอยู่ที่ ${schoolInfo.address} สังกัด${schoolInfo.districtTh} ครับ`,
      action: { label: 'ดูข้อมูลเกี่ยวกับโรงเรียน', to: '/about' },
    };
  }

  if (q.includes('เบอร์') || q.includes('โทร') || q.includes('ติดต่อ') || q.includes('อีเมล') || q.includes('เวลาทำการ') || q.includes('เปิดกี่โมง')) {
    return {
      text: `ติดต่อ${schoolInfo.nameTh} โทร. ${schoolInfo.phone} (ฝ่ายทะเบียน ${schoolInfo.registrarPhone}) อีเมล ${schoolInfo.email} เวลาทำการ ${schoolInfo.officeHours} ครับ`,
      action: { label: 'ไปหน้าบริการออนไลน์', to: '/services' },
    };
  }

  if (q.includes('รองผอ') || q.includes('รองผู้อำนวยการ')) {
    const deputy = staffList.find((s) => s.role.includes('รองผู้อำนวยการ'));
    if (deputy) {
      return {
        text: `รองผู้อำนวยการโรงเรียนคือ ${deputy.name} (${deputy.subject}) ครับ`,
        action: { label: 'ดูทำเนียบบุคลากร', to: '/staff' },
      };
    }
  }

  if (q.includes('ผอ') || q.includes('ผู้อำนวยการ')) {
    return {
      text: `ผู้อำนวยการ${schoolInfo.nameTh} คือ ${schoolInfo.director} ครับ`,
      action: { label: 'ดูทำเนียบบุคลากร', to: '/staff' },
    };
  }

  // 2. Class-specific inquiry (homeroom teacher or student count in a specific class)
  const matchedClass = STUDENT_CLASSES.find(
    (c) =>
      q.includes(c.id.toLowerCase()) ||
      q.includes(c.id.replace('อบ.', 'อ.').toLowerCase()) ||
      q.includes(c.id.replace('/', '-').toLowerCase())
  );
  if (matchedClass) {
    const countInClass = activeStudents.filter((s) => s.grade === matchedClass.id).length;
    return {
      text: `ข้อมูลชั้น ${matchedClass.id} (ปีการศึกษา ${activeStudentYear}):\n• ครูประจำชั้น / ครูที่ปรึกษา: ${matchedClass.teacher}\n• จำนวนนักเรียน: ${countInClass} คน`,
      action: { label: `ดูรายชื่อนักเรียนชั้น ${matchedClass.id}`, to: '/students' },
    };
  }

  // 3. Student lookup by 4-digit ID or exact name
  const idMatch = q.match(/\b\d{4}\b/);
  if (idMatch) {
    const foundStudent = activeStudents.find((s) => s.studentId === idMatch[0]);
    if (foundStudent) {
      return {
        text: `พบข้อมูลนักเรียนปีการศึกษา ${activeStudentYear}:\n• เลขประจำตัว: ${foundStudent.studentId}\n• ชื่อ-นามสกุล: ${foundStudent.fullName}\n• ระดับชั้น: ${foundStudent.grade}`,
        action: { label: 'เปิดหน้าข้อมูลนักเรียน', to: '/students' },
      };
    }
  }

  if (q.includes('นักเรียนกี่คน') || q.includes('จำนวนนักเรียน') || q.includes('มีนักเรียน')) {
    return {
      text: `ปีการศึกษา ${activeStudentYear} มีนักเรียนทั้งหมด ${activeStudents.length} คน เปิดสอนระดับชั้น ${schoolInfo.stats.levels} (${schoolInfo.stats.rooms} ห้องเรียน) ครับ`,
      action: { label: 'ดูข้อมูลนักเรียนแยกตามชั้น', to: '/students' },
    };
  }

  if (q.includes('ครูกี่คน') || q.includes('จำนวนครู') || q.includes('บุคลากรกี่คน')) {
    return {
      text: `${schoolInfo.nameTh} มีผู้บริหาร ครู และบุคลากรทั้งหมด ${staffList.length} ท่านครับ`,
      action: { label: 'ดูทำเนียบบุคลากรทั้งหมด', to: '/staff' },
    };
  }

  // 4. Service / Feature intents backed by site data
  if (q.includes('สมัครเรียน') || q.includes('รับสมัคร')) {
    const admNews = newsItems.find((n) => n.category === 'ประกาศรับสมัคร');
    return {
      text: admNews
        ? `${admNews.title}\n${admNews.excerpt}`
        : `${schoolInfo.nameTh} เปิดสอนระดับชั้น ${schoolInfo.stats.levels} สามารถลงทะเบียนสมัครเรียนออนไลน์ได้ที่หน้าบริการ E-Services ครับ`,
      action: { label: 'ไปหน้าสมัครเรียนออนไลน์', to: '/services' },
    };
  }

  if (q.includes('ปพ.') || q.includes('ปพ1') || q.includes('ปพ7') || q.includes('ใบรับรอง') || q.includes('ยื่นคำร้อง') || q.includes('ติดตามคำร้อง')) {
    return {
      text: 'สามารถยื่นคำร้องขอใบรับรอง ปพ.1 / ปพ.7, แจ้งลา, แจ้งซ่อม หรือติดตามสถานะคำร้องด้วยรหัสได้ที่หน้าบริการออนไลน์ (E-Services) ครับ',
      action: { label: 'เปิดหน้าบริการ E-Services', to: '/services' },
    };
  }

  if (q.includes('จองห้อง') || q.includes('จองสถานที่') || q.includes('หอประชุม') || q.includes('อาคาร') || q.includes('ห้องสมุด')) {
    const matchedBldg = CAMPUS_BUILDINGS.find((b) =>
      scoreMatch(normalizeQuery(q).split(' '), `${b.name} ${b.type} ${b.desc}`) > 0
    );
    if (matchedBldg) {
      return {
        text: `${matchedBldg.name} (${matchedBldg.type})\n• ${matchedBldg.desc}\n• พื้นที่: ${matchedBldg.rooms} • รองรับ ${matchedBldg.capacity}`,
        action: { label: 'สำรวจอาคารและจองห้อง', to: '/campus' },
      };
    }
    return {
      text: `${schoolInfo.nameTh} มีอาคารและแหล่งเรียนรู้หลัก ${CAMPUS_BUILDINGS.length} แห่ง สามารถดูรายละเอียดและจองใช้สถานที่ออนไลน์ได้ครับ`,
      action: { label: 'เปิด Campus Explorer', to: '/campus' },
    };
  }

  if (q.includes('sar') || q.includes('ประเมินตนเอง') || q.includes('คุณภาพการศึกษา')) {
    const summary = SAR_STANDARDS.map((s) => `• ${s.code}: ${s.score}% (${s.level})`).join('\n');
    return {
      text: `รายงานประเมินตนเอง SAR ปี 2568 ของ${schoolInfo.nameTh} (คะแนนรวม 86.60% ระดับยอดเยี่ยม):\n${summary}`,
      action: { label: 'ดูรายงาน SAR ฉบับเต็ม', to: '/sar' },
    };
  }

  if (q.includes('o-net') || q.includes('โอเน็ต') || q.includes('คะแนนสอบ')) {
    const summary = ONET_DATA.map((o) => `• ${o.subject}: โรงเรียน ${o.school} (เขต ${o.district} / ประเทศ ${o.national})`).join('\n');
    return {
      text: `ผลทดสอบทางการศึกษาระดับชาติ O-NET ป.6 ในเว็บไซต์:\n${summary}`,
      action: { label: 'ดูกราฟเปรียบเทียบ O-NET', to: '/onet' },
    };
  }

  if (q.includes('งบประมาณ') || q.includes('แผนงาน') || q.includes('โครงการ')) {
    const summary = BUDGET_PLANS.map((b) => `• ${b.plan}: ${b.projects} โครงการ (${b.budget}, คืบหน้า ${b.progress}%)`).join('\n');
    return {
      text: `แผนปฏิบัติการและงบประมาณ ปี 2569 ในระบบข้อมูลสารสนเทศ:\n${summary}`,
      action: { label: 'เปิด Big Data Dashboard', to: '/data-center' },
    };
  }

  if (q.includes('open data') || q.includes('csv') || q.includes('json') || q.includes('ข้อมูลเปิด')) {
    return {
      text: 'สามารถดาวน์โหลดชุดข้อมูลเปิด (Open Data CC BY 4.0) ทั้งสถิตินักเรียน รายงาน SAR/O-NET และงบประมาณเป็นไฟล์ CSV หรือ JSON ได้ที่หน้า Open Data ครับ',
      action: { label: 'เปิดหน้า Open Data', to: '/open-data' },
    };
  }

  if (q.includes('วิดีโอ') || q.includes('skm news') || q.includes('youtube') || q.includes('facebook')) {
    const latestVid = videoNews[0];
    return {
      text: latestVid
        ? `วิดีโอข่าวโรงเรียนล่าสุด (${latestVid.ep}): "${latestVid.title}" (${latestVid.date}) มีทั้งหมด ${videoNews.length} ตอนครับ`
        : 'สามารถรับชมวิดีโอข่าวโรงเรียนได้ที่หน้า SKM News ครับ',
      action: { label: 'เปิดหน้าวิดีโอข่าว', to: '/skm-news' },
    };
  }

  if (q.includes('ข่าวล่าสุด') || q.includes('ประกาศ')) {
    const top = newsItems
      .slice(0, 2)
      .map((n) => `• [${n.date}] ${n.title}`)
      .join('\n');
    if (top) {
      return {
        text: `ข่าวประชาสัมพันธ์ล่าสุดในเว็บไซต์:\n${top}`,
        action: { label: 'ดูข่าวทั้งหมด', to: '/news' },
      };
    }
  }

  if (q.includes('ปฏิทิน') || q.includes('กำหนดการ') || q.includes('สอบกลางภาค') || q.includes('กีฬาสี')) {
    const top = calendarEvents
      .slice(0, 3)
      .map((e) => `• ${e.day} ${e.month}: ${e.title} (${e.location})`)
      .join('\n');
    if (top) {
      return {
        text: `กำหนดการสำคัญในปฏิทินโรงเรียน:\n${top}`,
        action: { label: 'เปิดปฏิทินกิจกรรม (.ics)', to: '/calendar' },
      };
    }
  }

  if (q.includes('สื่อการสอน') || q.includes('dltv') || q.includes('สสวท') || q.includes('ใบงาน')) {
    return {
      text: `คลังสื่อการสอนออนไลน์ในเว็บไซต์มี ${learningMedia.length} หน่วยการเรียนรู้ ครอบคลุมระดับชั้น อ.2 – ป.6 (DLTV, สสวท. Project 14 และครูโรงเรียนศรีขวัญเมือง) ครับ`,
      action: { label: 'เปิดคลังสื่อการสอน', to: '/learning-media' },
    };
  }

  if (q.includes('เกียรติบัตร')) {
    return {
      text: 'สามารถตรวจสอบความถูกต้องของเกียรติบัตรดิจิทัลได้จากปุ่ม "ตรวจสอบเกียรติบัตร" ในศูนย์รวมแอปหน้าแรก (ตัวอย่างรหัส SKM-CERT-2569-001) ครับ',
      action: { label: 'กลับหน้าแรก', to: '/' },
    };
  }

  if (q.includes('admin') || q.includes('แอดมิน') || q.includes('แก้ไขข้อมูล')) {
    return {
      text: 'ผู้ดูแลระบบสามารถจัดการข้อมูลโรงเรียน ข่าว วิดีโอข่าว บุคลากร และข้อมูลนักเรียนรายปีได้ที่หน้า Admin CMS ครับ',
      action: { label: 'ไปหน้า Admin CMS', to: '/admin' },
    };
  }

  // 5. Smart fuzzy inference across ALL website records (staff, students, news, media, OBEC, awards)
  const cleaned = normalizeQuery(q);
  const tokens = cleaned.split(' ').filter((t) => t.length >= 2);
  if (tokens.length === 0) return getFallbackFor(q);

  // Check Staff by subject or name
  const staffMatches = staffList
    .map((s) => ({
      item: s,
      score: scoreMatch(tokens, `${s.name} ${s.role} ${s.dept} ${s.subject}`),
    }))
    .filter((x) => x.score >= 2)
    .sort((a, b) => b.score - a.score);

  if (staffMatches.length > 0) {
    const lines = staffMatches
      .slice(0, 3)
      .map((m) => `• ${m.item.name} — ${m.item.role} (${m.item.subject})`)
      .join('\n');
    return {
      text: `จากข้อมูลบุคลากรในเว็บไซต์ พบข้อมูลที่เกี่ยวข้องดังนี้ครับ:\n${lines}`,
      action: { label: 'ดูทำเนียบบุคลากรทั้งหมด', to: '/staff' },
    };
  }

  // Check Students by name (strictly PDPA-safe: ID, name, grade)
  const studentMatches = activeStudents
    .map((s) => ({
      item: s,
      score: scoreMatch(tokens, `${s.studentId} ${s.fullName}`),
    }))
    .filter((x) => x.score >= 3)
    .sort((a, b) => b.score - a.score);

  if (studentMatches.length > 0) {
    const lines = studentMatches
      .slice(0, 3)
      .map((m) => `• รหัส ${m.item.studentId} — ${m.item.fullName} (ชั้น ${m.item.grade})`)
      .join('\n');
    return {
      text: `พบรายชื่อนักเรียนในปีการศึกษา ${activeStudentYear}:\n${lines}`,
      action: { label: 'เปิดหน้าข้อมูลนักเรียน', to: '/students' },
    };
  }

  // Check News, Media, OBEC Services, Awards
  const candidates = [
    ...newsItems.map((n) => ({
      score: scoreMatch(tokens, `${n.title} ${n.excerpt} ${n.category}`),
      text: `จากข่าวประชาสัมพันธ์ (${n.date}): "${n.title}"\n${n.excerpt}`,
      action: { label: 'อ่านข่าวทั้งหมด', to: '/news' },
    })),
    ...learningMedia.map((m) => ({
      score: scoreMatch(tokens, `${m.title} ${m.subject} ${m.grade} ${m.source}`),
      text: `พบสื่อการสอนในคลัง: "${m.title}" (${m.grade} • ${m.subject} • ${m.source})`,
      action: { label: 'เปิดคลังสื่อการสอน', to: '/learning-media' },
    })),
    ...OBEC_ESERVICES.map((o) => ({
      score: scoreMatch(tokens, `${o.name} ${o.desc} ${o.category}`),
      text: `ระบบงาน สพฐ. ในเว็บไซต์: ${o.name} — ${o.desc} (หมวด ${o.category})`,
      action: { label: 'เปิดรวมระบบ E-Service สพฐ.', to: '/obec-eservice' },
    })),
    ...HALL_OF_PRIDE.map((a) => ({
      score: scoreMatch(tokens, `${a.title} ${a.recipient} ${a.group}`),
      text: `จากทำเนียบเกียรติยศ (${a.year}): ${a.title} — ผู้ได้รับรางวัล: ${a.recipient}`,
      action: { label: 'ดูทำเนียบเกียรติยศ', to: '/achievements' },
    })),
  ]
    .filter((c) => c.score >= 2)
    .sort((a, b) => b.score - a.score);

  if (candidates.length > 0) {
    return { text: candidates[0].text, action: candidates[0].action };
  }

  // 6. Strict 2-tier grounded fallback
  return getFallbackFor(q);
}
