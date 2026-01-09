import { Volume2, Circle, MoreVertical } from "lucide-react";

interface MixerChannelProps {
  name: string;
  color: string;
  volume: number;
  pan: number;
  muted?: boolean;
  solo?: boolean;
  level?: number;
}

export function MixerChannel({ 
  name, 
  color, 
  volume, 
  pan, 
  muted = false,
  solo = false,
  level = 0.6
}: MixerChannelProps) {
  return (
    <div className="w-20 h-full bg-[#1a1a1a] border-r border-[#2a2a2a] flex flex-col">
      {/* Meter */}
      <div className="flex-1 p-2 flex justify-center items-end">
        <div className="w-8 h-full bg-[#0a0a0a] rounded-sm overflow-hidden relative">
          <div 
            className="absolute bottom-0 w-full bg-gradient-to-t from-green-500 via-yellow-500 to-red-500 transition-all duration-100"
            style={{ height: `${level * 100}%` }}
          />
          {/* dB markers */}
          <div className="absolute inset-0">
            {[0, 0.25, 0.5, 0.75, 1].map((pos) => (
              <div 
                key={pos}
                className="absolute w-full h-px bg-[#2a2a2a]"
                style={{ top: `${pos * 100}%` }}
              />
            ))}
          </div>
        </div>
      </div>

      {/* Fader */}
      <div className="h-32 p-2 flex justify-center">
        <div className="relative w-8">
          <input
            type="range"
            min="-60"
            max="12"
            value={volume}
            orient="vertical"
            className="absolute inset-0 w-full h-full appearance-none bg-transparent cursor-pointer [writing-mode:bt-lr] [-webkit-appearance:slider-vertical]
                       [&::-webkit-slider-track]:w-2 [&::-webkit-slider-track]:bg-[#0a0a0a] [&::-webkit-slider-track]:rounded-full
                       [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:w-8 [&::-webkit-slider-thumb]:h-3 [&::-webkit-slider-thumb]:rounded [&::-webkit-slider-thumb]:bg-[#3a3a3a] [&::-webkit-slider-thumb]:border [&::-webkit-slider-thumb]:border-[#4a4a4a]
                       [&::-moz-range-track]:w-2 [&::-moz-range-track]:bg-[#0a0a0a] [&::-moz-range-track]:rounded-full
                       [&::-moz-range-thumb]:w-8 [&::-moz-range-thumb]:h-3 [&::-moz-range-thumb]:rounded [&::-moz-range-thumb]:bg-[#3a3a3a] [&::-moz-range-thumb]:border-0"
          />
        </div>
      </div>

      {/* Pan Knob */}
      <div className="h-16 p-2 flex flex-col items-center gap-1">
        <div className="w-10 h-10 rounded-full bg-[#0a0a0a] relative flex items-center justify-center border border-[#2a2a2a]">
          <div 
            className="absolute w-0.5 h-4 bg-blue-500 rounded-full origin-bottom"
            style={{ 
              transform: `rotate(${pan * 135}deg)`,
              top: '8px'
            }}
          />
          <div className="text-[9px] text-gray-500 font-mono mt-2">
            {pan === 0 ? 'C' : pan > 0 ? `R${Math.abs(pan)}` : `L${Math.abs(pan)}`}
          </div>
        </div>
      </div>

      {/* Controls */}
      <div className="p-2 space-y-1">
        <button 
          className={`w-full px-2 py-1 text-xs rounded ${
            muted ? 'bg-yellow-600 text-white' : 'bg-[#2a2a2a] text-gray-400 hover:text-gray-200'
          }`}
        >
          M
        </button>
        <button 
          className={`w-full px-2 py-1 text-xs rounded ${
            solo ? 'bg-blue-600 text-white' : 'bg-[#2a2a2a] text-gray-400 hover:text-gray-200'
          }`}
        >
          S
        </button>
      </div>

      {/* Track Info */}
      <div className="p-2 border-t border-[#2a2a2a]">
        <div 
          className="w-1 h-1 rounded-full mx-auto mb-1"
          style={{ backgroundColor: color }}
        />
        <div className="text-[10px] text-gray-400 text-center truncate">{name}</div>
        <div className="text-[9px] text-gray-600 text-center font-mono">{volume}dB</div>
      </div>
    </div>
  );
}
