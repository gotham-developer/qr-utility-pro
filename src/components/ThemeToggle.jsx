import { useEffect, useState } from 'react';

function getInitialTheme() {
  const saved = localStorage.getItem('theme');
  if (saved) return saved;

  return window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
}

function ThemeToggle() {
  const [theme, setTheme] = useState(getInitialTheme);

  useEffect(() => {
    document.documentElement.setAttribute('data-bs-theme', theme);
    localStorage.setItem('theme', theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  };

  return (
    <button
      className='btn btn-outline-secondary rounded-circle d-flex align-items-center justify-content-center'
      style={{
        width: '36px',
        height: '36px',
        transition: 'transform 0.35s ease',
      }}
      onClick={toggleTheme}
      aria-label='Toggle theme'>
      <i
        className={`bi ${theme === 'dark' ? 'bi-sun-fill' : 'bi-moon-fill'}`}
        style={{
          fontSize: '1rem',
          transition: 'transform 0.35s ease',
          transform: theme === 'dark' ? 'rotate(180deg)' : 'rotate(0deg)',
        }}
      />
    </button>
  );
}

export default ThemeToggle;
