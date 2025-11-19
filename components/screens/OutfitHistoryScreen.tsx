import { ArrowLeft, Calendar, Sparkles } from "lucide-react";
import { useState } from "react";
import { ImageWithFallback } from "../figma/ImageWithFallback";

interface OutfitHistoryScreenProps {
  onNavigate: (screen: string) => void;
}

type Filter = "all" | "recent" | "common";

const outfits = [
  {
    id: 1,
    date: "Nov 17, 2025",
    items: ["Leather Jacket", "White T-Shirt", "Black Jeans"],
    imageUrl: "https://images.unsplash.com/photo-1727524366429-27de8607d5f6?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxibGFjayUyMGxlYXRoZXIlMjBqYWNrZXQlMjBmYXNoaW9ufGVufDF8fHx8MTc2MzQ4NzkxNXww&ixlib=rb-4.1.0&q=80&w=1080",
  },
  {
    id: 2,
    date: "Nov 15, 2025",
    items: ["Leather Jacket", "Gray Hoodie", "Blue Jeans"],
    imageUrl: "https://images.unsplash.com/photo-1727524366429-27de8607d5f6?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxibGFjayUyMGxlYXRoZXIlMjBqYWNrZXQlMjBmYXNoaW9ufGVufDF8fHx8MTc2MzQ4NzkxNXww&ixlib=rb-4.1.0&q=80&w=1080",
  },
  {
    id: 3,
    date: "Nov 12, 2025",
    items: ["Leather Jacket", "Black T-Shirt", "Black Jeans"],
    imageUrl: "https://images.unsplash.com/photo-1727524366429-27de8607d5f6?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxibGFjayUyMGxlYXRoZXIlMjBqYWNrZXQlMjBmYXNoaW9ufGVufDF8fHx8MTc2MzQ4NzkxNXww&ixlib=rb-4.1.0&q=80&w=1080",
  },
  {
    id: 4,
    date: "Nov 10, 2025",
    items: ["Leather Jacket", "White T-Shirt", "Cargo Pants"],
    imageUrl: "https://images.unsplash.com/photo-1727524366429-27de8607d5f6?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxibGFjayUyMGxlYXRoZXIlMjBqYWNrZXQlMjBmYXNoaW9ufGVufDF8fHx8MTc2MzQ4NzkxNXww&ixlib=rb-4.1.0&q=80&w=1080",
  },
  {
    id: 5,
    date: "Nov 8, 2025",
    items: ["Leather Jacket", "Striped Shirt", "Black Jeans"],
    imageUrl: "https://images.unsplash.com/photo-1727524366429-27de8607d5f6?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxibGFjayUyMGxlYXRoZXIlMjBqYWNrZXQlMjBmYXNoaW9ufGVufDF8fHx8MTc2MzQ4NzkxNXww&ixlib=rb-4.1.0&q=80&w=1080",
  },
];

export function OutfitHistoryScreen({ onNavigate }: OutfitHistoryScreenProps) {
  const [filter, setFilter] = useState<Filter>("all");

  const filters: { id: Filter; label: string }[] = [
    { id: "common", label: "Most Common" },
    { id: "recent", label: "Recent" },
    { id: "all", label: "All" },
  ];

  return (
    <div className="min-h-screen pb-24">
      {/* Header */}
      <div className="p-6 bg-gradient-to-b from-[#2C2C2E] to-transparent">
        <div className="flex items-center gap-4 mb-6">
          <button
            onClick={() => onNavigate("item-details")}
            className="w-10 h-10 bg-[#3A3A3C] rounded-full flex items-center justify-center hover:bg-[#4A4A4C] transition-colors border border-white/10"
          >
            <ArrowLeft className="w-5 h-5 text-white" />
          </button>
          <h2 className="text-white">Outfit History</h2>
        </div>

        {/* Filters */}
        <div className="flex gap-2">
          {filters.map((f) => (
            <button
              key={f.id}
              onClick={() => setFilter(f.id)}
              className={`px-4 py-2 rounded-full text-sm transition-all ${
                filter === f.id
                  ? "bg-gradient-to-r from-[#7B61FF] to-[#B9A7FF] text-white shadow-lg shadow-[#7B61FF]/20"
                  : "bg-[#3A3A3C] text-[#98989F] hover:text-white"
              }`}
            >
              {f.label}
            </button>
          ))}
        </div>
      </div>

      {/* Timeline */}
      <div className="px-6 space-y-6">
        {outfits.map((outfit, index) => (
          <div key={outfit.id} className="flex gap-4">
            {/* Timeline Line */}
            <div className="flex flex-col items-center">
              <div className="w-3 h-3 rounded-full bg-gradient-to-br from-[#7B61FF] to-[#B9A7FF] shadow-lg shadow-[#7B61FF]/40"></div>
              {index < outfits.length - 1 && (
                <div className="w-0.5 flex-1 bg-gradient-to-b from-[#7B61FF]/50 to-transparent mt-2"></div>
              )}
            </div>

            {/* Outfit Card */}
            <div className="flex-1 mb-4">
              <div className="bg-[#2C2C2E] rounded-[16px] overflow-hidden shadow-lg border border-white/5 hover:border-[#7B61FF]/30 transition-all">
                <div className="flex gap-4 p-4">
                  {/* Thumbnail */}
                  <div className="w-20 h-20 bg-[#3A3A3C] rounded-[12px] overflow-hidden flex-shrink-0">
                    <ImageWithFallback
                      src={outfit.imageUrl}
                      alt="Outfit"
                      className="w-full h-full object-cover"
                    />
                  </div>

                  {/* Details */}
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-2">
                      <Calendar className="w-4 h-4 text-[#7B61FF]" />
                      <span className="text-sm text-[#98989F]">{outfit.date}</span>
                    </div>
                    <div className="space-y-1">
                      {outfit.items.map((item, i) => (
                        <p key={i} className="text-sm text-white">
                          • {item}
                        </p>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Generate Ideas Button */}
      <div className="fixed bottom-24 left-0 right-0 px-6 z-10">
        <button
          onClick={() => onNavigate("outfits")}
          className="w-full bg-gradient-to-r from-[#7B61FF] to-[#B9A7FF] hover:from-[#6B51EF] hover:to-[#A997EF] text-white py-4 rounded-[16px] shadow-xl shadow-[#7B61FF]/30 hover:shadow-2xl hover:shadow-[#7B61FF]/40 transition-all active:scale-[0.98] flex items-center justify-center gap-2"
        >
          <Sparkles className="w-5 h-5" />
          Generate Ideas
        </button>
      </div>
    </div>
  );
}
