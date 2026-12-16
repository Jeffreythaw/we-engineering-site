import React, { useEffect, useRef, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import {
  AlertCircle,
  Building2,
  ChevronDown,
  Menu,
  Moon,
  Phone,
  Sun,
  Thermometer,
  Wrench,
  X,
} from "lucide-react";
import BrandLogo from "./BrandLogo";
import { COMPANY } from "../data/company";

const NavBar = ({ isDark, setIsDark }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const dropdownRef = useRef(null);
  const location = useLocation();

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setDropdownOpen(false);
      }
    };

    const handleEscape = (event) => {
      if (event.key === "Escape") {
        setMobileMenuOpen(false);
        setDropdownOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    window.addEventListener("keydown", handleEscape);

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      window.removeEventListener("keydown", handleEscape);
    };
  }, []);

  const isActive = (path) => location.pathname === path;

  const navLinkClass = (path) =>
    `inline-flex min-h-touch items-center text-sm font-medium transition-colors ${
      isActive(path)
        ? "text-accent dark:text-white"
        : "text-muted hover:text-primary dark:hover:text-white"
    }`;

  const menuItemClass =
    "flex min-h-touch items-start gap-3 rounded-card px-4 py-3 transition hover:bg-bg-alt";

  return (
    <nav className="sticky top-0 z-50 border-b border-border bg-surface/95 text-ink backdrop-blur">
      <div className="we-container flex items-center justify-between py-3">
        <Link
          to="/"
          className="group flex items-center gap-3"
          onClick={() => {
            setMobileMenuOpen(false);
            setDropdownOpen(false);
          }}
        >
          <BrandLogo size="sm" />
        </Link>

        <div className="hidden items-center gap-6 md:flex">
          <Link to="/" className={navLinkClass("/")}>
            Home
          </Link>
          <Link to="/services" className={navLinkClass("/services")}>
            Services
          </Link>
          <Link to="/projects" className={navLinkClass("/projects")}>
            Projects
          </Link>
          <Link to="/leadership" className={navLinkClass("/leadership")}>
            Leadership
          </Link>
          <Link to="/contact" className={navLinkClass("/contact")}>
            Contact
          </Link>

          <div className="relative" ref={dropdownRef}>
            <button
              type="button"
              onClick={() => setDropdownOpen((open) => !open)}
              className="inline-flex min-h-touch items-center gap-1.5 text-sm font-medium text-muted transition-colors hover:text-primary"
            >
              Guides <ChevronDown size={16} />
            </button>
            <div
              className={`absolute left-0 top-full mt-2 w-80 origin-top-left rounded-card border border-border bg-surface p-2 text-ink shadow-card transition duration-150 ${
                dropdownOpen ? "scale-100 opacity-100" : "pointer-events-none scale-95 opacity-0"
              }`}
            >
              <Link
                to="/services/basic-knowledge"
                className={menuItemClass}
                onClick={() => setDropdownOpen(false)}
              >
                <Building2 size={18} className="mt-0.5 shrink-0 text-accent" />
                <span>
                  <span className="block font-semibold">Air Conditioning Basics</span>
                  <span className="block text-sm text-muted">
                    Core HVAC types and fundamentals
                  </span>
                </span>
              </Link>
              <Link
                to="/services/heatload-calculation"
                className={menuItemClass}
                onClick={() => setDropdownOpen(false)}
              >
                <Thermometer size={18} className="mt-0.5 shrink-0 text-accent" />
                <span>
                  <span className="block font-semibold">Heat Load Calculation</span>
                  <span className="block text-sm text-muted">
                    Sizing workflow and early estimates
                  </span>
                </span>
              </Link>
              <Link
                to="/services/common-issues"
                className={menuItemClass}
                onClick={() => setDropdownOpen(false)}
              >
                <AlertCircle size={18} className="mt-0.5 shrink-0 text-accent" />
                <span>
                  <span className="block font-semibold">Common Issues</span>
                  <span className="block text-sm text-muted">
                    Practical troubleshooting notes
                  </span>
                </span>
              </Link>
              <Link
                to="/services/maintenance-tips"
                className={menuItemClass}
                onClick={() => setDropdownOpen(false)}
              >
                <Wrench size={18} className="mt-0.5 shrink-0 text-accent" />
                <span>
                  <span className="block font-semibold">Preventive Maintenance</span>
                  <span className="block text-sm text-muted">
                    Care routines and checklists
                  </span>
                </span>
              </Link>
              <Link
                to="/activities"
                className={menuItemClass}
                onClick={() => setDropdownOpen(false)}
              >
                <Building2 size={18} className="mt-0.5 shrink-0 text-accent" />
                <span>
                  <span className="block font-semibold">Activities</span>
                  <span className="block text-sm text-muted">
                    Site and team activity notes
                  </span>
                </span>
              </Link>
            </div>
          </div>

          <button
            type="button"
            onClick={() => setIsDark(!isDark)}
            className="inline-flex min-h-touch items-center gap-2 rounded-button border border-border px-3 py-2 text-sm font-medium text-muted transition hover:border-accent hover:text-primary"
            aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
          >
            {isDark ? <Sun size={16} /> : <Moon size={16} />}
          </button>

          <a
            href={`tel:${COMPANY.phoneTel}`}
            className="we-btn we-btn-primary"
          >
            <Phone size={16} />
            {COMPANY.phoneDisplay}
          </a>
        </div>

        <div className="flex items-center gap-2 md:hidden">
          <a
            href={`tel:${COMPANY.phoneTel}`}
            className="we-btn we-btn-primary px-3"
            aria-label={`Call ${COMPANY.phoneDisplay}`}
          >
            <Phone size={16} />
            Call
          </a>
          <button
            type="button"
            onClick={() => setMobileMenuOpen((open) => !open)}
            className="inline-flex min-h-touch min-w-[44px] items-center justify-center rounded-button border border-border text-ink"
            aria-label="Toggle navigation menu"
          >
            {mobileMenuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {mobileMenuOpen && (
        <div className="border-t border-border bg-surface px-4 py-4 md:hidden">
          <div className="space-y-1">
            {[
              ["/", "Home"],
              ["/services", "Services"],
              ["/projects", "Projects"],
              ["/leadership", "Leadership"],
              ["/contact", "Contact"],
              ["/activities", "Activities"],
            ].map(([path, label]) => (
              <Link
                key={path}
                to={path}
                className="block min-h-touch rounded-card px-3 py-2 text-ink transition hover:bg-bg-alt"
                onClick={() => setMobileMenuOpen(false)}
              >
                {label}
              </Link>
            ))}

            <div className="mt-2 rounded-card border border-border bg-bg-alt p-2">
              <div className="px-3 py-2 text-xs font-semibold uppercase tracking-[0.2em] text-muted">
                Guides
              </div>
              <Link
                to="/services/basic-knowledge"
                className="block min-h-touch rounded-card px-3 py-2 transition hover:bg-bg-alt"
                onClick={() => setMobileMenuOpen(false)}
              >
                Air Conditioning Basics
              </Link>
              <Link
                to="/services/heatload-calculation"
                className="block min-h-touch rounded-card px-3 py-2 transition hover:bg-bg-alt"
                onClick={() => setMobileMenuOpen(false)}
              >
                Heat Load Calculation
              </Link>
              <Link
                to="/services/common-issues"
                className="block min-h-touch rounded-card px-3 py-2 transition hover:bg-bg-alt"
                onClick={() => setMobileMenuOpen(false)}
              >
                Common Issues
              </Link>
              <Link
                to="/services/maintenance-tips"
                className="block min-h-touch rounded-card px-3 py-2 transition hover:bg-bg-alt"
                onClick={() => setMobileMenuOpen(false)}
              >
                Preventive Maintenance
              </Link>
            </div>

            <button
              type="button"
              onClick={() => {
                setIsDark(!isDark);
                setMobileMenuOpen(false);
              }}
              className="mt-2 inline-flex min-h-touch w-full items-center justify-center gap-2 rounded-button border border-border px-4 py-2 text-sm font-medium text-muted"
            >
              {isDark ? <Sun size={16} /> : <Moon size={16} />}
              {isDark ? "Light mode" : "Dark mode"}
            </button>
          </div>
        </div>
      )}
    </nav>
  );
};

export default NavBar;
