import { Heart, LogOut } from "lucide-react";
import type { Page } from "../App";

interface LayoutProps {
  children: React.ReactNode;
  currentPage: Page;
  onNavigate: (page: Page) => void;
  onLogout: () => void;
}

const navLinks: { label: string; page: Page; short: string }[] = [
  { label: "HOME", page: "home", short: "HOME" },
  { label: "MEMORIES", page: "memories", short: "MEM" },
  { label: "MY HOBBIES", page: "his-hobbies", short: "MINE" },
  { label: "HER HOBBIES", page: "her-hobbies", short: "HERS" },
  { label: "EXPRESSING", page: "expressing", short: "EXPR" },
];

export default function Layout({
  children,
  currentPage,
  onNavigate,
  onLogout,
}: LayoutProps) {
  return (
    <div className="min-h-screen flex flex-col">
      <div
        className="w-full py-1.5 px-4 flex items-center justify-end"
        style={{ background: "#722F37" }}
      >
        <button
          type="button"
          data-ocid="nav.logout_button"
          onClick={onLogout}
          className="flex items-center gap-1.5 text-white/80 hover:text-white text-xs uppercase tracking-widest transition-colors"
        >
          <LogOut className="w-3.5 h-3.5" />
          Logout
        </button>
      </div>

      <header
        className="bg-white border-b border-gray-100 sticky top-0 z-40"
        style={{ boxShadow: "0 1px 4px rgba(0,0,0,0.06)" }}
      >
        <div className="max-w-6xl mx-auto px-4 flex items-center justify-between h-16">
          <button
            type="button"
            data-ocid="nav.home_link"
            onClick={() => onNavigate("home")}
            className="text-xl font-bold tracking-tight"
            style={{
              color: "#722F37",
              fontFamily: "'Playfair Display', serif",
            }}
          >
            Aav's Heart
          </button>

          <nav className="hidden md:flex items-center gap-6">
            {navLinks.map(({ label, page }) => (
              <button
                key={page}
                type="button"
                data-ocid={`nav.${page}.link`}
                onClick={() => onNavigate(page)}
                className="text-xs font-semibold tracking-widest uppercase transition-colors pb-0.5"
                style={{
                  color: currentPage === page ? "#00BCD4" : "#6b7280",
                  borderBottom:
                    currentPage === page
                      ? "2px solid #00BCD4"
                      : "2px solid transparent",
                  fontFamily: "Montserrat, sans-serif",
                }}
              >
                {label}
              </button>
            ))}
          </nav>

          <div className="flex md:hidden gap-2">
            {navLinks.map(({ short, page }) => (
              <button
                key={page}
                type="button"
                onClick={() => onNavigate(page)}
                className="text-[10px] font-semibold uppercase px-1"
                style={{ color: currentPage === page ? "#00BCD4" : "#9ca3af" }}
              >
                {short}
              </button>
            ))}
          </div>
        </div>
      </header>

      <main className="flex-1">{children}</main>

      <footer className="py-8 px-4" style={{ background: "#722F37" }}>
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="text-center md:text-left">
            <p
              className="text-white text-lg font-semibold"
              style={{ fontFamily: "'Playfair Display', serif" }}
            >
              Aav's Heart
            </p>
            <p className="text-white/60 text-xs mt-1 tracking-wide">
              A Personal Love Sanctuary
            </p>
          </div>
          <div className="flex items-center gap-1.5 text-white/60 text-xs">
            <span>Made with</span>
            <Heart className="w-3.5 h-3.5 fill-[#00BCD4] text-[#00BCD4]" />
            <span>for Aav &amp; Surya</span>
          </div>
          <div className="flex flex-wrap gap-4 justify-center">
            {navLinks.map(({ label, page }) => (
              <button
                key={page}
                type="button"
                onClick={() => onNavigate(page)}
                className="text-white/50 hover:text-white/80 text-xs uppercase tracking-wide transition-colors"
              >
                {label}
              </button>
            ))}
          </div>
        </div>
        <div className="text-center mt-6 text-white/30 text-xs">
          &copy; {new Date().getFullYear()}. Built with love using{" "}
          <a
            href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(window.location.hostname)}`}
            target="_blank"
            rel="noopener noreferrer"
            className="underline hover:text-white/50"
          >
            caffeine.ai
          </a>
        </div>
      </footer>
    </div>
  );
}
