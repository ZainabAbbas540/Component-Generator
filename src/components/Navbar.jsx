import React, { useContext } from 'react';
import { FaUser, FaMoon } from 'react-icons/fa';
import { HiSun } from 'react-icons/hi';
import { RiSettings3Fill } from 'react-icons/ri';
import { ThemeContext } from '../context/ThemeContext.jsx';

// Accept onSettingsClick as a prop
const Navbar = ({ onSettingsClick }) => {
  const { settings, updateSettings } = useContext(ThemeContext);

  const toggleTheme = () => {
    updateSettings({ theme: settings.theme === 'dark' ? 'light' : 'dark' });
  };

  return (
    <div className="nav flex items-center justify-between px-4 sm:px-8 lg:px-16 h-[90px] border-b border-[var(--border-color)] bg-[var(--secondary-bg)] transition-colors duration-300">
      <div className="logo">
       <h3 className='text-[25px] font-[700] sp-text'>CodeCrafter AI</h3>
      </div>
      <div className="icons flex items-center gap-[var(--space-2)]">
        <div className="icon" onClick={toggleTheme} title="Toggle Theme">
          {settings.theme === 'dark' ? <HiSun /> : <FaMoon />}
        </div>
        <div className="icon"><FaUser /></div>
        {/* Add the onClick handler to the settings icon */}
        <div className="icon" onClick={onSettingsClick} title="Open Settings">
            <RiSettings3Fill />
        </div>
      </div>
    </div>
  );
};

export default Navbar;