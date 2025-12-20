import { useMemo, useState } from "react";
import { FaBars, FaTimes } from "react-icons/fa";
import { Link, useLocation } from "react-router";
import { routes } from "../../Routes/routes";

export default function Header() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();

  const navItems = useMemo(
    () => [
      { label: "Home", to: routes.home },
      { label: "Login", to: routes.login },
      { label: "Register", to: routes.register },
      { label: "Support", to: routes.forgotPassword },
    ],
    []
  );

  const isActive = (path: string) =>
    location.pathname === path || (path === routes.home && location.pathname === "/");

  const closeMobileMenu = () => setIsMobileMenuOpen(false);

  return (
    <header className="sticky top-0 z-30 w-full bg-slate-950/80 backdrop-blur-lg ring-1 ring-white/10">
      <div className="relative z-10 mx-auto flex max-w-6xl items-center justify-between px-6 py-4 md:px-10">
        {/* Logo */}
        <Link
          to={routes.home}
          className="flex items-center text-2xl font-bold tracking-tight text-white transition hover:text-emerald-200"
          onClick={closeMobileMenu}
        >
          <span className="mr-2 rounded-md bg-white px-2 py-1 text-slate-900 shadow-sm">{`<>`}</span>
          SoftQA
          <span className="ml-2 rounded-full bg-emerald-500/15 px-2 text-xs font-semibold text-emerald-200 ring-1 ring-emerald-400/30">
            Beta
          </span>
        </Link>

        {/* Navigation Links (Desktop) */}
        <nav className="hidden items-center gap-8 text-sm font-medium md:flex">
          {navItems.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              onClick={closeMobileMenu}
              className={`group relative overflow-hidden px-1 transition-colors hover:text-emerald-200 ${
                isActive(item.to) ? "text-emerald-200" : "text-slate-100"
              }`}
            >
              {item.label}
              <span
                className={`absolute inset-x-0 -bottom-1 h-0.5 origin-left scale-x-0 bg-gradient-to-r from-emerald-400 to-cyan-300 transition-transform duration-200 group-hover:scale-x-100 ${
                  isActive(item.to) ? "scale-x-100" : ""
                }`}
              />
            </Link>
          ))}
        </nav>

        {/* Login / Register Buttons */}
        <div className="hidden items-center gap-3 md:flex">
          <Link
            to={routes.login}
            onClick={closeMobileMenu}
            className="rounded-full px-4 py-2 text-sm font-semibold text-slate-100 transition hover:text-white hover:ring-2 hover:ring-white/30"
          >
            Sign in
          </Link>
          <Link
            to={routes.register}
            onClick={closeMobileMenu}
            className="rounded-full bg-gradient-to-r from-emerald-400 to-cyan-400 px-4 py-2 text-sm font-semibold text-slate-900 shadow-lg shadow-emerald-500/20 transition hover:scale-105 hover:shadow-xl hover:shadow-emerald-500/30"
          >
            Get started
          </Link>
        </div>

        {/* Mobile Hamburger */}
        <div className="flex items-center md:hidden">
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="text-2xl text-white focus:outline-none"
            aria-label="Toggle navigation"
          >
            {isMobileMenuOpen ? <FaTimes /> : <FaBars />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="absolute left-0 top-full z-50 w-full bg-slate-950/95 backdrop-blur-md shadow-2xl md:hidden">
          <div className="flex flex-col items-center gap-3 px-6 py-6">
            {navItems.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                onClick={closeMobileMenu}
                className={`w-full rounded-lg px-4 py-2 text-center text-base font-semibold transition ${
                  isActive(item.to)
                    ? "bg-emerald-500/20 text-emerald-100 ring-1 ring-emerald-400/40"
                    : "bg-white/5 text-white hover:bg-white/10"
                }`}
              >
                {item.label}
              </Link>
            ))}
            <div className="mt-3 flex w-full flex-col gap-2">
              <Link
                to={routes.login}
                onClick={closeMobileMenu}
                className="w-full rounded-lg border border-white/30 px-4 py-2 text-center font-semibold text-white transition hover:bg-white/10"
              >
                Sign in
              </Link>
              <Link
                to={routes.register}
                onClick={closeMobileMenu}
                className="w-full rounded-lg bg-gradient-to-r from-emerald-400 to-cyan-400 px-4 py-2 text-center font-semibold text-slate-900 shadow-lg shadow-emerald-500/30 transition hover:scale-[1.02]"
              >
                Get started
              </Link>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
