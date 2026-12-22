const THAI_MONTH_MAP = [
  { keys: ['มกราคม', 'ม.ค.', 'มค', 'january', 'jan'], month: 1, abbrTh: 'ม.ค.' },
  { keys: ['กุมภาพันธ์', 'ก.พ.', 'กพ', 'february', 'feb'], month: 2, abbrTh: 'ก.พ.' },
  { keys: ['มีนาคม', 'มี.ค.', 'มีค', 'march', 'mar'], month: 3, abbrTh: 'มี.ค.' },
  { keys: ['เมษายน', 'เม.ย.', 'เมย', 'april', 'apr'], month: 4, abbrTh: 'เม.ย.' },
  { keys: ['พฤษภาคม', 'พ.ค.', 'พค', 'may'], month: 5, abbrTh: 'พ.ค.' },
  { keys: ['มิถุนายน', 'มิ.ย.', 'มิย', 'june', 'jun'], month: 6, abbrTh: 'มิ.ย.' },
  { keys: ['กรกฎาคม', 'ก.ค.', 'กค', 'july', 'jul'], month: 7, abbrTh: 'ก.ค.' },
  { keys: ['สิงหาคม', 'ส.ค.', 'สค', 'august', 'aug'], month: 8, abbrTh: 'ส.ค.' },
  { keys: ['กันยายน', 'ก.ย.', 'กย', 'september', 'sep'], month: 9, abbrTh: 'ก.ย.' },
  { keys: ['ตุลาคม', 'ต.ค.', 'ตค', 'october', 'oct'], month: 10, abbrTh: 'ต.ค.' },
  { keys: ['พฤศจิกายน', 'พ.ย.', 'พย', 'november', 'nov'], month: 11, abbrTh: 'พ.ย.' },
  { keys: ['ธันวาคม', 'ธ.ค.', 'ธค', 'december', 'dec'], month: 12, abbrTh: 'ธ.ค.' },
];

function pad2(n) {
  return String(n).padStart(2, '0');
}

export function formatThaiMonthYearFromDate(dateStr) {
  if (!dateStr) return null;
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(dateStr.trim());
  if (!m) return null;
  const yearCe = Number(m[1]);
  const monthNum = Number(m[2]);
  const dayNum = Number(m[3]);
  const found = THAI_MONTH_MAP.find((item) => item.month === monthNum);
  if (!found) return null;
  const beShort = String(yearCe + 543).slice(-2);
  return {
    day: String(dayNum),
    month: `${found.abbrTh} ${beShort}`,
    isoStart: `${yearCe}${pad2(monthNum)}${pad2(dayNum)}T083000`,
    isoEnd: `${yearCe}${pad2(monthNum)}${pad2(dayNum)}T160000`,
  };
}

/**
 * Parses a calendar event's start and end Date from:
 * 1) Explicit `startDate` ('YYYY-MM-DD') if present
 * 2) Thai/English `day` (e.g. '23', '24-25', '15–28') + `month` (e.g. 'ธ.ค. 69', 'ม.ค. 2570')
 * 3) Fallback `isoStart` / `isoEnd` ('YYYYMMDDTHHMMSS')
 */
export function parseCalendarEventDates(ev) {
  if (!ev) return null;

  // 1. Explicit startDate / endDate (YYYY-MM-DD)
  if (ev.startDate && /^\d{4}-\d{2}-\d{2}$/.test(ev.startDate)) {
    const [y, m, d] = ev.startDate.split('-').map(Number);
    const start = new Date(y, m - 1, d, 0, 0, 0, 0);
    let end = new Date(y, m - 1, d, 23, 59, 59, 999);
    if (ev.endDate && /^\d{4}-\d{2}-\d{2}$/.test(ev.endDate)) {
      const [ey, em, ed] = ev.endDate.split('-').map(Number);
      end = new Date(ey, em - 1, ed, 23, 59, 59, 999);
    }
    return {
      start,
      end,
      isoStart: `${start.getFullYear()}${pad2(start.getMonth() + 1)}${pad2(start.getDate())}T083000`,
      isoEnd: `${end.getFullYear()}${pad2(end.getMonth() + 1)}${pad2(end.getDate())}T160000`,
    };
  }

  // 2. Parse Thai/English day + month fields (source of truth for Admin text inputs)
  const monthRaw = String(ev.month || '').trim().toLowerCase();
  const dayRaw = String(ev.day || '').trim();

  if (monthRaw && dayRaw) {
    let monthNum = null;
    for (const entry of THAI_MONTH_MAP) {
      if (entry.keys.some((k) => monthRaw.includes(k))) {
        monthNum = entry.month;
        break;
      }
    }

    const yearMatch = monthRaw.match(/(\d{2,4})/);
    const dayNums = (dayRaw.match(/\d+/g) || []).map(Number).filter((n) => n >= 1 && n <= 31);

    if (monthNum && dayNums.length > 0) {
      let yearCe = new Date().getFullYear();
      if (yearMatch) {
        const rawY = Number(yearMatch[1]);
        if (rawY >= 2400) {
          yearCe = rawY - 543;
        } else if (rawY >= 1900) {
          yearCe = rawY;
        } else if (rawY >= 50) {
          // 2-digit Thai Buddhist Era (e.g. 69 -> 2569 -> 2026)
          yearCe = 2500 + rawY - 543;
        } else {
          // 2-digit Gregorian (e.g. 26 -> 2026)
          yearCe = 2000 + rawY;
        }
      }

      const startDay = dayNums[0];
      const endDay = dayNums.length > 1 ? Math.max(startDay, dayNums[dayNums.length - 1]) : startDay;
      const start = new Date(yearCe, monthNum - 1, startDay, 0, 0, 0, 0);
      const end = new Date(yearCe, monthNum - 1, endDay, 23, 59, 59, 999);

      return {
        start,
        end,
        isoStart: `${yearCe}${pad2(monthNum)}${pad2(startDay)}T083000`,
        isoEnd: `${yearCe}${pad2(monthNum)}${pad2(endDay)}T160000`,
      };
    }
  }

  // 3. Fallback to isoStart ('YYYYMMDD...')
  if (ev.isoStart && /^\d{8}/.test(ev.isoStart)) {
    const y = Number(ev.isoStart.slice(0, 4));
    const m = Number(ev.isoStart.slice(4, 6));
    const d = Number(ev.isoStart.slice(6, 8));
    const start = new Date(y, m - 1, d, 0, 0, 0, 0);
    let end = new Date(y, m - 1, d, 23, 59, 59, 999);
    if (ev.isoEnd && /^\d{8}/.test(ev.isoEnd)) {
      const ey = Number(ev.isoEnd.slice(0, 4));
      const em = Number(ev.isoEnd.slice(4, 6));
      const ed = Number(ev.isoEnd.slice(6, 8));
      end = new Date(ey, em - 1, ed, 23, 59, 59, 999);
    }
    return {
      start,
      end,
      isoStart: ev.isoStart,
      isoEnd: ev.isoEnd || `${y}${pad2(m)}${pad2(d)}T160000`,
    };
  }

  return null;
}

/**
 * Returns relative status badge info for an event compared to `now`.
 */
export function getCalendarRelativeStatus(ev, now = new Date()) {
  const parsed = parseCalendarEventDates(ev);
  if (!parsed) return { state: 'unknown', daysUntil: null, labelTh: '', labelEn: '' };

  const todayStart = new Date(now.getFullYear(), now.getMonth(), now.getDate(), 0, 0, 0, 0);
  const todayMs = todayStart.getTime();
  const startMs = parsed.start.getTime();
  const endMs = parsed.end.getTime();

  if (endMs < todayMs) {
    return { state: 'past', daysUntil: -1, labelTh: 'ผ่านไปแล้ว', labelEn: 'Completed' };
  }
  if (startMs <= todayMs && endMs >= todayMs) {
    return { state: 'today', daysUntil: 0, labelTh: 'วันนี้', labelEn: 'Today' };
  }
  const diffDays = Math.round((startMs - todayMs) / 86400000);
  if (diffDays === 1) {
    return { state: 'soon', daysUntil: 1, labelTh: 'พรุ่งนี้', labelEn: 'Tomorrow' };
  }
  if (diffDays <= 7) {
    return { state: 'soon', daysUntil: diffDays, labelTh: `อีก ${diffDays} วัน`, labelEn: `In ${diffDays} days` };
  }
  return { state: 'upcoming', daysUntil: diffDays, labelTh: `อีก ${diffDays} วัน`, labelEn: `In ${diffDays} days` };
}

/**
 * Sorts calendar events so upcoming/ongoing events closest to today appear at the top
 * (ascending by start date), followed by past events at the bottom (most recent past first).
 */
export function sortCalendarEventsUpcomingFirst(events = [], now = new Date()) {
  if (!Array.isArray(events)) return [];
  const todayStartMs = new Date(now.getFullYear(), now.getMonth(), now.getDate(), 0, 0, 0, 0).getTime();

  return [...events]
    .map((ev, index) => {
      const parsed = parseCalendarEventDates(ev);
      if (!parsed) {
        return {
          ev,
          index,
          isUpcoming: true,
          startMs: Number.MAX_SAFE_INTEGER,
          endMs: Number.MAX_SAFE_INTEGER,
        };
      }
      const startMs = parsed.start.getTime();
      const endMs = parsed.end.getTime();
      const isUpcoming = endMs >= todayStartMs;
      return {
        ev: {
          ...ev,
          isoStart: parsed.isoStart,
          isoEnd: parsed.isoEnd,
        },
        index,
        isUpcoming,
        startMs,
        endMs,
      };
    })
    .sort((a, b) => {
      // 1. Upcoming / ongoing events always come BEFORE past events
      if (a.isUpcoming !== b.isUpcoming) {
        return a.isUpcoming ? -1 : 1;
      }
      // 2. Among upcoming events: nearest date first (ascending)
      if (a.isUpcoming) {
        if (a.startMs !== b.startMs) return a.startMs - b.startMs;
        if (a.endMs !== b.endMs) return a.endMs - b.endMs;
        return a.index - b.index;
      }
      // 3. Among past events: most recently ended first (descending)
      if (a.startMs !== b.startMs) return b.startMs - a.startMs;
      return a.index - b.index;
    })
    .map((item) => item.ev);
}
