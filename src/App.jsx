import React, { useContext } from 'react';
import "./App.css";
import { BrowserRouter, Routes, Route } from 'react-router-dom';
// --- FIX: Corrected import paths ---
import Home from './pages/Home.jsx';
import NoPage from './pages/NoPage.jsx';
import { ThemeContext } from './context/ThemeContext.jsx';

const App = () => {
  const { theme } = useContext(ThemeContext);

  return (
    <div className={theme}>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="*" element={<NoPage />} />
        </Routes>
      </BrowserRouter>
    </div>
  );
};

export default App;