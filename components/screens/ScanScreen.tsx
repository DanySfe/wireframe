import { X, Sparkles } from "lucide-react";
import { useState, useEffect } from "react";

interface ScanScreenProps {
  onNavigate: (screen: string) => void;
}

export function ScanScreen({ onNavigate }: ScanScreenProps) {
  const [isScanning, setIsScanning] = useState(false);

  const handleScan = () => {
    setIsScanning(true);
    setTimeout(() => {
      setIsScanning(false);
      onNavigate("item-details");
    }, 3000);
  };

  return (
    <div className="fixed inset-0 bg-black z-40">
      {/* Camera Preview Simulation */}
      <div className="absolute inset-0 bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 opacity-90"></div>
      
      {/* AR Scanning Frame */}
      <div className="absolute inset-0 flex items-center justify-center p-8">
        <div className={`relative w-full max-w-sm aspect-square ${isScanning ? 'animate-pulse' : ''}`}>
          {/* AR Frame Corners */}
          <div className="absolute inset-0 border-2 border-[#7B61FF] rounded-[24px] shadow-[0_0_30px_rgba(123,97,255,0.4)]">
            {/* Top Left */}
            <div className="absolute -top-1 -left-1 w-16 h-16 border-t-4 border-l-4 border-[#B9A7FF] rounded-tl-[24px]"></div>
            {/* Top Right */}
            <div className="absolute -top-1 -right-1 w-16 h-16 border-t-4 border-r-4 border-[#B9A7FF] rounded-tr-[24px]"></div>
            {/* Bottom Left */}
            <div className="absolute -bottom-1 -left-1 w-16 h-16 border-b-4 border-l-4 border-[#B9A7FF] rounded-bl-[24px]"></div>
            {/* Bottom Right */}
            <div className="absolute -bottom-1 -right-1 w-16 h-16 border-b-4 border-r-4 border-[#B9A7FF] rounded-br-[24px]"></div>
          </div>

          {/* AR Scanning Line */}
          {isScanning && (
            <div className="absolute inset-0 overflow-hidden rounded-[24px]">
              <div className="absolute w-full h-1 bg-gradient-to-r from-transparent via-[#7B61FF] to-transparent animate-scan shadow-[0_0_20px_rgba(123,97,255,0.8)]"></div>
            </div>
          )}

          {/* Floating AR Particles */}
          <div className="absolute inset-0">
            <div className="absolute top-12 left-8 w-2 h-2 bg-[#B9A7FF] rounded-full animate-float-slow shadow-[0_0_10px_rgba(185,167,255,0.8)]"></div>
            <div className="absolute top-20 right-12 w-1.5 h-1.5 bg-[#7B61FF] rounded-full animate-float-medium shadow-[0_0_8px_rgba(123,97,255,0.8)]"></div>
            <div className="absolute bottom-24 left-16 w-1 h-1 bg-[#B9A7FF] rounded-full animate-float-fast shadow-[0_0_6px_rgba(185,167,255,0.8)]"></div>
            <div className="absolute bottom-32 right-8 w-2 h-2 bg-[#7B61FF] rounded-full animate-float-slow shadow-[0_0_10px_rgba(123,97,255,0.8)]"></div>
            <div className="absolute top-1/2 left-1/4 w-1 h-1 bg-[#B9A7FF] rounded-full animate-float-medium shadow-[0_0_6px_rgba(185,167,255,0.8)]"></div>
            <div className="absolute top-1/3 right-1/4 w-1.5 h-1.5 bg-[#7B61FF] rounded-full animate-float-fast shadow-[0_0_8px_rgba(123,97,255,0.8)]"></div>
          </div>
        </div>
      </div>

      {/* Header */}
      <div className="absolute top-0 left-0 right-0 p-6 flex justify-between items-center z-10">
        <button
          onClick={() => onNavigate("home")}
          className="w-10 h-10 bg-black/50 backdrop-blur-xl rounded-full flex items-center justify-center hover:bg-black/70 transition-colors border border-white/10"
        >
          <X className="w-5 h-5 text-white" />
        </button>
        <div className="flex items-center gap-2 bg-black/50 backdrop-blur-xl px-4 py-2 rounded-full border border-white/10">
          <Sparkles className="w-4 h-4 text-[#7B61FF]" />
          <span className="text-white text-sm">AR Mode</span>
        </div>
      </div>

      {/* Status Text */}
      <div className="absolute top-1/3 left-0 right-0 text-center px-6 z-10 -mt-20">
        <p className="text-white text-lg drop-shadow-lg">
          {isScanning ? "Hold still — identifying item..." : "Position clothing in frame"}
        </p>
      </div>

      {/* Shutter Button */}
      <div className="absolute bottom-32 left-0 right-0 flex justify-center z-10">
        <button
          onClick={handleScan}
          disabled={isScanning}
          className={`w-20 h-20 rounded-full bg-white/20 backdrop-blur-xl border-4 border-white shadow-2xl flex items-center justify-center transition-all ${
            isScanning
              ? "scale-95 opacity-50"
              : "hover:scale-110 active:scale-95"
          }`}
        >
          <div className="w-16 h-16 rounded-full bg-gradient-to-br from-[#7B61FF] to-[#B9A7FF] shadow-[0_0_30px_rgba(123,97,255,0.6)]"></div>
        </button>
      </div>

      {/* Hint Text */}
      <div className="absolute bottom-20 left-0 right-0 text-center px-6 z-10">
        <p className="text-[#98989F] text-sm">
          Tap to scan
        </p>
      </div>

      <style>{`
        @keyframes scan {
          0% { top: 0; }
          100% { top: 100%; }
        }
        .animate-scan {
          animation: scan 2s ease-in-out infinite;
        }
        @keyframes float-slow {
          0%, 100% { transform: translateY(0px) translateX(0px); opacity: 0.4; }
          50% { transform: translateY(-20px) translateX(10px); opacity: 1; }
        }
        @keyframes float-medium {
          0%, 100% { transform: translateY(0px) translateX(0px); opacity: 0.6; }
          50% { transform: translateY(-15px) translateX(-8px); opacity: 1; }
        }
        @keyframes float-fast {
          0%, 100% { transform: translateY(0px) translateX(0px); opacity: 0.5; }
          50% { transform: translateY(-10px) translateX(5px); opacity: 1; }
        }
        .animate-float-slow {
          animation: float-slow 3s ease-in-out infinite;
        }
        .animate-float-medium {
          animation: float-medium 2.5s ease-in-out infinite;
        }
        .animate-float-fast {
          animation: float-fast 2s ease-in-out infinite;
        }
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
