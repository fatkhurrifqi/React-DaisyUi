const Navbar = () => {
  return (
    <>
      <div className="navbar bg-warning fixed py-5 z-50 shadow-sm">
        <div className="navbar-start">
          {/* Dropdown Menu < 1024 */}
          <div className="dropdown">
            <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                {' '}
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h8m-8 6h16" />{' '}
              </svg>
            </div>
            <ul tabIndex="-1" className="menu menu-sm dropdown-content bg-warning rounded-box z-1 mt-3 w-52 p-2 shadow">
              <li>
                <a href="#homepage" className="text-lg">
                  Beranda
                </a>
              </li>
              <li>
                <a href="#services" className="text-lg">
                  Services
                </a>
              </li>
              <li>
                <a href="#projects" className="text-lg">
                  Projects
                </a>
              </li>
              <li>
                <a href="#contact" className="text-lg">
                  Contact US
                </a>
              </li>
            </ul>
          </div>
          {/* Dropdown Menu < 1024 */}
          <a className="btn btn-ghost text-4xl font-bold">Ngoding.</a>
        </div>
        <div className="navbar-end hidden lg:flex">
          <ul className="menu menu-horizontal px-1 gap-4">
            <li>
              <a className="text-lg" href="#homepage">
                Beranda
              </a>
            </li>
            <li>
              <a className="text-lg" href="#services">
                Services
              </a>
            </li>
            <li>
              <a className="text-lg" href="#projects">
                Projects
              </a>
            </li>
            <li>
              <a className="text-lg" href="#contact">
                Contact US
              </a>
            </li>
          </ul>
        </div>
      </div>
    </>
  );
};

export default Navbar;
