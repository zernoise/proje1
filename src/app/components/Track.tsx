import { Volume2, Mic, MoreHorizontal, Circle } from "lucide-react";

interface TrackProps {
  name: string;
  type: 'audio' | 'instrument' | 'midi';
  color: string;
  muted?: boolean;
  solo?: boolean;
  armed?: boolean;
  volume?: number;
  clips?: Array<{
    start: number;
    duration: number;
    name: string;
  }>;
}

export function Track({ 
  name, 
  type, 
  color, 
  muted = false, 
  solo = false,
  armed = false,
  volume = 0,
  clips = []
}: TrackProps) {
  return (
    <div className="h-20 flex border-b border-[#2a2a2a] group hover:bg-[#1a1a1a]">
      {/* Track Header */}
      <div className="w-64 flex flex-col border-r border-[#2a2a2a] bg-[#151515] px-3 py-2">
        <div className="flex items-center justify-between mb-2">
          <div className="flex items-center gap-2 flex-1">
            <div 
              className="w-1 h-12 rounded-full"
              style={{ backgroundColor: color }}
            />
            <div className="flex flex-col flex-1 min-w-0">
              <div className="text-xs text-gray-400 uppercase tracking-wider">
                {type}
              </div>
              <div className="text-sm text-gray-200 truncate">{name}</div>
            </div>
          </div>
          <button className="p-1 hover:bg-[#2a2a2a] rounded opacity-0 group-hover:opacity-100 transition-opacity">
            <MoreHorizontal className="w-4 h-4 text-gray-400" />
          </button>
        </div>
        <div className="flex items-center gap-2">
          <button 
            className={`px-2 py-0.5 text-xs rounded ${
              muted ? 'bg-yellow-600 text-white' : 'bg-[#2a2a2a] text-gray-400 hover:text-gray-200'
            }`}
          >
            M
          </button>
          <button 
            className={`px-2 py-0.5 text-xs rounded ${
              solo ? 'bg-blue-600 text-white' : 'bg-[#2a2a2a] text-gray-400 hover:text-gray-200'
            }`}
          >
            S
          </button>
          <button 
            className={`p-1 rounded ${
              armed ? 'bg-red-600' : 'bg-[#2a2a2a] hover:bg-[#3a3a3a]'
            }`}
          >
            <Circle className={`w-3 h-3 ${armed ? 'text-white fill-white' : 'text-gray-400'}`} />
          </button>
          <div className="flex items-center gap-1 ml-auto">
            <Volume2 className="w-3 h-3 text-gray-500" />
            <div className="text-xs text-gray-400 font-mono w-8 text-right">{volume}dB</div>
          </div>
        </div>
      </div>

      {/* Track Timeline */}
      <div className="flex-1 relative bg-[#0f0f0f]">
        <div className="absolute inset-0 flex items-center">
          {clips.map((clip, idx) => (
            <div
              key={idx}
              className="absolute h-14 rounded overflow-hidden cursor-pointer hover:brightness-110 transition-all"
              style={{
                left: `${clip.start}px`,
                width: `${clip.duration}px`,
                backgroundColor: color,
                opacity: 0.8
              }}
            >
              <div className="h-full p-2 flex flex-col justify-between">
                <div className="text-xs text-white font-medium truncate">{clip.name}</div>
                <div className="h-8 flex items-end gap-0.5">
                  {Array.from({ length: 40 }).map((_, i) => (
                    <div 
                      key={i}
                      className="flex-1 bg-black/30 rounded-sm"
                      style={{ height: `${Math.random() * 100}%` }}
                    />
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
        {/* Grid lines */}
        <div className="absolute inset-0 pointer-events-none">
          {Array.from({ length: 32 }).map((_, i) => (
            <div
              key={i}
              className="absolute top-0 bottom-0 w-px bg-[#1a1a1a]"
              style={{ left: `${i * 100}px` }}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
