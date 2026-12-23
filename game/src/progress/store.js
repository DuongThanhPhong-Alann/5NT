import { validSave, upgradeSave } from './schema.js';

const key = '5nt.progress.v1';
const identityKey = '5nt.player';
const status = text => {
  for (const el of document.querySelectorAll('[data-save-status]')) el.textContent = text;
};

export function createProgressStore() {
  let token, local = true, dirty = false, busy = false, conflict = false;
  let revision = 0, save = null, nextRetry = 0;
  try {
    token = localStorage.getItem(identityKey);
    if (!token) {
      token = Array.from(crypto.getRandomValues(new Uint8Array(32)), b => b.toString(16).padStart(2,'0')).join('');
      localStorage.setItem(identityKey, token);
    }
    const cached = JSON.parse(localStorage.getItem(key));
    if (validSave(cached?.save)) {
      save = upgradeSave(cached.save);
      revision = cached.revision || 0;
      dirty = cached.dirty;
    }
  } catch {
    local = false;
    token = null;
    status('Trình duyệt không cho lưu tiến trình');
  }

  function persist() {
    if (!local) return;
    try {
      localStorage.setItem(key, JSON.stringify({ revision, save, dirty }));
    } catch {
      local = false;
      status('Không thể ghi bản lưu trên máy');
    }
  }

  async function request(body) {
    const response = await fetch('/api/progress', {
      method: body ? 'PUT' : 'GET',
      headers: { Authorization: 'Bearer ' + token, 'Content-Type': 'application/json' },
      body: body && JSON.stringify(body),
      keepalive: !!body,
      signal: AbortSignal.timeout(7000)
    });
    if (response.status === 409) {
      conflict = true;
      status('Bản lưu đã đổi ở thẻ khác. Hãy tải lại trang.');
    }
    if (!response.ok) throw new Error('save unavailable');
    return response.json();
  }

  function offline() {
    nextRetry = Date.now() + 30000;
    if (!conflict && local) status(save ? 'Đã lưu trên máy · Chờ đồng bộ' : 'Chế độ lưu trên máy');
  }

  async function sync() {
    if (!dirty || busy || !token || conflict || Date.now() < nextRetry) return;
    busy = true;
    const snapshot = save;
    try {
      const result = await request({ revision, save: snapshot });
      revision = result.revision;
      dirty = snapshot !== save;
      persist();
      if (!dirty) status('Đã lưu trên MongoDB');
    } catch {
      offline();
    } finally {
      busy = false;
    }
    if (dirty && !conflict && Date.now() >= nextRetry) void sync();
  }

  async function load() {
    if (!token) return;
    busy = true;
    try {
      const remote = await request();
      if (remote.save && !validSave(remote.save)) throw new Error('invalid save');
      if (remote.save && (!save || remote.revision > revision || !dirty && remote.revision === revision)) {
        revision = remote.revision;
        save = upgradeSave(remote.save);
        dirty = false;
        persist();
        status('Đã tải từ MongoDB');
      } else if (!remote.save && save) {
        revision = 0;
        dirty = true;
      }
    } catch {
      offline();
    } finally {
      busy = false;
    }
    void sync();
  }

  const ready = load();
  window.addEventListener('online', () => { nextRetry = 0; void sync(); });
  return {
    ready,
    get current() { return save; },
    write(data, send = true) {
      if (!validSave(data) || conflict) return;
      if (JSON.stringify(save) !== JSON.stringify(data)) {
        save = data;
        dirty = true;
        persist();
        if (local) status('Đã lưu trên máy · Chờ đồng bộ');
      }
      if (send) void sync();
    }
  };
}
