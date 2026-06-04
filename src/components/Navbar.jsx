import React, { useContext, useRef, useEffect } from 'react';
import { ThemeContext } from '../context/ThemeContext';

const Navbar = ({ onSearch }) => {
const { theme, toggleTheme } = useContext(ThemeContext);
const searchRef = useRef(null);

  // Auto-focus ke input search saat web pertama kali dibuka
useEffect(() => {
    searchRef.current.focus();
}, []);

    return (
    <nav className={`navbar ${theme}`}>
        <h2>Letris Social</h2>
        <input 
        type="text" 
        placeholder="Cari user..." 
        ref={searchRef}
        onChange={(e) => onSearch(e.target.value)}
        className="search-input"
        />
        <button onClick={toggleTheme} className="theme-btn">
        {theme === 'light' ? 'Dark Mode' : 'Light Mode'}
        </button>
    </nav>
);
};

export default Navbar;