import { ArrowLeft, Calendar, BarChart3, Palette } from "lucide-react";
import { ImageWithFallback } from "../figma/ImageWithFallback";

interface ItemDetailsScreenProps {
  onNavigate: (screen: string) => void;
}

export function ItemDetailsScreen({ onNavigate }: ItemDetailsScreenProps) {
  const tags = ["Streetwear", "Casual", "Autumn", "Evening"];

  return (
    <div className="min-h-screen pb-24">
      {/* Header */}
      <div className="absolute top-0 left-0 right-0 p-6 flex items-center gap-4 z-10 bg-gradient-to-b from-background to-transparent">
        <button
          onClick={() => onNavigate("home")}
          className="w-10 h-10 bg-[#2C2C2E] backdrop-blur-xl rounded-full flex items-center justify-center hover:bg-[#3A3A3C] transition-colors border border-white/10"
        >
          <ArrowLeft className="w-5 h-5 text-white" />
        </button>
        <h2 className="text-white">Item Details</h2>
      </div>

      {/* Item Photo */}
      <div className="relative w-full h-[50vh] bg-[#2C2C2E] mt-16">
        <ImageWithFallback
          src="https://images.unsplash.com/photo-1727524366429-27de8607d5f6?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxibGFjayUyMGxlYXRoZXIlMjBqYWNrZXQlMjBmYXNoaW9ufGVufDF8fHx8MTc2MzQ4NzkxNXww&ixlib=rb-4.1.0&q=80&w=1080"
          alt="Leather Jacket"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent"></div>
      </div>

      {/* Content */}
      <div className="px-6 -mt-8 relative">
        <div className="bg-[#2C2C2E] rounded-[20px] p-6 shadow-2xl border border-white/5">
          <h1 className="text-white mb-2">Leather Jacket</h1>
          <p className="text-[#98989F]">Premium black leather</p>
        </div>

        {/* Info Blocks */}
        <div className="grid grid-cols-3 gap-3 mt-6">
          <div className="bg-[#2C2C2E] rounded-[16px] p-4 shadow-lg border border-white/5 text-center">
            <div className="w-10 h-10 mx-auto mb-2 bg-gradient-to-br from-violet-500 to-purple-600 rounded-[12px] flex items-center justify-center shadow-lg">
              <Calendar className="w-5 h-5 text-white" />
            </div>
            <p className="text-xs text-[#98989F] mb-1">Last Worn</p>
            <p className="text-white">2 days ago</p>
          </div>

          <div className="bg-[#2C2C2E] rounded-[16px] p-4 shadow-lg border border-white/5 text-center">
            <div className="w-10 h-10 mx-auto mb-2 bg-gradient-to-br from-fuchsia-500 to-pink-600 rounded-[12px] flex items-center justify-center shadow-lg">
              <BarChart3 className="w-5 h-5 text-white" />
            </div>
            <p className="text-xs text-[#98989F] mb-1">Frequency</p>
            <p className="text-white">24 times</p>
          </div>

          <div className="bg-[#2C2C2E] rounded-[16px] p-4 shadow-lg border border-white/5 text-center">
            <div className="w-10 h-10 mx-auto mb-2 bg-gradient-to-br from-blue-500 to-cyan-600 rounded-[12px] flex items-center justify-center shadow-lg">
              <Palette className="w-5 h-5 text-white" />
            </div>
            <p className="text-xs text-[#98989F] mb-1">Type</p>
            <p className="text-white text-sm">Jacket</p>
          </div>
        </div>

        {/* Tags */}
        <div className="mt-6">
          <p className="text-[#98989F] text-sm mb-3">Style Tags</p>
          <div className="flex flex-wrap gap-2">
            {tags.map((tag) => (
              <span
                key={tag}
                className="px-4 py-2 bg-[#2C2C2E] border border-[#7B61FF]/30 rounded-full text-[#B9A7FF] text-sm shadow-lg"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>

        {/* View Outfit History Button */}
        <button
          onClick={() => onNavigate("outfit-history")}
          className="w-full mt-6 bg-gradient-to-r from-[#7B61FF] to-[#B9A7FF] hover:from-[#6B51EF] hover:to-[#A997EF] text-white py-4 rounded-[16px] shadow-xl shadow-[#7B61FF]/20 hover:shadow-2xl hover:shadow-[#7B61FF]/30 transition-all active:scale-[0.98]"
        >
          View Outfit History
        </button>
      </div>
    </div>
  );
}
