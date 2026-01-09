import { ChevronDown, Plus } from "lucide-react";

export function LogicMainArea() {
  return (
    <div className="flex-1 flex flex-col bg-[#505050]">
      {/* Top Control Bar */}
      <div className="h-9 bg-[#3f3f3f] border-b border-[#2c2c2c] flex items-center justify-between px-3">
        <div className="flex items-center gap-2">
          <button className="w-7 h-7 flex items-center justify-center hover:bg-[#4f4f4f] rounded">
            <svg width="16" height="16" viewBox="0 0 16 16" className="text-gray-400">
              <path d="M2 2l12 6-12 6V2z" fill="currentColor"/>
            </svg>
          </button>
          
          <button className="px-3 py-1 bg-[#353535] hover:bg-[#454545] rounded text-white text-[11px] flex items-center gap-1.5">
            Edit
            <ChevronDown className="w-3 h-3" />
          </button>
          
          <button className="px-3 py-1 bg-[#353535] hover:bg-[#454545] rounded text-white text-[11px] flex items-center gap-1.5">
            Functions
            <ChevronDown className="w-3 h-3" />
          </button>
          
          <button className="px-3 py-1 bg-[#353535] hover:bg-[#454545] rounded text-white text-[11px] flex items-center gap-1.5">
            View
            <ChevronDown className="w-3 h-3" />
          </button>
          
          <div className="w-px h-5 bg-[#555555] mx-1" />
          
          <button className="w-7 h-7 flex items-center justify-center hover:bg-[#4f4f4f] rounded">
            <svg width="14" height="14" viewBox="0 0 14 14" className="text-gray-400">
              <rect x="1" y="1" width="4" height="4" stroke="currentColor" strokeWidth="1" fill="none"/>
              <rect x="1" y="7" width="4" height="6" stroke="currentColor" strokeWidth="1" fill="none"/>
              <rect x="7" y="1" width="6" height="4" stroke="currentColor" strokeWidth="1" fill="none"/>
              <rect x="7" y="7" width="6" height="6" stroke="currentColor" strokeWidth="1" fill="none"/>
            </svg>
          </button>
          
          <button className="px-2 py-1 bg-[#4a7dc4] hover:bg-[#5a8dd4] rounded flex items-center justify-center">
            <span className="text-white text-xs font-semibold">Tc</span>
          </button>
        </div>
        
        <div className="flex items-center gap-2">
          <button className="w-7 h-7 flex items-center justify-center hover:bg-[#4f4f4f] rounded">
            <svg width="14" height="14" viewBox="0 0 14 14" className="text-gray-400">
              <path d="M2 2l10 5-10 5V2z" fill="currentColor"/>
            </svg>
          </button>
          
          <div className="flex items-center gap-0.5">
            <button className="w-6 h-6 flex items-center justify-center hover:bg-[#4f4f4f] rounded">
              <Plus className="w-3.5 h-3.5 text-gray-400" />
            </button>
            <button className="w-6 h-6 flex items-center justify-center hover:bg-[#4f4f4f] rounded">
              <ChevronDown className="w-3 h-3 text-gray-400" />
            </button>
          </div>
        </div>
      </div>

      {/* Timeline Ruler */}
      <div className="h-10 bg-[#3f3f3f] border-b border-[#2c2c2c] flex">
        {/* Ruler numbers */}
        <div className="flex-1 relative flex items-center px-4">
          {/* Beat markers */}
          <div className="absolute inset-0 flex">
            {[3, 5, 7, 9, 11, 13, 15].map((num, idx) => (
              <div 
                key={num}
                className="absolute flex flex-col justify-center"
                style={{ left: `${10 + idx * 14}%` }}
              >
                <div className="text-white text-xs font-mono">{num}</div>
              </div>
            ))}
          </div>
          
          {/* Fine grid lines */}
          <div className="absolute inset-0 flex">
            {Array.from({ length: 60 }).map((_, i) => (
              <div 
                key={i}
                className="flex-1 border-r border-[#353535]"
              />
            ))}
          </div>
        </div>
      </div>

      {/* Track Area */}
      <div className="flex-1 flex border-b border-[#2c2c2c]">
        {/* Track Header */}
        <div className="w-80 bg-[#505050] border-r border-[#3c3c3c] p-2.5 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="flex gap-1">
              <button className="w-7 h-7 flex items-center justify-center hover:bg-[#606060] rounded">
                <Plus className="w-4 h-4 text-gray-300" />
              </button>
              <button className="w-7 h-7 flex items-center justify-center hover:bg-[#606060] rounded">
                <svg width="14" height="14" viewBox="0 0 14 14" className="text-gray-300">
                  <rect x="1" y="1" width="4" height="4" stroke="currentColor" strokeWidth="1" fill="none"/>
                  <rect x="1" y="8" width="4" height="5" stroke="currentColor" strokeWidth="1" fill="none"/>
                  <rect x="8" y="1" width="5" height="4" stroke="currentColor" strokeWidth="1" fill="none"/>
                  <rect x="8" y="8" width="5" height="5" stroke="currentColor" strokeWidth="1" fill="none"/>
                </svg>
              </button>
              <button className="w-7 h-7 flex items-center justify-center bg-[#3c3c3c] hover:bg-[#4c4c4c] rounded">
                <span className="text-white text-xs font-semibold">S</span>
              </button>
            </div>
            
            <div className="flex items-center gap-2">
              <div className="w-7 h-7 bg-[#4a7dc4] rounded flex items-center justify-center shadow">
                <svg width="14" height="14" viewBox="0 0 14 14">
                  <path d="M3 2l8 5-8 5V2z" fill="white"/>
                </svg>
              </div>
              <div className="flex flex-col">
                <div className="text-white text-xs font-medium">Brit and Clean</div>
              </div>
            </div>
          </div>
          
          <div className="flex items-center gap-2">
            <button className="w-6 h-6 bg-[#3c3c3c] hover:bg-[#4c4c4c] rounded flex items-center justify-center">
              <span className="text-white text-[10px] font-semibold">M</span>
            </button>
            <button className="w-6 h-6 bg-[#3c3c3c] hover:bg-[#4c4c4c] rounded flex items-center justify-center">
              <span className="text-white text-[10px] font-semibold">S</span>
            </button>
            
            {/* Pan slider */}
            <div className="w-20 h-2 bg-[#3c3c3c] rounded-full relative ml-2">
              <div className="absolute top-1/2 -translate-y-1/2 left-1/2 w-3 h-3 bg-gray-300 rounded-full shadow cursor-pointer" />
            </div>
            
            {/* Automation icon */}
            <div className="w-10 h-6 bg-[#3c3c3c] rounded flex items-center justify-center ml-1">
              <svg width="16" height="12" viewBox="0 0 16 12" className="text-gray-500">
                <circle cx="1" cy="10" r="0.5" fill="currentColor"/>
                <circle cx="3" cy="8" r="0.5" fill="currentColor"/>
                <circle cx="5" cy="6" r="0.5" fill="currentColor"/>
                <circle cx="7" cy="4" r="0.5" fill="currentColor"/>
                <circle cx="9" cy="6" r="0.5" fill="currentColor"/>
                <circle cx="11" cy="8" r="0.5" fill="currentColor"/>
                <circle cx="13" cy="10" r="0.5" fill="currentColor"/>
                <circle cx="15" cy="10" r="0.5" fill="currentColor"/>
              </svg>
            </div>
          </div>
        </div>

        {/* Track Content with Waveform */}
        <div className="flex-1 relative bg-[#5a5a5a]">
          {/* Grid */}
          <div className="absolute inset-0 flex">
            {Array.from({ length: 60 }).map((_, i) => (
              <div 
                key={i}
                className="flex-1 border-r border-[#4a4a4a]"
              />
            ))}
          </div>
          
          {/* Audio Region - positioned around bar 3 */}
          <div className="absolute top-3 bottom-3 left-[8%] w-[15%] overflow-hidden">
            <div className="h-full bg-[#4a7dc4] rounded-sm shadow-lg flex items-center px-1">
              {/* Waveform */}
              {Array.from({ length: 80 }).map((_, i) => {
                const height = Math.abs(Math.sin(i * 0.3)) * 70 + 15;
                return (
                  <div 
                    key={i}
                    className="flex-1 bg-[#245a94] rounded-full mx-px"
                    style={{ height: `${height}%` }}
                  />
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
