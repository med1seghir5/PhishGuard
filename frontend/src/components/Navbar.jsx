import { NavLink } from "react-router-dom";
import logo from '../assets/screen.png';

function Navbar() {
  return (
    <div className="sticky top-0 z-40 border-b border-white/10 bg-[#020617]/95 backdrop-blur-sm">
      <div className="mx-auto flex max-w-7xl flex-col gap-4 px-6 py-4 text-sm text-[#cbd5e1] sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-4">
          <img src={logo} alt="Logo" className="h-12 w-auto" />
          <div>
            <p className="text-lg font-semibold text-white">PhishGuard</p>
            <p className="text-xs uppercase tracking-[0.28em] text-[#60efff]/80">Email Threat API</p>
          </div>
        </div>

        <nav className="flex flex-wrap items-center gap-4 font-semibold uppercase tracking-[0.18em]">
          <NavLink
            to="/"
            className={({ isActive }) =>
              `transition ${isActive ? 'text-white' : 'text-[#94a3b8] hover:text-white'}`
            }
          >
            Home
          </NavLink>
          <NavLink
            to="/analysePage"
            className={({ isActive }) =>
              `transition ${isActive ? 'text-white' : 'text-[#94a3b8] hover:text-white'}`
            }
          >
            Analyse
          </NavLink>
          <NavLink
            to="/APIdoc"
            className={({ isActive }) =>
              `transition ${isActive ? 'text-white' : 'text-[#94a3b8] hover:text-white'}`
            }
          >
            API Docs
          </NavLink>
        </nav>
      </div>
    </div>
  );
}

export default Navbar;
