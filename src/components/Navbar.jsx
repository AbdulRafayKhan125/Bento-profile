import { useState, useRef, useEffect } from "react";
import { ChevronDown, Menu, X } from "lucide-react";

// ---- Brand tokens (from your portfolio design system) ----
const ACCENT = "#FD1843";
const BG = "#FFF9FA";
const DARK = "#141414";

const NAV_ITEMS = [
  {
    label: "Work",
    dropdown: [
      { label: "Projects", href: "/projects" },
      { label: "Fiverr Gigs", href: "/work#fiverr" },
    ],
  },
  {
    label: "Skills",
    dropdown: [
      { label: "Frontend", href: "/skills#frontend" },
      { label: "Backend", href: "/skills#backend" },
      { label: "Database", href: "/skills#database" },
    ],
  },
  { label: "About", href: "/about" },
  { label: "Blog", href: "/blog" },
];

function Dropdown({ label, items }) {
  const [open, setOpen] = useState(false);
  const ref = useRef(null);

  // close on outside click (needed for mobile / click-based toggle)
  useEffect(() => {
    function handleClick(e) {
      if (ref.current && !ref.current.contains(e.target)) setOpen(false);
    }
    document.addEventListener("mousedown", handleClick);
    return () => document.removeEventListener("mousedown", handleClick);
  }, []);

  return (
    <div
      ref={ref}
      className="relative"
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={() => setOpen(false)}
    >
      <button
        onClick={() => setOpen((o) => !o)}
        className="flex items-center gap-1 text-sm font-semibold text-neutral-900 hover:opacity-70 transition"
        aria-expanded={open}
      >
        {label}
        <ChevronDown
          size={16}
          className={`transition-transform duration-200 ${
            open ? "rotate-180" : ""
          }`}
        />
      </button>

      {open && (
        <div
          className="absolute top-full left-0 mt-3 w-44 rounded-2xl border border-neutral-100 bg-white p-1.5 shadow-xl z-50"
          role="menu"
        >
          {items.map((item) => (
            <a
              key={item.label}
              href={item.href}
              role="menuitem"
              className="block rounded-xl px-3 py-2 text-sm text-neutral-800 hover:bg-neutral-100 transition"
            >
              {item.label}
            </a>
          ))}
        </div>
      )}
    </div>
  );
}

function MobileMenu({ open, onClose }) {
  return (
    <div
      className={`fixed inset-0 z-50 md:hidden transition-opacity ${
        open ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
      }`}
    >
      {/* backdrop */}
      <div className="absolute inset-0 bg-black/40" onClick={onClose} />

      {/* sheet */}
      <div
        className={`absolute right-0 top-0 h-full w-72 bg-white shadow-2xl transition-transform duration-300 ${
          open ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="flex items-center justify-between px-5 py-5 border-b border-neutral-100">
          <span className="font-black h-[40px] w-[40px] text-lg" style={{ color: ACCENT }}>
            <img src="../src/assets/logo.png" alt="Logo" />
          </span>
          <button onClick={onClose} aria-label="Close menu">
            <X size={22} />
          </button>
        </div>

        <div className="flex flex-col p-3">
          {NAV_ITEMS.map((item) =>
            item.dropdown ? (
              <MobileAccordion key={item.label} item={item} />
            ) : (
              <a
                key={item.label}
                href={item.href}
                className="px-3 py-3 rounded-xl text-neutral-900 font-medium hover:bg-neutral-100"
              >
                {item.label}
              </a>
            )
          )}
          <a
            href="/contact"
            className="px-3 py-3 rounded-xl text-neutral-900 font-medium hover:bg-neutral-100"
          >
            Contact
          </a>

          <a
            href="/contact"
            className="mt-4 rounded-full px-5 py-3 text-center font-semibold text-white"
            style={{ backgroundColor: DARK }}
          >
            Hire Me
          </a>
        </div>
      </div>
    </div>
  );
}

function MobileAccordion({ item }) {
  const [open, setOpen] = useState(false);
  return (
    <div>
      <button
        onClick={() => setOpen((o) => !o)}
        className="flex w-full items-center justify-between px-3 py-3 rounded-xl text-neutral-900 font-medium hover:bg-neutral-100"
      >
        {item.label}
        <ChevronDown
          size={16}
          className={`transition-transform ${open ? "rotate-180" : ""}`}
        />
      </button>
      {open && (
        <div className="pl-5 flex flex-col">
          {item.dropdown.map((sub) => (
            <a
              key={sub.label}
              href={sub.href}
              className="px-3 py-2 text-sm text-neutral-600 hover:text-neutral-900"
            >
              {sub.label}
            </a>
          ))}
        </div>
      )}
    </div>
  );
}

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <nav
      className="w-full h-20 px-6 md:px-10 py-4 flex items-center justify-between"
      style={{ backgroundColor: BG }}
    >
      {/* Logo */}
      <a href="" className="font-black h-[150px] w-[150px] text-xl tracking-tight relative top-5 z-3 left-2" style={{ color: ACCENT }}>
        <img src="../src/assets/logo.png" alt="Logo" />
      </a>

      {/* Desktop nav */}
      <div className="hidden md:flex items-center gap-8">
        {NAV_ITEMS.map((item) =>
          item.dropdown ? (
            <Dropdown key={item.label} label={item.label} items={item.dropdown} />
          ) : (
            <a
              key={item.label}
              href={item.href}
              className="text-sm font-semibold text-neutral-900 hover:opacity-70 transition"
            >
              {item.label}
            </a>
          )
        )}
        <a
          href="/contact"
          className="text-sm font-semibold text-neutral-900 hover:opacity-70 transition"
        >
          Contact
        </a>
      </div>

      {/* Desktop CTA */}
      <a
        href="/contact"
        className="hidden md:inline-block rounded-full px-5 py-2.5 text-sm font-semibold text-white transition hover:opacity-90"
        style={{ backgroundColor: DARK }}
      >
        Hire Me
      </a>

      {/* Mobile hamburger */}
      <button
        className="md:hidden"
        onClick={() => setMobileOpen(true)}
        aria-label="Open menu"
      >
        <Menu size={26} />
      </button>

      <MobileMenu open={mobileOpen} onClose={() => setMobileOpen(false)} />
    </nav>
  );
}
