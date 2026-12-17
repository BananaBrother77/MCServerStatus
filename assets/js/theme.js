import { getCookie, setCookie, shouldSyncTheme } from './theme-sync.js';

export function applyTheme(theme) {
  document.body.classList.remove(
    'theme-green',
    'theme-red',
    'theme-yellow',
    'theme-blue',
    'theme-pink',
  );

  if (theme !== 'purple') document.body.classList.add(`theme-${theme}`);
  localStorage.setItem('theme', theme);

  if (shouldSyncTheme()) setCookie('theme', theme);

  document.querySelectorAll('.theme-btn').forEach((btn) => {
    btn.classList.toggle('active', btn.dataset.theme === theme);
  });
}

const syncEnabled = shouldSyncTheme();
const cookieTheme = syncEnabled ? getCookie('theme') : null;
const localTheme = localStorage.getItem('theme');
const savedTheme = cookieTheme || localTheme || 'purple';

if (syncEnabled && cookieTheme && cookieTheme !== localTheme) {
  localStorage.setItem('theme', cookieTheme);
}

applyTheme(savedTheme);

const themeBtns = document.querySelectorAll('.theme-btn');

themeBtns.forEach((btn) => {
  btn.addEventListener('click', () => applyTheme(btn.dataset.theme));
});
