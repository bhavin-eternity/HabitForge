import { BarChart3, CalendarDays, Focus, Home, Settings, Shapes } from "lucide-react";
import { NavLink } from "react-router-dom";

const items = [
  { to: "/", label: "Home", icon: Home },
  { to: "/habits", label: "Habits", icon: Shapes },
  { to: "/analytics", label: "Analytics", icon: BarChart3 },
  { to: "/calendar", label: "Calendar", icon: CalendarDays },
  { to: "/focus", label: "Focus", icon: Focus },
  { to: "/settings", label: "Settings", icon: Settings }
];

export function BottomNav() {
  return (
    <nav className="fixed inset-x-0 bottom-4 z-40 mx-auto w-[min(96vw,60rem)] rounded-[2rem] border border-white/50 bg-white/70 px-3 py-3 shadow-card backdrop-blur-xl dark:border-white/10 dark:bg-slate-950/40">
      <ul className="grid grid-cols-6 gap-2">
        {items.map((item) => {
          const Icon = item.icon;
          return (
            <li key={item.to}>
              <NavLink
                to={item.to}
                className={({ isActive }) =>
                  `flex flex-col items-center justify-center gap-1 rounded-2xl px-2 py-3 text-xs font-medium transition ${
                    isActive
                      ? "bg-accent text-white"
                      : "text-muted hover:bg-white/30 hover:text-ink dark:hover:bg-white/10"
                  }`
                }
              >
                <Icon className="h-4 w-4" />
                {item.label}
              </NavLink>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
