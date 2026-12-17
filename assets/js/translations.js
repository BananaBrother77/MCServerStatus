import { isTypingTarget } from './settings.js';

const translations = {
  en: {
    sidebar_title: 'Servers',
    btn_add_server: 'Add Server',
    label_server_ip: 'Server IP:',
    btn_copy_ip: 'Copy IP',
    btn_edit: 'Edit',
    btn_share: 'Share',
    btn_set_node: 'Set Node',
    label_online_players: 'Online Players',
    btn_player_lookup: 'Player Lookup',
    mcsh_node_status: 'MCServerHost Node Status',
    status_checking: 'Checking...',
    label_latency: 'Latency',
    label_uptime: 'Uptime',
    label_cpu: 'CPU Usage',
    label_memory: 'Memory Usage',
    label_storage: 'Storage Usage',
    btn_all_nodes: 'All Nodes',
    btn_change: 'Change',
    edit_title: 'Edit Server',
    edit_desc: 'Choose what server status you want to see',
    add_title: 'Add Server',
    placeholder_name: 'Server Name...',
    placeholder_ip: 'Server IP...',
    label_bedrock: 'Bedrock Server',
    label_add_to_list: 'Add to server list',
    label_connect_now: 'Connect to server now',
    btn_apply: 'Apply',
    btn_cancel: 'Cancel',
    node_title: 'Change Node',
    node_desc: 'Choose which node status you want to see',
    node_placeholder: 'Choose node...',
    node_none: 'None',
    player_title: 'Player Info',
    player_desc: 'Information about the player',
    player_placeholder: 'Enter player name...',
    player_name_label: 'Player Name:',
    player_uuid_label: 'UUID:',
    btn_namemc: 'NameMC',
    btn_close: 'Close',
    label_online: 'Online',
    label_version: 'Version',
    label_message: 'Message',
    settings_title: 'Settings',
    settings_theme: 'Theme',
    settings_radius: 'Border Radius',
    settings_radius_desc: 'Adjust the roundness of panels, buttons and cards.',
    settings_radius_default: 'Default',
    settings_lang: 'Language',
    settings_sync_theme: 'Sync theme across sites',
    settings_sync_theme_hint:
      'When enabled, your theme preference is shared across all BananaBrother77 websites via a cookie.',
    theme_purple: 'Purple',
    theme_green: 'Green',
    theme_red: 'Red',
    theme_yellow: 'Yellow',
    theme_blue: 'Blue',
    theme_pink: 'Pink',
    footer_terms: 'Terms',
    footer_privacy: 'Privacy',
    e404_heading: '| Page Not Found',
    '404_subtitle':
      "Where are you trying to go? What are you looking for? I, of course, don't know that, but I know that you won't find it here.",
    '404_btn_home': 'Go Home',
    '404_btn_reload': "Reload (Won't help)",
    '404_protip': "Pro Tip: I don't know, what did you expect?",
    lang_name: 'English',
  },
  de: {
    sidebar_title: 'Server',
    btn_add_server: 'Server hinzuf\u00fcgen',
    label_server_ip: 'Server-IP:',
    btn_copy_ip: 'IP kopieren',
    btn_edit: 'Bearbeiten',
    btn_share: 'Teilen',
    btn_set_node: 'Knoten setzen',
    label_online_players: 'Online-Spieler',
    btn_player_lookup: 'Spielersuche',
    mcsh_node_status: 'MCServerHost Knotenstatus',
    status_checking: 'Pr\u00fcfe...',
    label_latency: 'Latenz',
    label_uptime: 'Betriebszeit',
    label_cpu: 'CPU-Auslastung',
    label_memory: 'Speicherauslastung',
    label_storage: 'Speicherplatz',
    btn_all_nodes: 'Alle Knoten',
    btn_change: '\u00c4ndern',
    edit_title: 'Server bearbeiten',
    edit_desc: 'W\u00e4hle, welchen Serverstatus du sehen m\u00f6chtest',
    add_title: 'Server hinzuf\u00fcgen',
    placeholder_name: 'Servername...',
    placeholder_ip: 'Server-IP...',
    label_bedrock: 'Bedrock Server',
    label_add_to_list: 'Zur Serverliste hinzuf\u00fcgen',
    label_connect_now: 'Jetzt verbinden',
    btn_apply: '\u00dcbernehmen',
    btn_cancel: 'Abbrechen',
    node_title: 'Knoten \u00e4ndern',
    node_desc: 'W\u00e4hle, welchen Knotenstatus du sehen m\u00f6chtest',
    node_placeholder: 'Knoten w\u00e4hlen...',
    node_none: 'Keiner',
    player_title: 'Spielerinfo',
    player_desc: 'Informationen \u00fcber den Spieler',
    player_placeholder: 'Spielernamen eingeben...',
    player_name_label: 'Spielername:',
    player_uuid_label: 'UUID:',
    btn_namemc: 'NameMC',
    btn_close: 'Schlie\u00dfen',
    label_online: 'Online',
    label_version: 'Version',
    label_message: 'Nachricht',
    settings_title: 'Einstellungen',
    settings_theme: 'Erscheinungsbild',
    settings_radius: 'Randradius',
    settings_radius_desc:
      'Passe die Rundung von Panels, Buttons und Karten an.',
    settings_radius_default: 'Standard',
    settings_lang: 'Sprache',
    settings_sync_theme: 'Theme seitenübergreifend synchronisieren',
    settings_sync_theme_hint:
      'Wenn aktiviert, wird deine Theme-Auswahl auf allen BananaBrother77-Webseiten per Cookie geteilt.',
    theme_purple: 'Lila',
    theme_green: 'Gr\u00fcn',
    theme_red: 'Rot',
    theme_yellow: 'Gelb',
    theme_blue: 'Blau',
    theme_pink: 'Rosa',
    footer_terms: 'AGB',
    footer_privacy: 'Datenschutz',
    e404_heading: '| Seite nicht gefunden',
    '404_subtitle':
      'Wo willst du hin? Was suchst du? Ich wei\u00df es nat\u00fcrlich nicht, aber ich wei\u00df, dass du es hier nicht finden wirst.',
    '404_btn_home': 'Zur Startseite',
    '404_btn_reload': 'Neu laden (Hilft nicht)',
    '404_protip': 'Pro-Tipp: Keine Ahnung. Was hast du erwartet?',
    lang_name: 'Deutsch',
  },
};

const savedLang = localStorage.getItem('language');
export let currentLang = savedLang || 'en';

document.documentElement.lang = currentLang;

export function getTranslation(key) {
  return translations[currentLang]?.[key] || translations.en?.[key] || '';
}

export function applyTranslations() {
  document.querySelectorAll('[data-i18n]').forEach((el) => {
    const key = el.getAttribute('data-i18n');
    const value = getTranslation(key);
    if (!value) return;

    const children = el.childNodes;
    let hasElementChild = false;
    for (const child of children) {
      if (child.nodeType === 1) {
        hasElementChild = true;
        break;
      }
    }

    if (hasElementChild) {
      for (const child of children) {
        if (child.nodeType === 3 && child.textContent.trim()) {
          child.textContent = value;
          break;
        }
      }
    } else {
      el.textContent = value;
    }
  });
  document.querySelectorAll('[data-i18n-placeholder]').forEach((el) => {
    const key = el.getAttribute('data-i18n-placeholder');
    const value = getTranslation(key);
    if (value) {
      el.placeholder = value;
    }
  });
  document.querySelectorAll('[data-i18n-title]').forEach((el) => {
    const key = el.getAttribute('data-i18n-title');
    const value = getTranslation(key);
    if (value) {
      el.title = value;
    }
  });
}

export function toggleLanguage() {
  currentLang = currentLang === 'en' ? 'de' : 'en';
  localStorage.setItem('language', currentLang);
  document.documentElement.lang = currentLang;
  applyTranslations();
  document.dispatchEvent(
    new CustomEvent('langchange', { detail: currentLang }),
  );
}

applyTranslations();

const langSwitchBtn = document.getElementById('langSwitchBtn');

if (langSwitchBtn) {
  langSwitchBtn.addEventListener('click', toggleLanguage);
}

document.addEventListener('keydown', (e) => {
  if (isTypingTarget(e.target)) return;
  if (e.key === 'l') toggleLanguage();
});
