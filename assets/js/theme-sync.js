const COOKIE_DOMAIN = '.bananabrother77.dev';

export function getCookie(name) {
  const match = document.cookie.match(new RegExp(`(?:^|;\\s*)${name}=([^;]*)`));
  return match ? match[1] : null;
}

export function setCookie(name, value) {
  document.cookie = `${name}=${value}; domain=${COOKIE_DOMAIN}; path=/; max-age=31536000; SameSite=Lax`;
}

function deleteCookie(name) {
  document.cookie = `${name}=; domain=${COOKIE_DOMAIN}; path=/; max-age=0; SameSite=Lax`;
}

export function shouldSyncTheme() {
  const cookie = getCookie('syncTheme');
  if (cookie !== null) return cookie === 'true';
  return localStorage.getItem('syncTheme') !== 'false';
}

const syncThemeSwitch = document.getElementById('syncThemeSwitch');
const syncEnabled = shouldSyncTheme();

function setSwitchState(btn, on) {
  if (!btn) return;
  btn.classList.toggle('is-on', on);
  btn.setAttribute('aria-checked', String(on));
}

if (syncThemeSwitch) {
  setSwitchState(syncThemeSwitch, syncEnabled);

  syncThemeSwitch.addEventListener('click', () => {
    const enabled = !syncThemeSwitch.classList.contains('is-on');

    localStorage.setItem('syncTheme', enabled);
    setCookie('syncTheme', enabled);

    if (enabled) {
      setCookie('theme', localStorage.getItem('theme') || 'purple');
    } else {
      deleteCookie('theme');
    }

    setSwitchState(syncThemeSwitch, enabled);
  });
}

// Tooltip toggle

document.addEventListener('click', (e) => {
  const icon = e.target.closest('.hint-icon');

  document.querySelectorAll('.hint-icon.show').forEach((el) => {
    if (el !== icon) el.classList.remove('show');
  });

  if (icon) {
    icon.classList.toggle('show');
  }
});
