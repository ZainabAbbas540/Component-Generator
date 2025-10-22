import React, { createContext, useState, useEffect, useMemo, useCallback } from 'react';

// --- UI Engine Configuration ---
export const THEMES = ['light', 'dark'];
export const ACCENTS = ['purple', 'blue', 'green', 'orange'];
export const FONT_FAMILIES = ['sans', 'serif', 'mono'];
export const LAYOUT_DENSITIES = ['compact', 'comfortable', 'spacious'];
export const CONTRAST_LEVELS = ['normal', 'high'];

const ENGINE_STORAGE_KEY = 'genui-engine-settings-v2';

// --- Helper Functions ---
const getAccentHSL = (a) => ({p:'262 84% 59%',b:'217 91% 60%',g:'142 71% 45%',o:'35 92% 55%'}[a[0]]||'262 84% 59%');
const getLayoutFactor = (d) => ({c:0.85,m:1,s:1.15}[d[0]]||1);
const getFontFamilyVar = (f) => ({s:'var(--font-sans)',e:'var(--font-serif)',m:'var(--font-mono)'}[f[1]]||'var(--font-sans)');

// --- Initial State Logic ---
const getInitialSettings = () => {
  const defaults = {
    theme: 'dark', accent: 'purple', layoutDensity: 'comfortable', fontFamily: 'sans',
    contrast: 'normal', dyslexiaFont: false, syncWithSystem: true,
  };

  if (typeof window === 'undefined') return defaults;

  try {
    const saved = JSON.parse(localStorage.getItem(ENGINE_STORAGE_KEY));
    if (saved) {
      saved.syncWithSystem = saved.syncWithSystem ?? false;
      return { ...defaults, ...saved };
    }
  } catch (e) { /* Fallback on error */ }

  // Check system preferences
  defaults.theme = window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  defaults.contrast = window.matchMedia('(prefers-contrast: more)').matches ? 'high' : 'normal';
  
  return defaults;
};


// --- Context & Provider ---
export const ThemeContext = createContext({ settings: getInitialSettings() });

export const ThemeProvider = ({ children }) => {
  const [settings, setSettings] = useState(getInitialSettings);

  const applySettings = useCallback((currentSettings) => {
    const root = document.documentElement;
    
    root.classList.remove(...THEMES);
    root.classList.add(currentSettings.theme);
    
    root.setAttribute('data-contrast', currentSettings.contrast);
    root.setAttribute('data-font', currentSettings.dyslexiaFont ? 'dyslexic' : currentSettings.fontFamily);

    root.style.setProperty('--accent-hsl', getAccentHSL(currentSettings.accent));
    root.style.setProperty('--layout-factor', getLayoutFactor(currentSettings.layoutDensity));
  }, []);

  useEffect(() => {
    applySettings(settings);

    if (!settings.syncWithSystem) {
      localStorage.setItem(ENGINE_STORAGE_KEY, JSON.stringify(settings));
    } else {
      localStorage.removeItem(ENGINE_STORAGE_KEY);
    }

    const themeQuery = window.matchMedia('(prefers-color-scheme: dark)');
    const contrastQuery = window.matchMedia('(prefers-contrast: more)');

    const handleSystemChange = () => {
      if (settings.syncWithSystem) {
        setSettings(prev => ({
          ...prev,
          theme: themeQuery.matches ? 'dark' : 'light',
          contrast: contrastQuery.matches ? 'high' : 'normal',
        }));
      }
    };

    themeQuery.addEventListener('change', handleSystemChange);
    contrastQuery.addEventListener('change', handleSystemChange);
    return () => {
      themeQuery.removeEventListener('change', handleSystemChange);
      contrastQuery.removeEventListener('change', handleSystemChange);
    };
  }, [settings, applySettings]);

  const updateSettings = (newSettings) => {
    setSettings(prev => ({ ...prev, ...newSettings, syncWithSystem: false }));
  };
  
  const toggleSystemSync = () => {
      const isNowSyncing = !settings.syncWithSystem;
      if (isNowSyncing) {
        localStorage.removeItem(ENGINE_STORAGE_KEY);
        setSettings(getInitialSettings());
      } else {
        setSettings(prev => ({...prev, syncWithSystem: false}));
      }
  };

  const resetSettings = () => {
    localStorage.removeItem(ENGINE_STORAGE_KEY);
    setSettings(getInitialSettings());
  };

  const contextValue = useMemo(() => ({
    settings, updateSettings, toggleSystemSync, resetSettings,
  }), [settings]);

  return <ThemeContext.Provider value={contextValue}>{children}</ThemeContext.Provider>;
};