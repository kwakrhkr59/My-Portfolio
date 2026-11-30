import React, { useState, useEffect } from "react";
import { useLang } from "@/components/layout/LanguageProvider";
import {
  User,
  Briefcase,
  BookOpen,
  Award,
  Search,
  GraduationCap,
  Wrench,
} from "lucide-react";

interface FloatingNavProps {
  show: boolean;
}

const navItems = [
  { href: "#about", icon: User, key: "about" },
  { href: "#projects", icon: Briefcase, key: "projects" },
  { href: "#publication", icon: BookOpen, key: "publication" },
  { href: "#awards", icon: Award, key: "awards" },
  { href: "#experience", icon: Search, key: "experience" },
  { href: "#education", icon: GraduationCap, key: "education" },
  { href: "#skills", icon: Wrench, key: "skills" },
] as const;

const FloatingNav: React.FC<FloatingNavProps> = ({ show }) => {
  const { t } = useLang();
  const [isHovered, setIsHovered] = useState(false);
  const [activeSection, setActiveSection] = useState<string>("");

  useEffect(() => {
    const handleScroll = () => {
      const offsets = navItems.map((item) => {
        const el = document.querySelector(item.href);
        if (!el) return { id: item.href, offset: Infinity };
        const rect = el.getBoundingClientRect();
        return { id: item.href, offset: Math.abs(rect.top) };
      });
      offsets.sort((a, b) => a.offset - b.offset);
      setActiveSection(offsets[0].id);
    };

    window.addEventListener("scroll", handleScroll);
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  if (!show) return null;

  return (
    <div
      className="fixed right-0 top-1/2 transform -translate-y-1/2 z-50"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div className="absolute right-0 top-0 w-12 h-full bg-transparent" />

      <nav
        className={`rounded-l-2xl border transition-all duration-300 ease-in-out shadow-lg
        ${
          isHovered
            ? "translate-x-0 opacity-100"
            : "translate-x-full opacity-80"
        }
        ${
          isHovered
            ? "bg-background/90"
            : "bg-surface/30"
        }
        backdrop-blur-lg border-line`}
      >
        <ul className="flex flex-col py-4 relative">
          {navItems.map((item, index) => {
            const IconComponent = item.icon;
            const isActive = activeSection === item.href;

            return (
              <li key={index} className="relative">
                <a
                  href={item.href}
                  className={`flex items-center px-4 py-3 text-foreground
                    hover:text-primary-500 hover:bg-muted
                    transition-all duration-200 ${
                      isHovered ? "justify-start space-x-3" : "justify-center"
                    }`}
                >
                  <IconComponent className="w-5 h-5 flex-shrink-0" />
                  <span
                    className={`whitespace-nowrap transition-all duration-300 ${
                      isHovered
                        ? "opacity-100 translate-x-0 w-auto"
                        : "opacity-0 -translate-x-4 w-0 overflow-hidden"
                    }`}
                  >
                    {t.floating[item.key]}
                  </span>
                </a>

                <span
                  className={`absolute left-0 top-0 h-full w-1 rounded-full transition-all duration-300
                    ${isActive ? "bg-primary-500" : "bg-transparent"}`}
                />
              </li>
            );
          })}
        </ul>
      </nav>

      {!isHovered && (
        <div className="absolute right-2 top-1/2 transform -translate-y-1/2 w-1 h-16 bg-foreground-subtle/40 rounded-full" />
      )}
    </div>
  );
};

export default FloatingNav;
