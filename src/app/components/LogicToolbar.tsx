import { SkipBack, SkipForward, Square, Play, Circle, RotateCcw } from "lucide-react";

export function LogicToolbar() {
  return (
    <div className="h-14 bg-[#484848] flex items-center justify-between px-3 border-b border-[#383838]">
      {/* Left Icons */}
      <div className="flex items-center gap-1">
        {/* Various toolbar icons */}
        <button className="w-8 h-8 flex items-center justify-center hover:bg-[#585858] rounded">
          <div className="w-5 h-5 border border-gray-400 rounded" />
        </button>
        <button className="w-8 h-8 flex items-center justify-center hover:bg-[#585858] rounded">
          <svg width="18" height="18" viewBox="0 0 18 18" fill="none" className="text-gray-400">
            <circle cx="9" cy="9" r="7" stroke="currentColor" strokeWidth="1.5"/>
            <path d="M9 5v4l3 2" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
          </svg>
        </button>
        <button className="w-8 h-8 flex items-center justify-center hover:bg-[#585858] rounded">
          <svg width="18" height="18" viewBox="0 0 18 18" fill="none" className="text-gray-400">
            <circle cx="9" cy="9" r="7" stroke="currentColor" strokeWidth="1.5"/>
            <path d="M9 6v3M9 12h.01" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
          </svg>
        </button>
        <button className="w-8 h-8 flex items-center justify-center hover:bg-[#585858] rounded">
          <svg width="18" height="18" viewBox="0 0 18 18" fill="none" className="text-gray-400">
            <rect x="3" y="3" width="12" height="12" rx="1" stroke="currentColor" strokeWidth="1.5"/>
            <path d="M6 3v12M12 3v12M3 9h12" stroke="currentColor" strokeWidth="1.5"/>
          </svg>
        </button>
        <button className="w-8 h-8 flex items-center justify-center hover:bg-[#585858] rounded">
          <RotateCcw className="w-4 h-4 text-gray-400" />
        </button>
        <button className="w-8 h-8 flex items-center justify-center hover:bg-[#585858] rounded">
          <svg width="18" height="18" viewBox="0 0 18 18" fill="none" className="text-gray-400">
            <path d="M3 6h12M3 9h12M3 12h12" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
          </svg>
        </button>
        <button className="w-8 h-8 flex items-center justify-center hover:bg-[#585858] rounded">
          <svg width="18" height="18" viewBox="0 0 18 18" fill="none" className="text-gray-400">
            <rect x="3" y="5" width="5" height="8" rx="1" stroke="currentColor" strokeWidth="1.5"/>
            <rect x="10" y="5" width="5" height="8" rx="1" stroke="currentColor" strokeWidth="1.5"/>
          </svg>
        </button>
        <button className="w-8 h-8 flex items-center justify-center hover:bg-[#585858] rounded">
          <svg width="18" height="18" viewBox="0 0 18 18" fill="none" className="text-gray-400">
            <circle cx="9" cy="9" r="6" stroke="currentColor" strokeWidth="1.5"/>
            <path d="M15 15l-3-3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
          </svg>
        </button>
      </div>

      {/* Center - Transport & LCD */}
      <div className="flex items-center gap-3">
        {/* Transport Controls */}
        <div className="flex items-center gap-1">
          <button className="w-8 h-8 flex items-center justify-center hover:bg-[#585858] rounded">
            <SkipBack className="w-4 h-4 text-gray-300" />
          </button>
          <button className="w-8 h-8 flex items-center justify-center hover:bg-[#585858] rounded">
            <SkipForward className="w-4 h-4 text-gray-300" />
          </button>
          <button className="w-8 h-8 flex items-center justify-center hover:bg-[#585858] rounded">
            <Square className="w-4 h-4 text-gray-300 fill-gray-300" />
          </button>
          <button className="w-8 h-8 flex items-center justify-center hover:bg-[#585858] rounded">
            <Play className="w-5 h-5 text-gray-300 fill-gray-300" />
          </button>
          <button className="w-8 h-8 flex items-center justify-center bg-[#e44c3c] hover:bg-[#f45c4c] rounded">
            <Circle className="w-5 h-5 text-white fill-white" />
          </button>
          <button className="w-8 h-8 flex items-center justify-center hover:bg-[#585858] rounded">
            <RotateCcw className="w-4 h-4 text-gray-300" />
          </button>
        </div>

        {/* LCD Display */}
        <div className="bg-[#2c2c2c] rounded h-10 px-6 flex items-center gap-6">
          <div className="flex gap-3">
            <div className="font-mono text-2xl text-white">1</div>
            <div className="font-mono text-2xl text-white">1</div>
          </div>
          <div className="border-l border-[#3c3c3c] pl-4">
            <div className="text-[10px] text-gray-500 uppercase">KEEP</div>
          </div>
          <div className="border-l border-[#3c3c3c] pl-4">
            <div className="flex items-baseline gap-1">
              <span className="text-sm text-white font-mono">120</span>
            </div>
          </div>
          <div className="border-l border-[#3c3c3c] pl-4">
            <div className="text-sm text-white font-mono">4/4</div>
          </div>
          <div className="border-l border-[#3c3c3c] pl-4">
            <div className="text-sm text-white">Cmaj</div>
          </div>
        </div>
      </div>

      {/* Right Tools */}
      <div className="flex items-center gap-1">
        <button className="w-8 h-8 flex items-center justify-center hover:bg-[#585858] rounded">
          <svg width="18" height="18" viewBox="0 0 18 18" fill="none" className="text-gray-400">
            <rect x="4" y="4" width="10" height="10" stroke="currentColor" strokeWidth="1.5"/>
          </svg>
        </button>
        <button className="w-8 h-8 flex items-center justify-center hover:bg-[#585858] rounded">
          <svg width="18" height="18" viewBox="0 0 18 18" fill="none" className="text-gray-400">
            <path d="M4 14L14 4M14 4h-6M14 4v6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
          </svg>
        </button>
        <button className="w-8 h-8 flex items-center justify-center hover:bg-[#585858] rounded">
          <svg width="18" height="18" viewBox="0 0 18 18" fill="none" className="text-gray-400">
            <path d="M9 4v10M4 9h10" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
          </svg>
        </button>
        <button className="w-10 h-8 flex items-center justify-center bg-[#7c5ac4] hover:bg-[#8c6ad4] rounded">
          <span className="text-white text-xs font-semibold">z34</span>
        </button>
        <button className="w-8 h-8 flex items-center justify-center hover:bg-[#585858] rounded">
          <svg width="18" height="18" viewBox="0 0 18 18" fill="none" className="text-gray-400">
            <path d="M4 8h10M4 10h10" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
          </svg>
        </button>
        
        {/* Zoom Slider */}
        <div className="w-32 h-2 bg-[#2c2c2c] rounded-full mx-2 relative">
          <div className="absolute top-1/2 -translate-y-1/2 left-1/2 w-5 h-5 bg-gray-300 rounded-full shadow-lg cursor-pointer" />
        </div>

        <button className="w-8 h-8 flex items-center justify-center hover:bg-[#585858] rounded">
          <svg width="18" height="18" viewBox="0 0 18 18" fill="none" className="text-gray-400">
            <path d="M3 6h12M3 12h12" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
          </svg>
        </button>
        <button className="w-8 h-8 flex items-center justify-center hover:bg-[#585858] rounded">
          <svg width="18" height="18" viewBox="0 0 18 18" fill="none" className="text-gray-400">
            <rect x="3" y="3" width="5" height="5" stroke="currentColor" strokeWidth="1.5"/>
            <rect x="10" y="3" width="5" height="5" stroke="currentColor" strokeWidth="1.5"/>
            <rect x="3" y="10" width="5" height="5" stroke="currentColor" strokeWidth="1.5"/>
            <rect x="10" y="10" width="5" height="5" stroke="currentColor" strokeWidth="1.5"/>
          </svg>
        </button>
        <button className="w-8 h-8 flex items-center justify-center hover:bg-[#585858] rounded">
          <svg width="18" height="18" viewBox="0 0 18 18" fill="none" className="text-gray-400">
            <path d="M4 7l5 5 5-5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </button>
        <button className="w-8 h-8 flex items-center justify-center hover:bg-[#585858] rounded">
          <svg width="18" height="18" viewBox="0 0 18 18" fill="none" className="text-gray-400">
            <circle cx="9" cy="9" r="6" stroke="currentColor" strokeWidth="1.5"/>
            <path d="M12 9H9V6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
          </svg>
        </button>
      </div>
    </div>
  );
}
