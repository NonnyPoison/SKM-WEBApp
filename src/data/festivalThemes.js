export const DEFAULT_WELCOME_CONFIG = {
  enabled: true,
  layout: 'standard', // 'standard' | 'poster'
  badgeTh: 'สำนักงานเขตพื้นที่การศึกษาประถมศึกษาอุดรธานี เขต 3',
  badgeEn: 'Udon Thani Primary Educational Service Area Office 3',
  titleTh: 'ยินดีต้อนรับสู่ โรงเรียนศรีขวัญเมือง',
  titleEn: 'Welcome to SRIKHWANMUANG SCHOOL',
  messageTh:
    'เปิดใช้งานระบบเว็บไซต์โฉมใหม่ แยกหน้าบริการครบวงจร พร้อมข้อมูลนักเรียน School Big Data และวิดีโอข่าวโรงเรียน',
  messageEn:
    'Explore our redesigned school web app featuring Student Directory, School Big Data, SAR Reports, and SKM Video News.',
  image: '/images/campus-hero.jpg',
  buttonTextTh: 'เข้าสู่เว็บไซต์',
  buttonTextEn: 'Enter Website',
  linkUrl: '',
  linkTextTh: 'ดูรายละเอียดเพิ่มเติม',
  linkTextEn: 'Learn More',
  updatedKey: 'default-v1',
};

export const FESTIVAL_PRESETS = [
  {
    id: 'none',
    nameTh: 'ธีมมาตรฐานโรงเรียน (ปกติ)',
    nameEn: 'Standard School Theme',
    seasonHint: 'ค่าเริ่มต้น สีฟ้า–แดง ประจำโรงเรียน',
    icon: '🏫',
    effect: 'none',
    bannerGradient: 'linear-gradient(90deg, #0b355e 0%, #1668b8 55%, #a31e2c 100%)',
    bannerTextColor: '#ffffff',
    accentColor: '#1668b8',
    bannerTextTh: '',
    bannerTextEn: '',
    showBanner: false,
    showParticles: false,
    applyColorAccent: false,
  },
  {
    id: 'newyear',
    nameTh: 'เทศกาลส่งท้ายปีเก่า ต้อนรับปีใหม่',
    nameEn: 'Happy New Year & Winter Celebration',
    seasonHint: 'ธันวาคม – มกราคม (หิมะและประกายดาวสีทอง)',
    icon: '🎄',
    effect: 'snow',
    bannerGradient: 'linear-gradient(90deg, #0b355e 0%, #8f1d2c 52%, #b7791f 100%)',
    bannerTextColor: '#fffdf7',
    accentColor: '#d97706',
    bannerTextTh:
      'สวัสดีปีใหม่ • โรงเรียนศรีขวัญเมือง ขอส่งความสุขและปรารถนาดีแด่นักเรียน ผู้ปกครอง และชุมชนทุกท่าน',
    bannerTextEn:
      'Happy New Year from Srikhwanmuang School — Wishing joy, good health, and success to all students and families.',
    showBanner: true,
    showParticles: true,
    applyColorAccent: true,
  },
  {
    id: 'children_day',
    nameTh: 'วันเด็กแห่งชาติ & วันครู',
    nameEn: "National Children's & Teachers' Day",
    seasonHint: 'มกราคม (ดาวสีพาสเทลสดใส)',
    icon: '🎈',
    effect: 'confetti',
    bannerGradient: 'linear-gradient(90deg, #0369a1 0%, #2563eb 52%, #db2777 100%)',
    bannerTextColor: '#ffffff',
    accentColor: '#0284c7',
    bannerTextTh:
      'สุขสันต์วันเด็กแห่งชาติ • ส่งเสริมเด็กและเยาวชนศรีขวัญเมืองให้ใฝ่เรียน มีวินัย และเติบโตอย่างมีความสุข',
    bannerTextEn:
      "Happy National Children's Day — Empowering Srikhwanmuang students to learn, dream, and grow happily.",
    showBanner: true,
    showParticles: true,
    applyColorAccent: true,
  },
  {
    id: 'songkran',
    nameTh: 'เทศกาลสงกรานต์ (ปีใหม่ไทย)',
    nameEn: 'Songkran Thai New Year Festival',
    seasonHint: 'เมษายน (หยดน้ำเย็นฉ่ำและกลีบดอกมะลิ)',
    icon: '💦',
    effect: 'songkran',
    bannerGradient: 'linear-gradient(90deg, #0e4a84 0%, #0284c7 52%, #0d9488 100%)',
    bannerTextColor: '#ffffff',
    accentColor: '#0284c7',
    bannerTextTh:
      'สุขสันต์วันสงกรานต์ สืบสานประเพณีปีใหม่ไทย • ร่วมรดน้ำขอพรผู้ใหญ่ เดินทางปลอดภัยทุกครอบครัว',
    bannerTextEn:
      'Happy Songkran Thai New Year — Wishing every family a joyful, refreshing, and safe holiday.',
    showBanner: true,
    showParticles: true,
    applyColorAccent: true,
  },
  {
    id: 'buddhist_day',
    nameTh: 'วันสำคัญทางพระพุทธศาสนา',
    nameEn: 'Buddhist Holy Day Observance',
    seasonHint: 'มาฆบูชา / วิสาขบูชา / อาสาฬหบูชา / เข้าพรรษา',
    icon: '🪷',
    effect: 'lanterns',
    bannerGradient: 'linear-gradient(90deg, #78350f 0%, #b45309 55%, #d97706 100%)',
    bannerTextColor: '#fffbeb',
    accentColor: '#b45309',
    bannerTextTh:
      'ร่วมสืบสานวันสำคัญทางพระพุทธศาสนา • สั่งสมคุณธรรมความดี ตามปรัชญา “ความรู้คู่คุณธรรม นำชีวิตเจริญ”',
    bannerTextEn:
      'Observing Buddhist Holy Day — Cultivating mindfulness, virtue, and wisdom together.',
    showBanner: true,
    showParticles: true,
    applyColorAccent: true,
  },
  {
    id: 'mothers_day',
    nameTh: 'วันแม่แห่งชาติ (๑๒ สิงหาคม)',
    nameEn: "National Mother's Day (12 August)",
    seasonHint: 'สิงหาคม (โทนสีฟ้าและกลีบดอกมะลิบริสุทธิ์)',
    icon: '🩵',
    effect: 'jasmine',
    bannerGradient: 'linear-gradient(90deg, #0c4a6e 0%, #0284c7 55%, #38bdf8 100%)',
    bannerTextColor: '#ffffff',
    accentColor: '#0284c7',
    bannerTextTh:
      '๑๒ สิงหาคม วันแม่แห่งชาติ • น้อมรำลึกในพระมหากรุณาธิคุณ และร่วมร้อยดวงใจกตัญญูแด่คุณแม่',
    bannerTextEn:
      "12 August National Mother's Day — Honoring royal grace and celebrating gratitude to mothers everywhere.",
    showBanner: true,
    showParticles: true,
    applyColorAccent: true,
  },
  {
    id: 'loy_krathong',
    nameTh: 'ประเพณีลอยกระทง',
    nameEn: 'Loy Krathong Festival',
    seasonHint: 'พฤศจิกายน (แสงโคมและละอองทองลอยขึ้นสู่ท้องฟ้า)',
    icon: '🏮',
    effect: 'lanterns',
    bannerGradient: 'linear-gradient(90deg, #1e1b4b 0%, #312e81 48%, #b45309 100%)',
    bannerTextColor: '#fef3c7',
    accentColor: '#d97706',
    bannerTextTh:
      'สืบสานประเพณีลอยกระทงวิถีไทย • ร่วมอนุรักษ์สายน้ำ วัฒนธรรมท้องถิ่น และสิ่งแวดล้อมอย่างยั่งยืน',
    bannerTextEn:
      'Happy Loy Krathong Festival — Preserving Thai cultural heritage and clean waterways.',
    showBanner: true,
    showParticles: true,
    applyColorAccent: true,
  },
  {
    id: 'fathers_day',
    nameTh: 'วันชาติ และวันพ่อแห่งชาติ (๕ ธันวาคม)',
    nameEn: "National Day & Father's Day (5 December)",
    seasonHint: 'ธันวาคม (โทนสีเหลืองทองดอกพุทธรักษา)',
    icon: '🌼',
    effect: 'gold_petals',
    bannerGradient: 'linear-gradient(90deg, #713f12 0%, #a16207 52%, #ca8a04 100%)',
    bannerTextColor: '#fefce8',
    accentColor: '#b45309',
    bannerTextTh:
      '๕ ธันวาคม วันคล้ายวันพระบรมราชสมภพ วันชาติ และวันพ่อแห่งชาติ • น้อมรำลึกในพระมหากรุณาธิคุณอันหาที่สุดมิได้',
    bannerTextEn:
      "5 December National Day & Father's Day — In humble remembrance and gratitude.",
    showBanner: true,
    showParticles: true,
    applyColorAccent: true,
  },
  {
    id: 'sports_academic',
    nameTh: 'กีฬาสีสัมพันธ์ & เปิดบ้านวิชาการ',
    nameEn: 'School Sports & Academic Open House',
    seasonHint: 'กิจกรรมพิเศษโรงเรียน / ลูกเสือ / ศิลปหัตถกรรม',
    icon: '🏆',
    effect: 'confetti',
    bannerGradient: 'linear-gradient(90deg, #0b355e 0%, #1668b8 48%, #c22737 100%)',
    bannerTextColor: '#ffffff',
    accentColor: '#c22737',
    bannerTextTh:
      'ยินดีต้อนรับสู่กิจกรรมพิเศษ โรงเรียนศรีขวัญเมือง • ร่วมส่งกำลังใจให้นักเรียนแสดงศักยภาพวิชาการ กีฬา และกิจกรรมลูกเสือ',
    bannerTextEn:
      'Welcome to Srikhwanmuang School Special Events — Cheering on our students in academics, sports, and scouting!',
    showBanner: true,
    showParticles: true,
    applyColorAccent: true,
  },
  {
    id: 'mourning',
    nameTh: 'โหมดไว้อาลัย / น้อมรำลึก (โทนสุภาพ ขาว–ดำ)',
    nameEn: 'Respect & Mourning Mode (Monochrome)',
    seasonHint: 'ปรับสีเว็บเป็นโทนสุภาพ พร้อมติดริบบิ้นสีดำไว้อาลัยมุมบน',
    icon: '🖤',
    effect: 'mourning_ribbon',
    bannerGradient: 'linear-gradient(90deg, #111827 0%, #1f2937 55%, #374151 100%)',
    bannerTextColor: '#f9fafb',
    accentColor: '#1f2937',
    bannerTextTh:
      'โรงเรียนศรีขวัญเมือง ขอน้อมรำลึกในพระมหากรุณาธิคุณ และร่วมแสดงความอาลัยอย่างสุดซึ้ง',
    bannerTextEn:
      'Srikhwanmuang School expresses our deepest respect and solemn remembrance.',
    showBanner: true,
    showParticles: true,
    applyColorAccent: true,
  },
];

export const DEFAULT_FESTIVAL_THEME = {
  presetId: 'none',
  icon: '🏫',
  effect: 'none', // 'none' | 'snow' | 'confetti' | 'songkran' | 'jasmine' | 'lanterns' | 'gold_petals' | 'mourning_ribbon'
  intensity: 'medium', // 'subtle' | 'medium' | 'festive'
  showBanner: false,
  showParticles: false,
  applyColorAccent: false,
  bannerTextTh: '',
  bannerTextEn: '',
  ctaUrl: '',
  ctaTextTh: 'ดูกิจกรรม',
  ctaTextEn: 'View Events',
};

export function getFestivalPresetById(id) {
  return FESTIVAL_PRESETS.find((p) => p.id === id) || FESTIVAL_PRESETS[0];
}
