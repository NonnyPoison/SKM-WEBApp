const GH_CONFIG_KEY = 'skm_github_db_config_v1';

export const DEFAULT_GH_CONFIG = {
  owner: 'NonnyPoison',
  repo: 'SKM-WEBApp',
  branch: 'main',
  path: 'public/data/school-db.json',
  token: '',
  autoSync: true,
};

export function loadGithubConfig() {
  try {
    const raw = localStorage.getItem(GH_CONFIG_KEY);
    if (raw) {
      return { ...DEFAULT_GH_CONFIG, ...JSON.parse(raw) };
    }
  } catch {
    // ignore
  }
  return DEFAULT_GH_CONFIG;
}

export function saveGithubConfig(config) {
  try {
    localStorage.setItem(GH_CONFIG_KEY, JSON.stringify(config));
  } catch {
    // ignore
  }
}

function utf8ToBase64(str) {
  const bytes = new TextEncoder().encode(str);
  let binary = '';
  const chunkSize = 0x8000;
  for (let i = 0; i < bytes.length; i += chunkSize) {
    binary += String.fromCharCode(...bytes.subarray(i, i + chunkSize));
  }
  return btoa(binary);
}

/**
 * Fetches the freshest school-db.json:
 * - In local dev: fetches ./data/school-db.json (no-store)
 * - On GitHub Pages: tries raw.githubusercontent.com first (instant updates after Admin commit),
 *   then falls back to the deployed static ./data/school-db.json.
 */
export async function fetchLatestSchoolDb() {
  const cfg = loadGithubConfig();
  const urls = [];

  if (import.meta.env.PROD && cfg.owner && cfg.repo) {
    urls.push(
      `https://raw.githubusercontent.com/${cfg.owner}/${cfg.repo}/${cfg.branch}/${cfg.path}?t=${Date.now()}`
    );
  }
  urls.push(`${import.meta.env.BASE_URL}data/school-db.json?t=${Date.now()}`);

  for (const url of urls) {
    try {
      const res = await fetch(url, { cache: 'no-store' });
      if (res.ok) {
        const json = await res.json();
        if (json && json.schoolInfo) return json;
      }
    } catch {
      // try next URL
    }
  }
  return null;
}

/**
 * Saves the database payload to:
 * 1) Local disk (public/data/school-db.json) via Vite dev middleware when running locally
 * 2) GitHub Repository (public/data/school-db.json) via GitHub Contents API when a Token is configured
 */
export async function persistDatabaseToRemote(storeSnapshot, commitMessage = 'chore(admin): update school-db.json') {
  const payload = {
    version: 2,
    updatedAt: new Date().toISOString(),
    ...storeSnapshot,
  };
  const jsonString = JSON.stringify(payload, null, 2);

  // 1. Try local Vite dev server endpoint first (instant write to public/data/school-db.json)
  if (import.meta.env.DEV) {
    try {
      const devRes = await fetch('/api/save-db', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: jsonString,
      });
      if (devRes.ok) {
        return { ok: true, target: 'local', message: 'บันทึกลงไฟล์ public/data/school-db.json ในเครื่องเรียบร้อยแล้ว' };
      }
    } catch {
      // fall through to GitHub API if configured
    }
  }

  // 2. Save directly to GitHub Repository via Contents API
  const cfg = loadGithubConfig();
  if (!cfg.token || !cfg.token.trim()) {
    return {
      ok: false,
      needsToken: true,
      message: 'บันทึกในเบราว์เซอร์แล้ว — กรุณาใส่ GitHub Token ในปุ่ม "ตั้งค่าฐานข้อมูล GitHub" เพื่อบันทึกขึ้นฐานข้อมูลกลางบน GitHub',
    };
  }

  const apiUrl = `https://api.github.com/repos/${cfg.owner}/${cfg.repo}/contents/${cfg.path}`;
  const headers = {
    Authorization: `Bearer ${cfg.token.trim()}`,
    Accept: 'application/vnd.github+json',
    'Content-Type': 'application/json',
  };

  // Get current file SHA (required by GitHub API to update an existing file)
  let sha;
  const getRes = await fetch(`${apiUrl}?ref=${encodeURIComponent(cfg.branch)}`, {
    headers,
    cache: 'no-store',
  });
  if (getRes.ok) {
    const meta = await getRes.json();
    sha = meta.sha;
  } else if (getRes.status === 401 || getRes.status === 403) {
    throw new Error('GitHub Token ไม่มีสิทธิ์เขียนไฟล์ (ต้องเปิดสิทธิ์ Contents: Read and write)');
  }

  const putRes = await fetch(apiUrl, {
    method: 'PUT',
    headers,
    body: JSON.stringify({
      message: commitMessage,
      content: utf8ToBase64(jsonString),
      branch: cfg.branch,
      ...(sha ? { sha } : {}),
    }),
  });

  if (!putRes.ok) {
    const errBody = await putRes.json().catch(() => ({}));
    throw new Error(errBody.message || `บันทึกขึ้น GitHub ไม่สำเร็จ (HTTP ${putRes.status})`);
  }

  return {
    ok: true,
    target: 'github',
    message: `บันทึกลงฐานข้อมูล GitHub (${cfg.owner}/${cfg.repo}) เรียบร้อยแล้ว! ข้อมูลจะอัปเดตให้ผู้เข้าชมทุกคนเห็นทันที`,
  };
}
