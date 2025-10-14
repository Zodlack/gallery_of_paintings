import { useEffect, useState } from 'react';
import DarkIcon from '../../assets/img/dark.svg?react';
import LightIcon from '../../assets/img/light.svg?react';
import style from './ThemeToggle.module.scss';

export default function ThemeToggle() {
  const [theme, setTheme] = useState<'light' | 'dark'>(
    (localStorage.getItem('theme') as 'light' | 'dark') || 'light',
  );

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('theme', theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme(theme === 'light' ? 'dark' : 'light');
  };

  return (
    <button type="button" className={style.toggle} onClick={toggleTheme}>
      {theme === 'light' ? (
        <DarkIcon className={style.toggle__darkIcon} />
      ) : (
        <LightIcon className={style.toggle__lightIcon} />
      )}
    </button>
  );
}
