import { NavLink } from "react-router-dom";
import { Home, Library, Settings, Keyboard, PlayCircle } from "lucide-react";
import { cn } from "@/lib/cn";
import { useUIStore } from "@/stores/ui-store";
import { TunxkitLogo } from "@/components/brand/TunxkitLogo";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";

const items = [
  { to: "/", label: "Home", icon: Home },
  { to: "/player", label: "Player", icon: PlayCircle },
  { to: "/library", label: "Library", icon: Library },
  { to: "/settings", label: "Settings", icon: Settings },
];

interface SidebarProps {
  hidden?: boolean;
}

export function Sidebar({ hidden = false }: SidebarProps) {
  const open = useUIStore((s) => s.sidebarOpen);
  const openShortcuts = useUIStore((s) => s.openShortcuts);
  const isHidden = hidden || !open;

  return (
    <aside
      className={cn(
        "flex h-full shrink-0 flex-col overflow-hidden bg-surface/40 transition-[width,opacity] duration-200",
        isHidden
          ? "pointer-events-none w-0 border-r-0 opacity-0"
          : "w-14.5 border-r border-border opacity-100",
      )}
      aria-hidden={isHidden}
      inert={isHidden || undefined}
    >
      <div className="flex h-full w-14.5 flex-col">
        <div className="flex items-center justify-center py-3">
          <TunxkitLogo size={32} />
        </div>
        <nav className="flex flex-1 flex-col gap-2.5 px-2">
          {items.map(({ to, label, icon: Icon }) => (
            <Tooltip key={to}>
              <TooltipTrigger asChild>
                <NavLink
                  to={to}
                  end={to === "/"}
                  aria-label={label}
                  className={({ isActive }) =>
                    cn(
                      "flex h-9 items-center justify-center rounded-md text-muted-foreground transition-colors hover:bg-accent hover:text-accent-foreground",
                      isActive && "bg-accent text-accent-foreground",
                    )
                  }
                >
                  <Icon className="h-4 w-4 shrink-0" />
                </NavLink>
              </TooltipTrigger>
              <TooltipContent side="right">{label}</TooltipContent>
            </Tooltip>
          ))}
        </nav>
        <div className="px-2 pb-2">
          <Tooltip>
            <TooltipTrigger asChild>
              <button
                onClick={openShortcuts}
                aria-label="Shortcuts"
                className="flex h-9 w-full items-center justify-center rounded-md text-muted-foreground transition-colors hover:bg-accent hover:text-accent-foreground"
              >
                <Keyboard className="h-4 w-4 shrink-0" />
              </button>
            </TooltipTrigger>
            <TooltipContent side="right">Shortcuts</TooltipContent>
          </Tooltip>
        </div>
      </div>
    </aside>
  );
}
