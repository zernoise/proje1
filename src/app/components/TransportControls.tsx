import { 
  Play, 
  Pause, 
  Square, 
  SkipBack, 
  SkipForward, 
  Circle, 
  Repeat, 
  Clock 
} from "lucide-react";
import { useState } from "react";

export function TransportControls() {
  const [isPlaying, setIsPlaying] = useState(false);
  const [isRecording, setIsRecording] = useState(false);
  const [tempo, setTempo] = useState(120);

  return (
    <div className="h-16 bg-[#1a1a1a] border-t border-[#2a2a2a] flex items-center justify-between px-4">
      {/* Left - Transport Buttons */}
      <div className="flex items-center gap-2">
        <button 
          className="w-8 h-8 flex items-center justify-center hover:bg-[#2a2a2a] rounded transition-colors"
          title="Return to Zero"
        >
          <SkipBack className="w-4 h-4 text-gray-300" />
        </button>
        <button 
          className="w-8 h-8 flex items-center justify-center hover:bg-[#2a2a2a] rounded transition-colors"
          title="Fast Forward"
        >
          <SkipForward className="w-4 h-4 text-gray-300" />
        </button>
        <button 
          onClick={() => setIsPlaying(!isPlaying)}
          className="w-10 h-10 flex items-center justify-center bg-[#2563eb] hover:bg-[#3b82f6] rounded transition-colors ml-2"
          title={isPlaying ? "Pause" : "Play"}
        >
          {isPlaying ? (
            <Pause className="w-5 h-5 text-white fill-white" />
          ) : (
            <Play className="w-5 h-5 text-white fill-white" />
          )}
        </button>
        <button 
          className="w-8 h-8 flex items-center justify-center hover:bg-[#2a2a2a] rounded transition-colors"
          title="Stop"
        >
          <Square className="w-4 h-4 text-gray-300" />
        </button>
        <button 
          onClick={() => setIsRecording(!isRecording)}
          className={`w-10 h-10 flex items-center justify-center rounded transition-colors ml-2 ${
            isRecording ? 'bg-red-600 hover:bg-red-700' : 'bg-[#2a2a2a] hover:bg-[#3a3a3a]'
          }`}
          title="Record"
        >
          <Circle className={`w-5 h-5 ${isRecording ? 'text-white fill-white' : 'text-red-500 fill-red-500'}`} />
        </button>
        <button 
          className="w-8 h-8 flex items-center justify-center hover:bg-[#2a2a2a] rounded transition-colors ml-2"
          title="Loop"
        >
          <Repeat className="w-4 h-4 text-gray-400" />
        </button>
      </div>

      {/* Center - Time Display */}
      <div className="flex items-center gap-4">
        <div className="flex items-center gap-2 bg-[#0a0a0a] px-4 py-1.5 rounded">
          <Clock className="w-4 h-4 text-gray-500" />
          <div className="font-mono text-sm text-gray-300">
            00:00:00:00
          </div>
        </div>
        <div className="flex items-center gap-2 bg-[#0a0a0a] px-4 py-1.5 rounded">
          <div className="text-xs text-gray-500">BARS</div>
          <div className="font-mono text-sm text-gray-300">
            1.1.1
          </div>
        </div>
      </div>

      {/* Right - Tempo & CPU */}
      <div className="flex items-center gap-4">
        <div className="flex items-center gap-2">
          <div className="text-xs text-gray-500">BPM</div>
          <input 
            type="number" 
            value={tempo}
            onChange={(e) => setTempo(Number(e.target.value))}
            className="w-16 bg-[#0a0a0a] text-gray-300 text-sm px-2 py-1 rounded border border-[#2a2a2a] font-mono"
            min="20"
            max="999"
          />
        </div>
        <div className="flex items-center gap-2">
          <div className="text-xs text-gray-500">CPU</div>
          <div className="w-24 h-2 bg-[#0a0a0a] rounded-full overflow-hidden">
            <div className="h-full bg-gradient-to-r from-green-500 to-yellow-500 w-[35%]" />
          </div>
          <div className="text-xs text-gray-400 font-mono">35%</div>
        </div>
      </div>
    </div>
  );
}
