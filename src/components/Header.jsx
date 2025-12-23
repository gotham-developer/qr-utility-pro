import ThemeToggle from './ThemeToggle';

function Header() {
  return (
    <nav className='navbar bg-body shadow-sm'>
      <div className='container d-flex align-items-center justify-content-between'>
        <span className='navbar-brand fw-semibold text-primary'>QR Utility Pro</span>
        <ThemeToggle />
      </div>
    </nav>
  );
}

export default Header;
