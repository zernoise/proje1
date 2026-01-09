import { Volume2, TrendingUp, Waves, Settings2 } from "lucide-react";

export function Inspector() {
  return (
    <div className="w-72 h-full bg-[#151515] border-l border-[#2a2a2a] flex flex-col">
      {/* Header */}
      <div className="p-3 border-b border-[#2a2a2a]">
        <h3 className="text-sm font-semibold text-gray-300">Inspector</h3>
      </div>

      {/* Content */}
      <div className="flex-1 overflow-y-auto p-3 space-y-4">
        {/* Track Properties */}
        <div>
          <div className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2">
            Track Properties
          </div>
          <div className="space-y-2 bg-[#0a0a0a] p-3 rounded">
            <div>
              <label className="text-xs text-gray-500 block mb-1">Track Name</label>
              <input 
                type="text"
                defaultValue="Lead Vocal"
                className="w-full bg-[#1a1a1a] text-sm text-gray-300 px-2 py-1 rounded border border-[#2a2a2a] focus:border-blue-500 focus:outline-none"
              />
            </div>
            <div>
              <label className="text-xs text-gray-500 block mb-1">Track Color</label>
              <div className="flex gap-2">
                {['#3b82f6', '#10b981', '#f59e0b', '#ef4444', '#8b5cf6', '#ec4899'].map((color) => (
                  <button
                    key={color}
                    className="w-6 h-6 rounded border-2 border-transparent hover:border-white transition-colors"
                    style={{ backgroundColor: color }}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Audio Settings */}
        <div>
          <div className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2 flex items-center gap-2">
            <Volume2 className="w-3 h-3" />
            Audio
          </div>
          <div className="space-y-3 bg-[#0a0a0a] p-3 rounded">
            <div>
              <div className="flex justify-between mb-1">
                <label className="text-xs text-gray-500">Volume</label>
                <span className="text-xs text-gray-400 font-mono">-6.0 dB</span>
              </div>
              <input 
                type="range"
                min="-60"
                max="12"
                defaultValue="-6"
                className="w-full h-1 bg-[#1a1a1a] rounded-lg appearance-none cursor-pointer
                          [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:w-3 [&::-webkit-slider-thumb]:h-3 [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-blue-500
                          [&::-moz-range-thumb]:w-3 [&::-moz-range-thumb]:h-3 [&::-moz-range-thumb]:rounded-full [&::-moz-range-thumb]:bg-blue-500 [&::-moz-range-thumb]:border-0"
              />
            </div>
            <div>
              <div className="flex justify-between mb-1">
                <label className="text-xs text-gray-500">Pan</label>
                <span className="text-xs text-gray-400 font-mono">Center</span>
              </div>
              <input 
                type="range"
                min="-100"
                max="100"
                defaultValue="0"
                className="w-full h-1 bg-[#1a1a1a] rounded-lg appearance-none cursor-pointer
                          [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:w-3 [&::-webkit-slider-thumb]:h-3 [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-blue-500
                          [&::-moz-range-thumb]:w-3 [&::-moz-range-thumb]:h-3 [&::-moz-range-thumb]:rounded-full [&::-moz-range-thumb]:bg-blue-500 [&::-moz-range-thumb]:border-0"
              />
            </div>
          </div>
        </div>

        {/* Insert Effects */}
        <div>
          <div className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2 flex items-center gap-2">
            <Waves className="w-3 h-3" />
            Insert Effects
          </div>
          <div className="bg-[#0a0a0a] rounded">
            <div className="p-2 border-b border-[#1a1a1a] hover:bg-[#1a1a1a] cursor-pointer">
              <div className="text-xs text-gray-300">Channel EQ</div>
              <div className="text-[10px] text-gray-500">Equalization</div>
            </div>
            <div className="p-2 border-b border-[#1a1a1a] hover:bg-[#1a1a1a] cursor-pointer">
              <div className="text-xs text-gray-300">Compressor</div>
              <div className="text-[10px] text-gray-500">Dynamics</div>
            </div>
            <button className="w-full p-2 text-xs text-blue-400 hover:bg-[#1a1a1a] transition-colors">
              + Add Effect
            </button>
          </div>
        </div>

        {/* Send Effects */}
        <div>
          <div className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2 flex items-center gap-2">
            <TrendingUp className="w-3 h-3" />
            Sends
          </div>
          <div className="bg-[#0a0a0a] rounded">
            <div className="p-2 border-b border-[#1a1a1a]">
              <div className="flex justify-between items-center mb-1">
                <div className="text-xs text-gray-300">Reverb Bus</div>
                <span className="text-[10px] text-gray-500 font-mono">-12 dB</span>
              </div>
              <input 
                type="range"
                min="-60"
                max="0"
                defaultValue="-12"
                className="w-full h-0.5 bg-[#1a1a1a] rounded-lg appearance-none cursor-pointer
                          [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:w-2 [&::-webkit-slider-thumb]:h-2 [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-green-500
                          [&::-moz-range-thumb]:w-2 [&::-moz-range-thumb]:h-2 [&::-moz-range-thumb]:rounded-full [&::-moz-range-thumb]:bg-green-500 [&::-moz-range-thumb]:border-0"
              />
            </div>
            <button className="w-full p-2 text-xs text-blue-400 hover:bg-[#1a1a1a] transition-colors">
              + Add Send
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
