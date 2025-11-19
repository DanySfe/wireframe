import { Bookmark, Sparkles } from "lucide-react";
import { useState } from "react";
import { ImageWithFallback } from "../figma/ImageWithFallback";

interface SuggestedOutfitsScreenProps {
  onNavigate: (screen: string) => void;
}

const outfits = [
  {
    id: 1,
    name: "Urban Explorer",
    items: ["Leather Jacket", "White T-Shirt", "Black Jeans", "Sneakers"],
    imageUrl: "https://images.unsplash.com/photo-1727524366429-27de8607d5f6?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxibGFjayUyMGxlYXRoZXIlMjBqYWNrZXQlMjBmYXNoaW9ufGVufDF8fHx8MTc2MzQ4NzkxNXww&ixlib=rb-4.1.0&q=80&w=1080",
    saved: false,
  },
  {
    id: 2,
    name: "Casual Comfort",
    items: ["Hoodie", "Cargo Pants", "Sneakers"],
    imageUrl: "https://images.unsplash.com/photo-1556630184-066f7ac4e15f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3aGl0ZSUyMHNoaXJ0JTIwbWluaW1hbHxlbnwxfHx8fDE3NjM0NzU4OTR8MA&ixlib=rb-4.1.0&q=80&w=1080",
    saved: false,
  },
  {
    id: 3,
    name: "Smart Casual",
    items: ["White Shirt", "Denim Jeans", "Boots"],
    imageUrl: "https://images.unsplash.com/photo-1576995853123-5a10305d93c0?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkZW5pbSUyMGplYW5zJTIwY2xvdGhpbmd8ZW58MXx8fHwxNzYzNDQ5ODQzfDA&ixlib=rb-4.1.0&q=80&w=1080",
    saved: true,
  },
  {
    id: 4,
    name: "Minimalist Look",
    items: ["Black T-Shirt", "Black Jeans", "Sneakers"],
    imageUrl: "https://images.unsplash.com/photo-1556630184-066f7ac4e15f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3aGl0ZSUyMHNoaXJ0JTIwbWluaW1hbHxlbnwxfHx8fDE3NjM0NzU4OTR8MA&ixlib=rb-4.1.0&q=80&w=1080",
    saved: false,
  },
];

export function SuggestedOutfitsScreen({ onNavigate }: SuggestedOutfitsScreenProps) {
  const [styleMode, setStyleMode] = useState<"smart" | "minimal">("smart");
  const [savedOutfits, setSavedOutfits] = useState<number[]>([3]);

  const toggleSave = (id: number) => {
    setSavedOutfits(prev =>
      prev.includes(id) ? prev.filter(outfitId => outfitId !== id) : [...prev, id]
    );
  };

  return (
    <div className="min-h-screen pb-24">
      {/* Header */}
      <div className="p-6 bg-gradient-to-b from-[#2C2C2E] to-transparent">
        <h1 className="text-white mb-6">Suggested Outfits</h1>

        {/* Style Toggle */}
        <div className="flex gap-2 bg-[#3A3A3C] p-1 rounded-[14px] border border-white/5">
          <button
            onClick={() => setStyleMode("smart")}
            className={`flex-1 py-2 px-4 rounded-[10px] text-sm transition-all flex items-center justify-center gap-2 ${
              styleMode === "smart"
                ? "bg-gradient-to-r from-[#7B61FF] to-[#B9A7FF] text-white shadow-lg shadow-[#7B61FF]/20"
                : "text-[#98989F] hover:text-white"
            }`}
          >
            <Sparkles className="w-4 h-4" />
            Smart AI Mix
          </button>
          <button
            onClick={() => setStyleMode("minimal")}
            className={`flex-1 py-2 px-4 rounded-[10px] text-sm transition-all ${
              styleMode === "minimal"
                ? "bg-gradient-to-r from-[#7B61FF] to-[#B9A7FF] text-white shadow-lg shadow-[#7B61FF]/20"
                : "text-[#98989F] hover:text-white"
            }`}
          >
            Minimalist Looks
          </button>
        </div>
      </div>

      {/* Outfit Cards */}
      <div className="px-6 space-y-4">
        {outfits.map((outfit) => (
          <div
            key={outfit.id}
            className="bg-[#2C2C2E] rounded-[20px] overflow-hidden shadow-lg border border-white/5 hover:border-[#7B61FF]/30 transition-all"
          >
            {/* Outfit Preview Image */}
            <div className="relative h-64 bg-[#3A3A3C] overflow-hidden">
              <ImageWithFallback
                src={outfit.imageUrl}
                alt={outfit.name}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#2C2C2E] via-transparent to-transparent"></div>
              
              {/* Save Button */}
              <button
                onClick={() => toggleSave(outfit.id)}
                className={`absolute top-4 right-4 w-10 h-10 rounded-full backdrop-blur-xl flex items-center justify-center transition-all ${
                  savedOutfits.includes(outfit.id)
                    ? "bg-[#7B61FF] shadow-lg shadow-[#7B61FF]/40"
                    : "bg-black/30 hover:bg-black/50"
                }`}
              >
                <Bookmark
                  className={`w-5 h-5 ${
                    savedOutfits.includes(outfit.id) ? "fill-white text-white" : "text-white"
                  }`}
                />
              </button>
            </div>

            {/* Outfit Details */}
            <div className="p-5">
              <h3 className="text-white mb-3">{outfit.name}</h3>
              <div className="space-y-2">
                {outfit.items.map((item, i) => (
                  <div key={i} className="flex items-center gap-2">
                    <div className="w-1.5 h-1.5 rounded-full bg-[#7B61FF]"></div>
                    <span className="text-sm text-[#98989F]">{item}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Generate More Button */}
      <div className="fixed bottom-24 left-0 right-0 px-6 z-10">
        <button className="w-full bg-gradient-to-r from-[#7B61FF] to-[#B9A7FF] hover:from-[#6B51EF] hover:to-[#A997EF] text-white py-4 rounded-[16px] shadow-xl shadow-[#7B61FF]/30 hover:shadow-2xl hover:shadow-[#7B61FF]/40 transition-all active:scale-[0.98] flex items-center justify-center gap-2">
          <Sparkles className="w-5 h-5" />
          Generate More Ideas
        </button>
      </div>
    </div>
  );
}
