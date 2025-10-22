// Example Settings.jsx component
import React, { useContext } from 'react';
import { ThemeContext, ACCENTS, THEMES, FONT_SIZES, BORDER_RADII, MOTION_PREFERENCES } from '../context/ThemeContext.jsx';

const UIEnginePanel = () => {
  const { settings, updateSettings, toggleSystemSync, resetSettings } = useContext(ThemeContext);

  return (
    <div className="p-6 bg-[var(--secondary-bg)] rounded-lg border border-[var(--border-color)] space-y-6">
      <h3 className="text-xl font-bold">UI Customization Engine</h3>
      
      {/* Theme */}
      <div>
        <label className="font-semibold">Theme</label>
        <div className="flex gap-2 mt-2">
          {THEMES.map(t => (
            <button key={t} onClick={() => updateSettings({ theme: t })}>{t}</button>
          ))}
        </div>
      </div>
      
      {/* Accent */}
      <div>
        <label className="font-semibold">Accent Color</label>
        <div className="flex gap-2 mt-2">
          {ACCENTS.map(a => (
            <button key={a} onClick={() => updateSettings({ accent: a })}>{a}</button>
          ))}
        </div>
      </div>

      {/* Font Size */}
      <div>
        <label className="font-semibold">Font Size</label>
        <div className="flex gap-2 mt-2">
          {FONT_SIZES.map(s => (
            <button key={s} onClick={() => updateSettings({ fontSize: s })}>{s}</button>
          ))}
        </div>
      </div>

      {/* Border Radius */}
      <div>
        <label className="font-semibold">Border Radius</label>
        <div className="flex gap-2 mt-2">
          {BORDER_RADII.map(r => (
            <button key={r} onClick={() => updateSettings({ borderRadius: r })}>{r}</button>
          ))}
        </div>
      </div>

      {/* Motion */}
       <div>
        <label className="font-semibold">Animation</label>
        <div className="flex gap-2 mt-2">
          {MOTION_PREFERENCES.map(m => (
            <button key={m} onClick={() => updateSettings({ motion: m })}>{m}</button>
          ))}
        </div>
      </div>

      <hr className="border-[var(--border-color)]" />

      {/* Sync and Reset */}
      <div className="space-y-4">
        <label className="flex items-center gap-2">
          <input type="checkbox" checked={settings.syncWithSystem} onChange={toggleSystemSync} />
          Sync with System
        </label>
        <button onClick={resetSettings}>Reset All Settings</button>
      </div>
    </div>
  );
};