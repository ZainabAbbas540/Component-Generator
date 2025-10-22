import React, { useContext } from 'react';
import { ThemeContext, THEMES, ACCENTS, FONT_FAMILIES, LAYOUT_DENSITIES } from '../context/ThemeContext.jsx';

// A small, reusable button component for the panel
const SettingButton = ({ onClick, isActive, children }) => (
  <button
    onClick={onClick}
    className={`px-3 py-1 text-sm capitalize rounded-full border transition-colors duration-200 ${
      isActive
        ? 'bg-accent text-white border-accent'
        : 'bg-transparent border-[var(--border-color)] hover:border-accent hover:text-accent'
    }`}
  >
    {children}
  </button>
);

export const UIEnginePanel = () => {
  const { settings, updateSettings, toggleSystemSync, resetSettings } = useContext(ThemeContext);

  // A simple toggle style for the checkboxes
  const toggleSwitchClasses = "relative inline-flex items-center h-6 rounded-full w-11 transition-colors duration-300 bg-gray-200 dark:bg-gray-700";
  const toggleKnobClasses = "inline-block w-4 h-4 transform bg-white rounded-full transition-transform duration-300";

  return (
    <div className="p-6 bg-[var(--secondary-bg)] rounded-ui border border-[var(--border-color)] space-y-5 shadow-2xl">
      <h3 className="text-lg font-bold sp-text">UI Customization Engine</h3>
      
      <div className="space-y-2">
        <label className="font-semibold text-sm opacity-80">Theme</label>
        <div className="flex flex-wrap gap-2">
          {THEMES.map(t => <SettingButton key={t} onClick={() => updateSettings({ theme: t })} isActive={settings.theme === t}>{t}</SettingButton>)}
        </div>
      </div>
      
      <div className="space-y-2">
        <label className="font-semibold text-sm opacity-80">Accent Color</label>
        <div className="flex flex-wrap gap-2">
          {ACCENTS.map(a => <SettingButton key={a} onClick={() => updateSettings({ accent: a })} isActive={settings.accent === a}>{a}</SettingButton>)}
        </div>
      </div>

      <div className="space-y-2">
        <label className="font-semibold text-sm opacity-80">Font Family</label>
        <div className="flex flex-wrap gap-2">
          {FONT_FAMILIES.map(f => <SettingButton key={f} onClick={() => updateSettings({ fontFamily: f })} isActive={settings.fontFamily === f}>{f}</SettingButton>)}
        </div>
      </div>
      
      <div className="space-y-2">
        <label className="font-semibold text-sm opacity-80">Layout Density</label>
        <div className="flex flex-wrap gap-2">
          {LAYOUT_DENSITIES.map(d => <SettingButton key={d} onClick={() => updateSettings({ layoutDensity: d })} isActive={settings.layoutDensity === d}>{d}</SettingButton>)}
        </div>
      </div>

      <hr className="border-[var(--border-color)] !my-4" />

      <div className="space-y-3">
        <h4 className="font-semibold text-sm opacity-80">Accessibility</h4>
        <label className="flex items-center justify-between cursor-pointer">
          <span className="text-sm">High Contrast</span>
          <div onClick={() => updateSettings({ contrast: settings.contrast === 'high' ? 'normal' : 'high' })} className={toggleSwitchClasses}>
            <span className={`${settings.contrast === 'high' ? 'translate-x-6' : 'translate-x-1'} ${toggleKnobClasses}`}></span>
          </div>
        </label>
        <label className="flex items-center justify-between cursor-pointer">
          <span className="text-sm">Dyslexia Friendly Font</span>
          <div onClick={() => updateSettings({ dyslexiaFont: !settings.dyslexiaFont })} className={toggleSwitchClasses}>
            <span className={`${settings.dyslexiaFont ? 'translate-x-6' : 'translate-x-1'} ${toggleKnobClasses}`}></span>
          </div>
        </label>
      </div>

      <hr className="border-[var(--border-color)] !my-4" />

      <div className="space-y-3">
        <label className="flex items-center justify-between cursor-pointer">
          <span className="text-sm">Sync with System</span>
          <div onClick={toggleSystemSync} className={toggleSwitchClasses}>
            <span className={`${settings.syncWithSystem ? 'translate-x-6' : 'translate-x-1'} ${toggleKnobClasses}`}></span>
          </div>
        </label>
        <button onClick={resetSettings} className="w-full text-sm text-center py-2 border border-[var(--border-color)] rounded-ui hover:bg-[var(--tertiary-bg)] transition-colors">
          Reset All Settings
        </button>
      </div>
    </div>
  );
};