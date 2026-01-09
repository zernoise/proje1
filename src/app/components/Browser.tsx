import { 
  Search, 
  Folder, 
  Music, 
  Mic2, 
  Waveform,
  ChevronRight,
  ChevronDown
} from "lucide-react";
import { useState } from "react";

interface BrowserItem {
  name: string;
  type: 'folder' | 'audio' | 'instrument' | 'loop';
  children?: BrowserItem[];
}

const browserData: BrowserItem[] = [
  {
    name: "Instruments",
    type: "folder",
    children: [
      { name: "Drums", type: "folder" },
      { name: "Synthesizers", type: "folder" },
      { name: "Pianos", type: "folder" },
    ]
  },
  {
    name: "Audio Files",
    type: "folder",
    children: [
      { name: "Vocal Recording.wav", type: "audio" },
      { name: "Guitar Solo.wav", type: "audio" },
    ]
  },
  {
    name: "Loops",
    type: "folder",
    children: [
      { name: "Drum Loop 120 BPM", type: "loop" },
      { name: "Bass Loop", type: "loop" },
    ]
  },
  {
    name: "Effects",
    type: "folder",
    children: [
      { name: "Reverb", type: "folder" },
      { name: "Delay", type: "folder" },
      { name: "Compression", type: "folder" },
    ]
  }
];

function BrowserItemComponent({ item, level = 0 }: { item: BrowserItem; level?: number }) {
  const [isOpen, setIsOpen] = useState(level === 0);

  const getIcon = () => {
    switch (item.type) {
      case 'folder':
        return <Folder className="w-4 h-4 text-blue-400" />;
      case 'audio':
        return <Waveform className="w-4 h-4 text-green-400" />;
      case 'instrument':
        return <Music className="w-4 h-4 text-purple-400" />;
      case 'loop':
        return <Mic2 className="w-4 h-4 text-orange-400" />;
    }
  };

  return (
    <div>
      <div 
        className="flex items-center gap-2 px-2 py-1.5 hover:bg-[#2a2a2a] cursor-pointer group"
        style={{ paddingLeft: `${level * 12 + 8}px` }}
        onClick={() => item.children && setIsOpen(!isOpen)}
      >
        {item.children && (
          isOpen ? 
            <ChevronDown className="w-3 h-3 text-gray-500" /> : 
            <ChevronRight className="w-3 h-3 text-gray-500" />
        )}
        {!item.children && <div className="w-3" />}
        {getIcon()}
        <span className="text-sm text-gray-300 flex-1">{item.name}</span>
      </div>
      {item.children && isOpen && (
        <div>
          {item.children.map((child, idx) => (
            <BrowserItemComponent key={idx} item={child} level={level + 1} />
          ))}
        </div>
      )}
    </div>
  );
}

export function Browser() {
  const [searchQuery, setSearchQuery] = useState("");

  return (
    <div className="w-64 h-full bg-[#151515] border-r border-[#2a2a2a] flex flex-col">
      {/* Header */}
      <div className="p-3 border-b border-[#2a2a2a]">
        <h3 className="text-sm font-semibold text-gray-300 mb-2">Browser</h3>
        <div className="relative">
          <Search className="absolute left-2 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" />
          <input 
            type="text"
            placeholder="Search..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-[#0a0a0a] text-sm text-gray-300 pl-8 pr-3 py-1.5 rounded border border-[#2a2a2a] focus:border-blue-500 focus:outline-none"
          />
        </div>
      </div>

      {/* Browser Content */}
      <div className="flex-1 overflow-y-auto">
        {browserData.map((item, idx) => (
          <BrowserItemComponent key={idx} item={item} />
        ))}
      </div>
    </div>
  );
}
