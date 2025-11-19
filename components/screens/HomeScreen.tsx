import { ScanLine, TrendingUp, Shirt, Sparkles } from "lucide-react";
import { ImageWithFallback } from "../figma/ImageWithFallback";

interface HomeScreenProps {
  onNavigate: (screen: string) => void;
}

const recentItems = [
  {
    id: 1,
    name: "Leather Jacket",
    category: "Outerwear",
    wornDaysAgo: 2,
    imageUrl: "https://images.unsplash.com/photo-1727524366429-27de8607d5f6?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxibGFjayUyMGxlYXRoZXIlMjBqYWNrZXQlMjBmYXNoaW9ufGVufDF8fHx8MTc2MzQ4NzkxNXww&ixlib=rb-4.1.0&q=80&w=1080",
  },
  {
    id: 2,
    name: "White Shirt",
    category: "Tops",
    wornDaysAgo: 1,
    imageUrl: "https://images.unsplash.com/photo-1556630184-066f7ac4e15f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3aGl0ZSUyMHNoaXJ0JTIwbWluaW1hbHxlbnwxfHx8fDE3NjM0NzU4OTR8MA&ixlib=rb-4.1.0&q=80&w=1080",
  },
  {
    id: 3,
    name: "Denim Jeans",
    category: "Bottoms",
    wornDaysAgo: 3,
    imageUrl: "https://images.unsplash.com/photo-1576995853123-5a10305d93c0?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkZW5pbSUyMGplYW5zJTIwY2xvdGhpbmd8ZW58MXx8fHwxNzYzNDQ5ODQzfDA&ixlib=rb-4.1.0&q=80&w=1080",
  },
  {
    id: 4,
    name: "Sneakers",
    category: "Shoes",
    wornDaysAgo: 1,
    imageUrl: "https://images.unsplash.com/photo-1578314921455-34dd4626b38d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzbmVha2VycyUyMHNob2VzJTIwd2hpdGV8ZW58MXx8fHwxNzYzNDYyMDgwfDA&ixlib=rb-4.1.0&q=80&w=1080",
  },
];

const stats = [
  {
    id: 1,
    label: "Weekly outfits",
    value: "12",
    icon: TrendingUp,
    gradient: "from-violet-500 to-purple-600",
  },
  {
    id: 2,
    label: "Most used item",
    value: "White Tee",
    icon: Shirt,
    gradient: "from-fuchsia-500 to-pink-600",
  },
  {
    id: 3,
    label: "New combinations",
    value: "8",
    icon: Sparkles,
    gradient: "from-blue-500 to-cyan-600",
  },
];

export function HomeScreen({ onNavigate }: HomeScreenProps) {
  return (
    <div className="min-h-screen pb-24">
      {/* Header */}
      <header className="px-6 pt-12 pb-6 bg-gradient-to-b from-[#2C2C2E] to-transparent">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-white">StyleRecall</h1>
            <p className="text-[#98989F] text-sm mt-1">Your AR wardrobe assistant</p>
          </div>
          <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#7B61FF] to-[#B9A7FF] flex items-center justify-center">
            <span className="text-white">A</span>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="px-6 py-6 space-y-8">
        {/* Scan Button - Primary CTA */}
        <button
          onClick={() => onNavigate("scan")}
          className="w-full bg-gradient-to-r from-[#7B61FF] to-[#B9A7FF] hover:from-[#6B51EF] hover:to-[#A997EF] text-white rounded-[18px] p-8 shadow-xl shadow-[#7B61FF]/20 hover:shadow-2xl hover:shadow-[#7B61FF]/30 transition-all duration-300 active:scale-[0.98] relative overflow-hidden group"
        >
          {/* AR Particles Background */}
          <div className="absolute inset-0 opacity-20">
            <div className="absolute top-4 left-4 w-2 h-2 bg-white rounded-full animate-pulse"></div>
            <div className="absolute top-8 right-12 w-1 h-1 bg-white rounded-full animate-pulse delay-75"></div>
            <div className="absolute bottom-8 left-12 w-1.5 h-1.5 bg-white rounded-full animate-pulse delay-150"></div>
            <div className="absolute bottom-4 right-8 w-1 h-1 bg-white rounded-full animate-pulse delay-300"></div>
          </div>
          
          <div className="flex flex-col items-center gap-4 relative">
            <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center backdrop-blur-sm group-hover:scale-110 transition-transform">
              <ScanLine className="w-8 h-8" />
            </div>
            <div>
              <div className="text-xl">Scan Clothing</div>
              <div className="text-sm text-white/80 mt-1">Add new items to your closet</div>
            </div>
          </div>
        </button>

        {/* Recently Worn Items */}
        <section>
          <h2 className="text-white mb-4">Recently Worn</h2>
          <div className="flex gap-3 overflow-x-auto pb-2 -mx-6 px-6 scrollbar-hide">
            {recentItems.map((item) => (
              <button
                key={item.id}
                onClick={() => onNavigate("item-details")}
                className="flex-shrink-0 w-32 bg-[#2C2C2E] rounded-[16px] shadow-lg border border-white/5 overflow-hidden hover:border-[#7B61FF]/50 hover:shadow-[#7B61FF]/20 hover:shadow-xl transition-all cursor-pointer"
              >
                <div className="aspect-square bg-[#3A3A3C] overflow-hidden">
                  <ImageWithFallback
                    src={item.imageUrl}
                    alt={item.name}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="p-3">
                  <div className="text-sm text-white truncate">{item.name}</div>
                  <div className="text-xs text-[#98989F] mt-1">{item.wornDaysAgo}d ago</div>
                </div>
              </button>
            ))}
          </div>
        </section>

        {/* Stat Widgets */}
        <section>
          <h2 className="text-white mb-4">Your Stats</h2>
          <div className="grid grid-cols-1 gap-4">
            {stats.map((stat) => {
              const Icon = stat.icon;
              return (
                <div
                  key={stat.id}
                  className="bg-[#2C2C2E] rounded-[16px] p-5 shadow-lg border border-white/5 hover:border-white/10 transition-all"
                >
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <div className="text-sm text-[#98989F] mb-2">{stat.label}</div>
                      <div className="text-2xl text-white">{stat.value}</div>
                    </div>
                    <div className={`w-12 h-12 rounded-[14px] bg-gradient-to-br ${stat.gradient} flex items-center justify-center flex-shrink-0 shadow-lg`}>
                      <Icon className="w-5 h-5 text-white" />
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </section>
      </main>
    </div>
  );
}
