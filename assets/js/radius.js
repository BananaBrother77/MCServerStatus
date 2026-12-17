import { getTranslation } from './translations.js';

const STORAGE_KEY = 'banana-radius';

const radiusEls = {
  slider: document.getElementById('radiusSlider'),
  value: document.getElementById('radiusValue'),
};

function getSavedRadius() {
  const saved = Number(localStorage.getItem(STORAGE_KEY) || 0);
  return Number.isFinite(saved) && saved >= 0 ? Math.min(saved, 32) : 0;
}

function updateValueLabel(value) {
  if (!radiusEls.value) return;
  radiusEls.value.textContent =
    value === 0 ? getTranslation('settings_radius_default') : `${value}px`;
}

// Set the border radius based on the slider value.

export function setRadius() {
  const value = radiusEls.slider ? Number(radiusEls.slider.value) : getSavedRadius();

  updateValueLabel(value);

  if (value === 0) {
    document.body.style.removeProperty('--radius');
  } else {
    document.body.style.setProperty('--radius', `${value}px`);
  }

  localStorage.setItem(STORAGE_KEY, String(value));
}

if (radiusEls.slider) {
  radiusEls.slider.value = String(getSavedRadius());
  radiusEls.slider.addEventListener('input', setRadius);
}

document.addEventListener('langchange', () => {
  updateValueLabel(
    radiusEls.slider ? Number(radiusEls.slider.value) : getSavedRadius(),
  );
});

setRadius();
