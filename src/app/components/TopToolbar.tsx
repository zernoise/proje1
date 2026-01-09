import { 
  Menu,
  Save,
  FolderOpen,
  Settings,
  Undo,
  Redo,
  Scissors,
  Copy,
  Grid3x3,
  Maximize2,
  Music2,
  Sliders
} from "lucide-react";

export function TopToolbar() {
  return (
    <div className="h-12 bg-[#1a1a1a] border-b border-[#2a2a2a] flex items-center px-3">
      {/* File Menu */}
      <div className="flex items-center gap-4 mr-6">
        <button className="p-2 hover:bg-[#2a2a2a] rounded transition-colors">
          <Menu className="w-4 h-4 text-gray-300" />
        </button>
        <div className="flex items-center gap-1">
          <button className="px-3 py-1.5 text-sm text-gray-300 hover:bg-[#2a2a2a] rounded transition-colors">
            File
          </button>
          <button className="px-3 py-1.5 text-sm text-gray-300 hover:bg-[#2a2a2a] rounded transition-colors">
            Edit
          </button>
          <button className="px-3 py-1.5 text-sm text-gray-300 hover:bg-[#2a2a2a] rounded transition-colors">
            View
          </button>
          <button className="px-3 py-1.5 text-sm text-gray-300 hover:bg-[#2a2a2a] rounded transition-colors">
            Track
          </button>
          <button className="px-3 py-1.5 text-sm text-gray-300 hover:bg-[#2a2a2a] rounded transition-colors">
            Insert
          </button>
          <button className="px-3 py-1.5 text-sm text-gray-300 hover:bg-[#2a2a2a] rounded transition-colors">
            Help
          </button>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="flex items-center gap-1 border-l border-[#2a2a2a] pl-4">
        <button 
          className="p-2 hover:bg-[#2a2a2a] rounded transition-colors"
          title="New Project"
        >
          <FolderOpen className="w-4 h-4 text-gray-400" />
        </button>
        <button 
          className="p-2 hover:bg-[#2a2a2a] rounded transition-colors"
          title="Save"
        >
          <Save className="w-4 h-4 text-gray-400" />
        </button>
        <div className="w-px h-6 bg-[#2a2a2a] mx-2" />
        <button 
          className="p-2 hover:bg-[#2a2a2a] rounded transition-colors"
          title="Undo"
        >
          <Undo className="w-4 h-4 text-gray-400" />
        </button>
        <button 
          className="p-2 hover:bg-[#2a2a2a] rounded transition-colors"
          title="Redo"
        >
          <Redo className="w-4 h-4 text-gray-400" />
        </button>
        <div className="w-px h-6 bg-[#2a2a2a] mx-2" />
        <button 
          className="p-2 hover:bg-[#2a2a2a] rounded transition-colors"
          title="Cut"
        >
          <Scissors className="w-4 h-4 text-gray-400" />
        </button>
        <button 
          className="p-2 hover:bg-[#2a2a2a] rounded transition-colors"
          title="Copy"
        >
          <Copy className="w-4 h-4 text-gray-400" />
        </button>
      </div>

      {/* Project Name */}
      <div className="flex-1 flex justify-center">
        <div className="text-sm text-gray-400">
          Untitled Project
        </div>
      </div>

      {/* View Options */}
      <div className="flex items-center gap-1 border-r border-[#2a2a2a] pr-4">
        <button 
          className="p-2 hover:bg-[#2a2a2a] rounded transition-colors"
          title="Grid"
        >
          <Grid3x3 className="w-4 h-4 text-gray-400" />
        </button>
        <button 
          className="p-2 hover:bg-[#2a2a2a] rounded transition-colors"
          title="Mixer View"
        >
          <Sliders className="w-4 h-4 text-gray-400" />
        </button>
        <button 
          className="p-2 bg-blue-600 hover:bg-blue-700 rounded transition-colors"
          title="Arrangement View"
        >
          <Music2 className="w-4 h-4 text-white" />
        </button>
        <button 
          className="p-2 hover:bg-[#2a2a2a] rounded transition-colors"
          title="Maximize"
        >
          <Maximize2 className="w-4 h-4 text-gray-400" />
        </button>
      </div>

      {/* Settings */}
      <button 
        className="p-2 hover:bg-[#2a2a2a] rounded transition-colors ml-4"
        title="Settings"
      >
        <Settings className="w-4 h-4 text-gray-400" />
      </button>
    </div>
  );
}
