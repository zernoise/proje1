export function LogicBottomPanel() {
  return (
    <div className="h-52 bg-[#4a4a4a] border-t border-[#3a3a3a]">
      {/* Plugin Header */}
      <div className="h-9 bg-[#3f3f3f] border-b border-[#353535] flex items-center justify-between px-3">
        <div className="flex items-center gap-2">
          <button className="w-6 h-6 flex items-center justify-center hover:bg-[#4f4f4f] rounded">
            <svg width="14" height="14" viewBox="0 0 14 14" className="text-gray-400">
              <circle cx="7" cy="7" r="6" stroke="currentColor" strokeWidth="1" fill="none"/>
              <path d="M7 4v3M7 10h.01" stroke="currentColor" strokeWidth="1" strokeLinecap="round"/>
            </svg>
          </button>
          <span className="text-gray-400 text-xs">Compare</span>
        </div>
        
        <div className="flex items-center gap-1">
          <button className="px-4 py-1 bg-[#4a7dc4] hover:bg-[#5a8dd4] rounded text-white text-xs font-medium">
            Controls
          </button>
          <button className="px-4 py-1 bg-[#353535] hover:bg-[#454545] rounded text-gray-300 text-xs font-medium">
            EQ
          </button>
        </div>
        
        <button className="w-6 h-6 flex items-center justify-center hover:bg-[#4f4f4f] rounded">
          <svg width="14" height="14" viewBox="0 0 14 14" className="text-gray-400">
            <path d="M2 11l3-3M5 8l-3-6M5 8l6 3M5 8l6-3" stroke="currentColor" strokeWidth="1" strokeLinecap="round"/>
          </svg>
        </button>
      </div>

      {/* Plugin Content Area */}
      <div className="flex-1 h-full flex items-center justify-center bg-[#4a4a4a]">
        <div className="text-gray-600 text-sm">Plugin interface would appear here</div>
      </div>
    </div>
  );
}
