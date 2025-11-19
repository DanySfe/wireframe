import { Home, Shirt, ScanLine, Sparkles, User } from "lucide-react";

type Screen = "home" | "closet" | "scan" | "outfits" | "profile";

interface BottomNavProps {
  currentScreen: string;
  onNavigate: (screen: Screen) => void;
}

const navItems: { id: Screen; label: string; icon: typeof Home }[] = [
  { id: "home", label: "Home", icon: Home },
  { id: "closet", label: "Closet", icon: Shirt },
  { id: "scan", label: "Scan", icon: ScanLine },
  { id: "outfits", label: "Outfits", icon: Sparkles },
  { id: "profile", label: "Profile", icon: User },
];

export function BottomNav({ currentScreen, onNavigate }: BottomNavProps) {
  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-[#2C2C2E] border-t border-white/10 px-4 py-3 shadow-xl backdrop-blur-xl z-50">
      <div className="max-w-lg mx-auto flex items-center justify-around">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = currentScreen === item.id;
          return (
            <button
              key={item.id}
              onClick={() => onNavigate(item.id)}
              className={`flex flex-col items-center gap-1 px-3 py-2 rounded-xl transition-all ${
                isActive
                  ? "text-[#7B61FF]"
                  : "text-[#98989F] hover:text-white"
              }`}
            >
              <Icon className={`w-5 h-5 ${isActive ? "drop-shadow-[0_0_8px_rgba(123,97,255,0.5)]" : ""}`} />
              <span className="text-xs">{item.label}</span>
            </button>
          );
        })}
      </div>
    </nav>
  );
}
