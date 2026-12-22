import { useEffect, useState } from 'react';
import {
  ArrowRight,
  ArrowUp,
  CheckCircle2,
  MessageCircle,
  Search,
  Send,
  ShieldCheck,
  Sparkles,
  UserCheck,
  X,
} from 'lucide-react';
import { useSchoolStore } from '../context/SchoolStoreContext';
import { useRouter } from '../context/RouterContext';
import { useLang } from '../context/LangContext';
import { CAMPUS_BUILDINGS, SAMPLE_CERTIFICATES } from '../data/schoolData';
import { answerFromSiteOnly } from '../utils/schoolAiAssistant';
import { assetUrl } from '../utils/assetUrl';

const PROMPTS_BY_PERSONA = {
  parent: ['อัตลักษณ์คืออะไร', 'ผู้อำนวยการชื่ออะไร', 'ครูประจำชั้น ม.2/2', 'ข่าวล่าสุดของโรงเรียน'],
  student: ['ใครสอนคอมพิวเตอร์', 'เปิดคลังสื่อการสอน', 'ปฏิทินสอบกลางภาค', 'ดูผล O-NET ป.6'],
  teacher: ['ระบบ E-Service สพฐ.', 'มีนักเรียนกี่คน', 'ดาวน์โหลด Open Data', 'เข้าหน้า Admin CMS'],
  visitor: ['ผู้อำนวยการชื่ออะไร', 'ดูรายงาน SAR 2568', 'ติดต่อโรงเรียนศรีขวัญเมือง', 'ข่าวล่าสุดของโรงเรียน'],
};

const PROMPTS_EN = ['School identity', 'School Director', 'Student count', 'SAR 2025 report'];

export function GlobalOverlays({
  persona = 'parent',
  chatOpen,
  setChatOpen,
  searchOpen,
  setSearchOpen,
  portalOpen,
  setPortalOpen,
  portalUser,
  setPortalUser,
  certOpen,
  setCertOpen,
}) {
  const store = useSchoolStore();
  const { schoolInfo, newsItems, learningMedia, staffList, welcomeConfig } = store;
  const { lang, t } = useLang();
  const { path, navigate } = useRouter();

  const todayKey = new Date().toISOString().slice(0, 10);
  const welcomeVersion = welcomeConfig?.updatedKey || 'default-v1';

  const [dismissedSession, setDismissedSession] = useState(false);
  const [dontShowToday, setDontShowToday] = useState(false);

  const isWelcomeHiddenToday = (() => {
    try {
      const raw = localStorage.getItem('skm_hide_welcome_v2');
      if (raw) {
        const parsed = JSON.parse(raw);
        return parsed.date === todayKey && parsed.key === welcomeVersion;
      }
      return false;
    } catch {
      return false;
    }
  })();

  const showWelcome =
    Boolean(welcomeConfig?.enabled !== false) &&
    path !== '/admin' &&
    !dismissedSession &&
    !isWelcomeHiddenToday;

  const [showCookie, setShowCookie] = useState(() => {
    try {
      return !localStorage.getItem('skm_cookie_choice');
    } catch {
      return false;
    }
  });

  const [searchQuery, setSearchQuery] = useState('');
  const [chatInput, setChatInput] = useState('');
  const [messages, setMessages] = useState([
    {
      role: 'bot',
      text: `สวัสดีครับ ผู้ช่วย AI ${schoolInfo.nameTh} พร้อมช่วยค้นหาข้อมูลครู ข่าวสาร ปฏิทิน สื่อการสอน และบริการออนไลน์ให้คุณตลอด 24 ชม. ครับ`,
    },
  ]);

  const [certCode, setCertCode] = useState('SKM-CERT-2569-001');
  const [portalRole, setPortalRole] = useState('ครูและบุคลากร');
  const [portalId, setPortalId] = useState('SKM-001');

  useEffect(() => {
    function onKeyDown(e) {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setSearchOpen((prev) => !prev);
      } else if (e.key === 'Escape') {
        setSearchOpen(false);
        setPortalOpen(false);
        setCertOpen(false);
      }
    }
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [setSearchOpen, setPortalOpen, setCertOpen]);

  function getBotReply(text) {
    return answerFromSiteOnly(text, store);
  }

  function closeWelcome() {
    if (dontShowToday) {
      try {
        localStorage.setItem(
          'skm_hide_welcome_v2',
          JSON.stringify({ date: todayKey, key: welcomeVersion })
        );
      } catch {
        // ignore
      }
    }
    setDismissedSession(true);
  }

  function handleWelcomeLink() {
    const link = (welcomeConfig?.linkUrl || '').trim();
    if (!link) return;
    closeWelcome();
    if (/^https?:\/\//i.test(link)) {
      window.open(link, '_blank', 'noopener,noreferrer');
    } else {
      navigate(link.startsWith('/') ? link : `/${link}`);
    }
  }

  function handleCookie(choice) {
    try {
      localStorage.setItem('skm_cookie_choice', choice);
    } catch {
      // ignore
    }
    setShowCookie(false);
  }

  function sendChat(text) {
    const clean = text.trim();
    if (!clean) return;
    const reply = getBotReply(clean);
    setMessages((prev) => [
      ...prev,
      { role: 'user', text: clean },
      { role: 'bot', text: reply.text, action: reply.action },
    ]);
    setChatInput('');
  }

  const chatPrompts = lang === 'en' ? PROMPTS_EN : PROMPTS_BY_PERSONA[persona] || PROMPTS_BY_PERSONA.parent;

  const q = searchQuery.trim().toLowerCase();
  const searchResults =
    q.length < 2
      ? []
      : [
          ...newsItems.filter((n) => n.title.toLowerCase().includes(q)).map((n) => ({
            type: 'ข่าวสาร',
            title: n.title,
            to: '/news',
          })),
          ...learningMedia.filter((m) => m.title.toLowerCase().includes(q) || m.subject.toLowerCase().includes(q)).map((m) => ({
            type: `สื่อ ${m.grade}`,
            title: m.title,
            to: '/learning-media',
          })),
          ...staffList.filter((s) => s.name.toLowerCase().includes(q) || s.subject.toLowerCase().includes(q)).map((s) => ({
            type: 'บุคลากร',
            title: `${s.name} — ${s.role}`,
            to: '/staff',
          })),
          ...CAMPUS_BUILDINGS.filter((b) => b.name.toLowerCase().includes(q)).map((b) => ({
            type: 'อาคารสถานที่',
            title: b.name,
            to: '/campus',
          })),
        ].slice(0, 8);

  const verifiedCert = SAMPLE_CERTIFICATES[certCode.trim().toUpperCase()];

  return (
    <>
      {showWelcome && (
        <div className="modal-overlay" role="dialog" aria-modal="true" onClick={closeWelcome}>
          <div
            className="modal-dialog"
            style={{ maxWidth: welcomeConfig?.layout === 'poster' ? 560 : 510 }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="modal-header">
              <div>
                {(welcomeConfig?.badgeTh || welcomeConfig?.badgeEn) && (
                  <span className="tag-badge gold">
                    {t(
                      welcomeConfig.badgeTh || schoolInfo.districtTh,
                      welcomeConfig.badgeEn || welcomeConfig.badgeTh || schoolInfo.districtEn
                    )}
                  </span>
                )}
                {(welcomeConfig?.titleTh || welcomeConfig?.titleEn) && (
                  <h3 style={{ margin: '8px 0 0', fontFamily: 'var(--font-serif)' }}>
                    {t(
                      welcomeConfig.titleTh || `ยินดีต้อนรับสู่ ${schoolInfo.nameTh}`,
                      welcomeConfig.titleEn || welcomeConfig.titleTh || `Welcome to ${schoolInfo.nameEn}`
                    )}
                  </h3>
                )}
              </div>
              <button type="button" className="modal-close-btn" onClick={closeWelcome} aria-label={t('ปิด', 'Close')}>
                <X size={18} />
              </button>
            </div>
            {welcomeConfig?.image && (
              <img
                src={assetUrl(welcomeConfig.image)}
                alt={t(welcomeConfig.titleTh || schoolInfo.nameTh, welcomeConfig.titleEn || schoolInfo.nameEn)}
                style={{
                  width: '100%',
                  maxHeight: welcomeConfig?.layout === 'poster' ? 420 : 250,
                  objectFit: welcomeConfig?.layout === 'poster' ? 'contain' : 'cover',
                  background: welcomeConfig?.layout === 'poster' ? 'var(--bg-subtle)' : 'transparent',
                  borderRadius: 10,
                  marginBottom: 12,
                }}
              />
            )}
            {(welcomeConfig?.messageTh || welcomeConfig?.messageEn) && (
              <p style={{ margin: '0 0 14px', fontSize: '0.9rem', color: 'var(--ink-secondary)', whiteSpace: 'pre-line' }}>
                {t(
                  welcomeConfig.messageTh,
                  welcomeConfig.messageEn || welcomeConfig.messageTh
                )}
              </p>
            )}
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 12, flexWrap: 'wrap' }}>
              <label style={{ display: 'inline-flex', alignItems: 'center', gap: 6, fontSize: '0.84rem' }}>
                <input type="checkbox" checked={dontShowToday} onChange={(e) => setDontShowToday(e.target.checked)} />
                {t('ไม่ต้องแสดงอีกในวันนี้', "Don't show again today")}
              </label>
              <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                {welcomeConfig?.linkUrl?.trim() && (
                  <button type="button" className="btn btn-outline" onClick={handleWelcomeLink}>
                    {t(
                      welcomeConfig.linkTextTh || 'ดูรายละเอียด',
                      welcomeConfig.linkTextEn || welcomeConfig.linkTextTh || 'Learn More'
                    )}
                  </button>
                )}
                <button type="button" className="btn btn-blue" onClick={closeWelcome}>
                  {t(
                    welcomeConfig?.buttonTextTh || 'เข้าสู่เว็บไซต์',
                    welcomeConfig?.buttonTextEn || welcomeConfig?.buttonTextTh || 'Enter Website'
                  )}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {searchOpen && (
        <div className="modal-overlay" role="dialog" aria-modal="true" onClick={() => setSearchOpen(false)}>
          <div className="modal-dialog" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                <Search size={18} color="var(--blue-600)" />
                <strong>{t(`ค้นหาข้อมูล${schoolInfo.nameTh} (Ctrl+K)`, `Search ${schoolInfo.nameEn} (Ctrl+K)`)}</strong>
              </div>
              <button type="button" className="modal-close-btn" onClick={() => setSearchOpen(false)}><X size={18} /></button>
            </div>
            <input
              type="text"
              autoFocus
              className="form-input"
              placeholder={t('พิมพ์อย่างน้อย 2 ตัวอักษร เช่น รับสมัคร, Scratch, ศิลปหัตถกรรม, ห้องสมุด...', 'Type at least 2 characters to search news, staff, or media...')}
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
            <div className="pill-row" style={{ marginTop: 12 }}>
              {['รับสมัคร', 'Scratch', 'ศิลปหัตถกรรม', 'ห้องสมุด'].map((kw) => (
                <button key={kw} type="button" className="pill-btn" onClick={() => setSearchQuery(kw)}>{kw}</button>
              ))}
            </div>
            <div style={{ marginTop: 16, display: 'flex', flexDirection: 'column', gap: 8 }}>
              {searchResults.map((res, i) => (
                <button
                  key={i}
                  type="button"
                  className="building-item-btn"
                  onClick={() => {
                    setSearchOpen(false);
                    navigate(res.to);
                  }}
                >
                  <div>
                    <span className="tag-badge" style={{ marginRight: 8 }}>{res.type}</span>
                    <span style={{ fontSize: '0.9rem', fontWeight: 600 }}>{res.title}</span>
                  </div>
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      {certOpen && (
        <div className="modal-overlay" role="dialog" aria-modal="true" onClick={() => setCertOpen(false)}>
          <div className="modal-dialog" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                <ShieldCheck size={20} color="#15803d" />
                <strong>ตรวจสอบเกียรติบัตรดิจิทัล</strong>
              </div>
              <button type="button" className="modal-close-btn" onClick={() => setCertOpen(false)}><X size={18} /></button>
            </div>
            <input type="text" className="form-input" value={certCode} onChange={(e) => setCertCode(e.target.value)} />
            <div className="pill-row" style={{ marginTop: 10, marginBottom: 16 }}>
              {Object.keys(SAMPLE_CERTIFICATES).map((code) => (
                <button key={code} type="button" className="pill-btn" onClick={() => setCertCode(code)}>ตัวอย่าง: {code}</button>
              ))}
            </div>
            {verifiedCert ? (
              <div className="status-banner">
                <div style={{ display: 'flex', alignItems: 'center', gap: 8, fontWeight: 700 }}>
                  <CheckCircle2 size={18} color="#15803d" /> เกียรติบัตรฉบับจริง — ยืนยันโดย {schoolInfo.nameTh}
                </div>
                <div style={{ marginTop: 8, fontSize: '0.9rem' }}>
                  <div>ผู้ได้รับ: <strong>{verifiedCert.recipient}</strong></div>
                  <div>รายการ: {verifiedCert.event}</div>
                  <div>ออกให้เมื่อ: {verifiedCert.issuedDate}</div>
                  <div>ลงนามโดย: {verifiedCert.signedBy}</div>
                </div>
              </div>
            ) : (
              <div style={{ color: '#b91c1c', fontSize: '0.88rem' }}>ไม่พบรหัสเกียรติบัตรนี้ในระบบ</div>
            )}
          </div>
        </div>
      )}

      {portalOpen && (
        <div className="modal-overlay" role="dialog" aria-modal="true" onClick={() => setPortalOpen(false)}>
          <div className="modal-dialog" style={{ maxWidth: 460 }} onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                <UserCheck size={20} color="var(--blue-600)" />
                <strong>School Portal ({schoolInfo.shortCode})</strong>
              </div>
              <button type="button" className="modal-close-btn" onClick={() => setPortalOpen(false)}><X size={18} /></button>
            </div>
            {portalUser ? (
              <div>
                <div className="status-banner" style={{ marginBottom: 14 }}>
                  เข้าสู่ระบบในฐานะ <strong>{portalUser.role}</strong> ({portalUser.name})
                </div>
                <div style={{ display: 'flex', gap: 10 }}>
                  <button
                    type="button"
                    className="btn btn-gold"
                    onClick={() => {
                      setPortalOpen(false);
                      navigate('/admin');
                    }}
                  >
                    ไปหน้า Admin CMS
                  </button>
                  <button type="button" className="btn btn-outline" onClick={() => setPortalUser(null)}>
                    ออกจากระบบ
                  </button>
                </div>
              </div>
            ) : (
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  setPortalUser({ role: portalRole, name: `${portalRole} #${portalId}` });
                }}
              >
                <div className="form-field" style={{ marginBottom: 12 }}>
                  <label className="form-label">บทบาท</label>
                  <select className="form-select" value={portalRole} onChange={(e) => setPortalRole(e.target.value)}>
                    <option>ครูและบุคลากร</option>
                    <option>นักเรียน</option>
                    <option>ผู้ปกครอง</option>
                  </select>
                </div>
                <div className="form-field" style={{ marginBottom: 16 }}>
                  <label className="form-label">รหัสผู้ใช้งาน</label>
                  <input className="form-input" required value={portalId} onChange={(e) => setPortalId(e.target.value)} />
                </div>
                <button type="submit" className="btn btn-blue" style={{ width: '100%' }}>เข้าสู่ระบบ</button>
              </form>
            )}
          </div>
        </div>
      )}

      {showCookie && (
        <div className="cookie-banner">
          <div style={{ fontWeight: 700, marginBottom: 4 }}>{t('นโยบายคุกกี้และความเป็นส่วนตัว (PDPA)', 'Cookie & Privacy Policy (PDPA)')}</div>
          <p style={{ margin: '0 0 10px', color: 'var(--ink-secondary)' }}>
            {t(
              `เว็บไซต์${schoolInfo.nameTh}ใช้คุกกี้เพื่อจดจำการตั้งค่าการแสดงผลและภาษา`,
              `${schoolInfo.nameEn} uses cookies to remember your display and language preferences.`
            )}
          </p>
          <div style={{ display: 'flex', gap: 8 }}>
            <button type="button" className="btn btn-blue" style={{ padding: '6px 12px', fontSize: '0.8rem' }} onClick={() => handleCookie('all')}>
              {t('ยอมรับทั้งหมด', 'Accept All')}
            </button>
            <button type="button" className="btn btn-outline" style={{ padding: '6px 12px', fontSize: '0.8rem' }} onClick={() => handleCookie('essential')}>
              {t('เฉพาะที่จำเป็น', 'Essential Only')}
            </button>
          </div>
        </div>
      )}

      <div className="floating-tools">
        {chatOpen && (
          <div className="chat-panel" role="dialog" aria-label={t('ผู้ช่วย AI โรงเรียนศรีขวัญเมือง', 'Srikhwanmuang School AI Assistant')}>
            <div className="chat-header">
              <div>
                <div style={{ fontWeight: 700, fontSize: '0.92rem', display: 'inline-flex', alignItems: 'center', gap: 6 }}>
                  <Sparkles size={15} color="#93d0ff" /> {t('ผู้ช่วย AI โรงเรียน 24 ชม.', '24/7 School AI Assistant')}
                </div>
                <div style={{ fontSize: '0.72rem', color: '#cbd5e1' }}>
                  {t(`${schoolInfo.nameTh} • ค้นหาข้อมูลสดในระบบ`, `${schoolInfo.nameEn} • Site Knowledge Only`)}
                </div>
              </div>
              <button type="button" className="modal-close-btn" style={{ width: 28, height: 28 }} onClick={() => setChatOpen(false)} aria-label={t('ปิดแชต', 'Close chat')}>
                <X size={15} />
              </button>
            </div>
            <div className="chat-body" aria-live="polite">
              {messages.map((m, i) => (
                <div key={i} className={`chat-bubble ${m.role}`} style={{ whiteSpace: 'pre-line' }}>
                  <div>{m.text}</div>
                  {m.action && (
                    <button
                      type="button"
                      className="chat-action-btn"
                      onClick={() => {
                        setChatOpen(false);
                        navigate(m.action.to);
                      }}
                    >
                      {m.action.label} <ArrowRight size={13} />
                    </button>
                  )}
                </div>
              ))}
              <div className="pill-row">
                {chatPrompts.map((p) => (
                  <button key={p} type="button" className="pill-btn" style={{ fontSize: '0.74rem', padding: '4px 10px' }} onClick={() => sendChat(p)}>{p}</button>
                ))}
              </div>
            </div>
            <form style={{ display: 'flex', gap: 6, padding: 10, borderTop: '1px solid var(--border-light)' }} onSubmit={(e) => { e.preventDefault(); sendChat(chatInput); }}>
              <input type="text" className="form-input" style={{ padding: '7px 10px', fontSize: '0.84rem' }} placeholder={t('ถามชื่อครู วิชา ข้อมูลโรงเรียน...', 'Ask about teachers, classes, or school info...')} value={chatInput} onChange={(e) => setChatInput(e.target.value)} />
              <button type="submit" className="btn btn-blue" style={{ padding: '7px 12px', minHeight: 36 }} aria-label={t('ส่ง', 'Send')}><Send size={15} /></button>
            </form>
          </div>
        )}
        <button type="button" className="fab-btn secondary" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} aria-label={t('กลับขึ้นด้านบน', 'Back to top')}>
          <ArrowUp size={18} />
        </button>
        <button type="button" className="fab-btn" onClick={() => setChatOpen((v) => !v)}>
          <MessageCircle size={18} /> {t('ถามได้ที่นี่', 'Ask AI')}
        </button>
      </div>
    </>
  );
}
