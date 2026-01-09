export function LogicChannelStrip() {
  return (
    <div className="w-44 h-full bg-[#3f3f3f] border-r border-[#2c2c2c] flex flex-col">
      {/* Header */}
      <div className="bg-[#353535] px-3 py-2 border-b border-[#2c2c2c]">
        <div className="flex items-center gap-2 mb-1">
          <svg width="8" height="8" viewBox="0 0 8 8" className="text-gray-500">
            <circle cx="4" cy="4" r="3" fill="currentColor"/>
          </svg>
          <span className="text-[11px] text-gray-400">Region: Audio Defaults</span>
        </div>
        <div className="flex items-center gap-2">
          <svg width="8" height="8" viewBox="0 0 8 8" className="text-gray-500">
            <circle cx="4" cy="4" r="3" fill="currentColor"/>
          </svg>
          <span className="text-[11px] text-gray-400">Track: Brit and Clean</span>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex border-b border-[#2c2c2c]">
        <button className="flex-1 py-2 bg-[#2c2c2c] text-gray-400 text-[11px]">
          Shapeless...
        </button>
        <button className="flex-1 py-2 bg-[#3f3f3f] text-gray-300 text-[11px] border-l border-[#2c2c2c]">
          Setting
        </button>
      </div>

      {/* Input Section */}
      <div className="p-3 border-b border-[#2c2c2c]">
        <div className="mb-1.5 flex items-center justify-between px-2 py-1 bg-[#353535] rounded text-[11px] text-gray-400">
          <span>Input 1</span>
          <svg width="10" height="10" viewBox="0 0 10 10" className="text-gray-600">
            <circle cx="5" cy="5" r="4" stroke="currentColor" strokeWidth="1" fill="none"/>
          </svg>
        </div>
        <div className="flex items-center justify-between px-2 py-1 bg-[#4a7dc4] rounded text-[11px] text-white">
          <span>Input 2</span>
          <svg width="10" height="10" viewBox="0 0 10 10" className="text-white">
            <circle cx="5" cy="5" r="4" stroke="currentColor" strokeWidth="1" fill="none"/>
          </svg>
        </div>
      </div>

      {/* Plugins */}
      <div className="flex-1 overflow-y-auto">
        <div className="px-3 py-1.5 bg-[#4a7dc4] text-white text-[11px] cursor-pointer">
          Space D
        </div>
        <div className="px-3 py-1.5 text-gray-300 text-[11px] hover:bg-[#454545] cursor-pointer">
          Channel EQ
        </div>
        <div className="px-3 py-1.5 text-gray-300 text-[11px] hover:bg-[#454545] cursor-pointer">
          Compressor
        </div>
        <div className="px-3 py-1.5 text-gray-300 text-[11px] hover:bg-[#454545] cursor-pointer">
          St. Delay
        </div>
        <div className="px-3 py-1.5 text-gray-300 text-[11px] hover:bg-[#454545] cursor-pointer">
          Limiter
        </div>
        <div className="px-3 py-1.5 text-gray-300 text-[11px] hover:bg-[#454545] cursor-pointer">
          Enveloper
        </div>
      </div>

      {/* Buses */}
      <div className="border-t border-[#2c2c2c] p-3 space-y-1.5">
        <div className="flex items-center justify-between px-2 py-1 bg-[#4a7dc4] rounded text-[11px] text-white">
          <span>Bus 1</span>
          <svg width="10" height="10" viewBox="0 0 10 10" className="text-white">
            <circle cx="5" cy="5" r="4" stroke="currentColor" strokeWidth="1" fill="none"/>
          </svg>
        </div>
        <div className="flex items-center justify-between px-2 py-1 bg-[#4a7dc4] rounded text-[11px] text-white">
          <span>Bus 2</span>
          <svg width="10" height="10" viewBox="0 0 10 10" className="text-white">
            <circle cx="5" cy="5" r="4" stroke="currentColor" strokeWidth="1" fill="none"/>
          </svg>
        </div>
      </div>

      {/* Output */}
      <div className="border-t border-[#2c2c2c] p-3">
        <div className="text-white text-[11px] mb-2">Stereo Out</div>
        <div className="flex gap-2 text-center">
          <div className="flex-1">
            <div className="text-gray-500 text-[9px] mb-1">Group</div>
            <div className="text-gray-500 text-[9px]">Read</div>
          </div>
          <div className="flex-1">
            <div className="text-gray-500 text-[9px] mb-1">Freeze</div>
            <div className="text-gray-300 text-[9px]">Read</div>
          </div>
        </div>
      </div>

      {/* Faders Area */}
      <div className="border-t border-[#2c2c2c] p-3 flex gap-3 h-64">
        {/* Left Fader - Brit and Clean */}
        <div className="flex-1 flex flex-col items-center">
          <div className="flex-1 w-full relative">
            <div className="absolute left-1/2 -translate-x-1/2 w-7 h-full bg-[#2c2c2c] rounded-full border border-[#252525]">
              {/* Scale marks */}
              <div className="absolute inset-y-2 left-1/2 -translate-x-1/2 w-full">
                {Array.from({ length: 25 }).map((_, i) => (
                  <div 
                    key={i}
                    className="absolute w-2 h-px bg-[#3c3c3c] left-1/2 -translate-x-1/2"
                    style={{ top: `${i * 4}%` }}
                  />
                ))}
              </div>
              
              {/* Fader thumb */}
              <div className="absolute top-[50%] left-1/2 -translate-x-1/2 -translate-y-1/2 w-8 h-10 bg-gradient-to-b from-[#6a6a6a] via-[#5a5a5a] to-[#4a4a4a] rounded shadow-xl border border-[#7a7a7a] cursor-pointer">
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-5 h-0.5 bg-[#8a8a8a] rounded-full" />
              </div>
              
              {/* Level indicator - orange/yellow */}
              <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-3 h-[30%] bg-gradient-to-t from-orange-500 to-yellow-400 rounded-full opacity-80" />
            </div>
          </div>
          
          <div className="mt-2 mb-1.5 bg-[#2c2c2c] px-3 py-0.5 rounded text-white text-[11px] font-mono">
            0.0
          </div>
          
          <div className="flex gap-1 mb-2">
            <button className="w-6 h-6 bg-[#2c2c2c] hover:bg-[#3c3c3c] rounded flex items-center justify-center text-white text-[10px] font-semibold">
              M
            </button>
            <button className="w-6 h-6 bg-[#2c2c2c] hover:bg-[#3c3c3c] rounded flex items-center justify-center text-white text-[10px] font-semibold">
              S
            </button>
          </div>
          
          <div className="text-gray-400 text-[9px] text-center leading-tight">
            Brit and Clean
          </div>
        </div>

        {/* Right Fader - Stereo Out */}
        <div className="flex-1 flex flex-col items-center">
          <div className="flex-1 w-full relative">
            <div className="absolute left-1/2 -translate-x-1/2 w-7 h-full bg-[#2c2c2c] rounded-full border border-[#252525]">
              {/* Scale marks */}
              <div className="absolute inset-y-2 left-1/2 -translate-x-1/2 w-full">
                {Array.from({ length: 25 }).map((_, i) => (
                  <div 
                    key={i}
                    className="absolute w-2 h-px bg-[#3c3c3c] left-1/2 -translate-x-1/2"
                    style={{ top: `${i * 4}%` }}
                  />
                ))}
              </div>
              
              {/* Fader thumb */}
              <div className="absolute top-[40%] left-1/2 -translate-x-1/2 -translate-y-1/2 w-8 h-10 bg-gradient-to-b from-[#6a6a6a] via-[#5a5a5a] to-[#4a4a4a] rounded shadow-xl border border-[#7a7a7a] cursor-pointer">
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-5 h-0.5 bg-[#8a8a8a] rounded-full" />
              </div>
            </div>
          </div>
          
          <div className="mt-2 mb-1.5 flex gap-1">
            <div className="bg-[#2c2c2c] px-2 py-0.5 rounded text-white text-[11px] font-mono">
              0.0
            </div>
            <div className="bg-[#2c2c2c] px-2 py-0.5 rounded text-orange-400 text-[11px] font-mono">
              -4.2
            </div>
          </div>
          
          <div className="flex gap-1 mb-2">
            <button className="w-6 h-6 bg-[#2c2c2c] hover:bg-[#3c3c3c] rounded flex items-center justify-center text-white text-[10px] font-semibold">
              M
            </button>
            <button className="w-6 h-6 bg-[#2c2c2c] hover:bg-[#3c3c3c] rounded flex items-center justify-center text-white text-[10px] font-semibold">
              S
            </button>
          </div>
          
          <div className="text-gray-400 text-[9px] text-center leading-tight">
            Stereo Out
          </div>
        </div>
      </div>
    </div>
  );
}
