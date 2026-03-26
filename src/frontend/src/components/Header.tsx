import { Button } from "@/components/ui/button";
import { Cross, Menu, X } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";

const navLinks = [
  { label: "About", href: "#about" },
  { label: "Worship", href: "#worship" },
  { label: "Ministries", href: "#ministries" },
  { label: "Events", href: "#events" },
  { label: "Sermons", href: "#sermons" },
  { label: "Gallery", href: "#gallery" },
  { label: "Visit Us", href: "#visit" },
];

export default function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-white border-b border-border shadow-sm">
      <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
        <a
          href="#worship"
          className="flex items-center gap-2 shrink-0"
          data-ocid="header.link"
        >
          <div className="w-8 h-8 rounded-full bg-gold flex items-center justify-center">
            <Cross className="w-4 h-4 text-white" />
          </div>
          <div className="leading-tight">
            <p className="text-[10px] tracking-widest uppercase text-muted-foreground font-medium">
              Assumption Church
            </p>
            <p className="text-sm font-bold tracking-wider uppercase text-foreground">
              Kashipur
            </p>
          </div>
        </a>

        <nav
          className="hidden lg:flex items-center gap-6"
          aria-label="Main navigation"
        >
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="text-sm text-muted-foreground hover:text-foreground transition-colors font-medium"
              data-ocid="header.link"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <Button
            className="hidden lg:inline-flex bg-gold hover:bg-gold/90 text-white text-sm font-semibold tracking-wide"
            data-ocid="header.primary_button"
            asChild
          >
            <a href="#visit">New Here?</a>
          </Button>
          <button
            type="button"
            className="lg:hidden p-2 rounded-md hover:bg-muted"
            onClick={() => setMobileOpen((v) => !v)}
            aria-label="Toggle menu"
            data-ocid="header.toggle"
          >
            {mobileOpen ? (
              <X className="w-5 h-5" />
            ) : (
              <Menu className="w-5 h-5" />
            )}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="lg:hidden overflow-hidden bg-white border-t border-border"
          >
            <nav className="flex flex-col px-6 py-4 gap-4">
              {navLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  className="text-sm font-medium text-foreground hover:text-gold transition-colors"
                  onClick={() => setMobileOpen(false)}
                  data-ocid="header.link"
                >
                  {link.label}
                </a>
              ))}
              <Button
                className="bg-gold hover:bg-gold/90 text-white w-full mt-2"
                data-ocid="header.primary_button"
                asChild
              >
                <a href="#visit">New Here?</a>
              </Button>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
