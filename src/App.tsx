import Gallery from './components/Gallery/Gallery';
import ThemeToggle from './components/ThemeToggle/ThemeToggle';
import Logo from './assets/img/logo.svg?react';
import './App.scss';

function App() {
  return (
    <>
      <header>
        <nav>
          <Logo className="logo" />
          <ThemeToggle />
        </nav>
      </header>

      <main>
        <Gallery />
      </main>
    </>
  );
}

export default App;
