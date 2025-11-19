import { Search, Filter } from "lucide-react";
import { useState } from "react";
import { ImageWithFallback } from "../figma/ImageWithFallback";

interface ClosetScreenProps {
  onNavigate: (screen: string) => void;
}

const closetItems = [
  {
    id: 1,
    name: "Leather Jacket",
    category: "Outerwear",
    imageUrl: "https://images.unsplash.com/photo-1727524366429-27de8607d5f6?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxibGFjayUyMGxlYXRoZXIlMjBqYWNrZXQlMjBmYXNoaW9ufGVufDF8fHx8MTc2MzQ4NzkxNXww&ixlib=rb-4.1.0&q=80&w=1080",
  },
  {
    id: 2,
    name: "White Shirt",
    category: "Tops",
    imageUrl: "https://images.unsplash.com/photo-1556630184-066f7ac4e15f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3aGl0ZSUyMHNoaXJ0JTIwbWluaW1hbHxlbnwxfHx8fDE3NjM0NzU4OTR8MA&ixlib=rb-4.1.0&q=80&w=1080",
  },
  {
    id: 3,
    name: "Denim Jeans",
    category: "Bottoms",
    imageUrl: "https://images.unsplash.com/photo-1576995853123-5a10305d93c0?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkZW5pbSUyMGplYW5zJTIwY2xvdGhpbmd8ZW58MXx8fHwxNzYzNDQ5ODQzfDA&ixlib=rb-4.1.0&q=80&w=1080",
  },
  {
    id: 4,
    name: "Sneakers",
    category: "Shoes",
    imageUrl: "https://images.unsplash.com/photo-1578314921455-34dd4626b38d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzbmVha2VycyUyMHNob2VzJTIwd2hpdGV8ZW58MXx8fHwxNzYzNDYyMDgwfDA&ixlib=rb-4.1.0&q=80&w=1080",
  },
  {
    id: 5,
    name: "Black T-Shirt",
    category: "Tops",
    imageUrl: "https://images.unsplash.com/photo-1556630184-066f7ac4e15f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3aGl0ZSUyMHNoaXJ0JTIwbWluaW1hbHxlbnwxfHx8fDE3NjM0NzU4OTR8MA&ixlib=rb-4.1.0&q=80&w=1080",
  },
  {
    id: 6,
    name: "Cargo Pants",
    category: "Bottoms",
    imageUrl: "https://images.unsplash.com/photo-1576995853123-5a10305d93c0?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkZW5pbSUyMGplYW5zJTIwY2xvdGhpbmd8ZW58MXx8fHwxNzYzNDQ5ODQzfDA&ixlib=rb-4.1.0&q=80&w=1080",
  },
  {
    id: 7,
    name: "Hoodie",
    category: "Outerwear",
    imageUrl: "https://images.unsplash.com/photo-1556630184-066f7ac4e15f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3aGl0ZSUyMHNoaXJ0JTIwbWluaW1hbHxlbnwxfHx8fDE3NjM0NzU4OTR8MA&ixlib=rb-4.1.0&q=80&w=1080",
  },
  {
    id: 8,
    name: "Boots",
    category: "Shoes",
    imageUrl: "https://images.unsplash.com/photo-1578314921455-34dd4626b38d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzbmVha2VycyUyMHNob2VzJTIwd2hpdGV8ZW58MXx8fHwxNzYzNDYyMDgwfDA&ixlib=rb-4.1.0&q=80&w=1080",
  },
];

export function ClosetScreen({ onNavigate }: ClosetScreenProps) {
  const [searchQuery, setSearchQuery] = useState("");
  const [activeFilter, setActiveFilter] = useState("All");

  const filters = ["All", "Tops", "Bottoms", "Outerwear", "Shoes"];

  return (
    <div className="min-h-screen pb-24">
      {/* Header */}
      <div className="p-6 bg-gradient-to-b from-[#2C2C2E] to-transparent">
        <h1 className="text-white mb-6">My Closet</h1>

        {/* Search Bar */}
        <div className="relative mb-4">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-[#98989F]" />
          <input
            type="text"
            placeholder="Search items..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-[#3A3A3C] text-white pl-12 pr-4 py-3 rounded-[14px] border border-white/5 focus:border-[#7B61FF]/50 focus:outline-none transition-all placeholder:text-[#98989F]"
          />
        </div>

        {/* Filters */}
        <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide">
          {filters.map((filter) => (
            <button
              key={filter}
              onClick={() => setActiveFilter(filter)}
              className={`px-4 py-2 rounded-full text-sm whitespace-nowrap transition-all flex-shrink-0 ${
                activeFilter === filter
                  ? "bg-gradient-to-r from-[#7B61FF] to-[#B9A7FF] text-white shadow-lg shadow-[#7B61FF]/20"
                  : "bg-[#3A3A3C] text-[#98989F] hover:text-white"
              }`}
            >
              {filter}
            </button>
          ))}
        </div>
      </div>

      {/* Grid of Items */}
      <div className="px-6">
        <div className="grid grid-cols-2 gap-4">
          {closetItems.map((item) => (
            <button
              key={item.id}
              onClick={() => onNavigate("item-details")}
              className="bg-[#2C2C2E] rounded-[16px] overflow-hidden shadow-lg border border-white/5 hover:border-[#7B61FF]/50 hover:shadow-[#7B61FF]/20 hover:shadow-xl transition-all"
            >
              <div className="aspect-square bg-[#3A3A3C] overflow-hidden">
                <ImageWithFallback
                  src={item.imageUrl}
                  alt={item.name}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="p-3">
                <p className="text-white text-sm truncate">{item.name}</p>
                <p className="text-[#98989F] text-xs mt-1">{item.category}</p>
              </div>
            </button>
          ))}
        </div>
      </div>

      <style>{`
        .scrollbar-hide::-webkit-scrollbar {
          display: none;
        }
        .scrollbar-hide {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
      `}</style>
    </div>
  );
}
