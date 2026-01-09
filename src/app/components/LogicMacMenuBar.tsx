import { Apple, Bluetooth, Wifi, Battery, Search } from "lucide-react";

export function LogicMacMenuBar() {
  return (
    <div className="h-6 bg-[#e8e8e8] flex items-center justify-between px-3 text-[13px] select-none">
      {/* Left - App Menus */}
      <div className="flex items-center gap-5">
        <Apple className="w-4 h-4" />
        <span className="font-semibold">Logic Pro X</span>
        <span className="cursor-pointer hover:bg-[#d8d8d8] px-2 py-0.5 rounded">File</span>
        <span className="cursor-pointer hover:bg-[#d8d8d8] px-2 py-0.5 rounded">Edit</span>
        <span className="cursor-pointer hover:bg-[#d8d8d8] px-2 py-0.5 rounded">Track</span>
        <span className="cursor-pointer hover:bg-[#d8d8d8] px-2 py-0.5 rounded">Navigate</span>
        <span className="cursor-pointer hover:bg-[#d8d8d8] px-2 py-0.5 rounded">Record</span>
        <span className="cursor-pointer hover:bg-[#d8d8d8] px-2 py-0.5 rounded">Mix</span>
        <span className="cursor-pointer hover:bg-[#d8d8d8] px-2 py-0.5 rounded">View</span>
        <span className="cursor-pointer hover:bg-[#d8d8d8] px-2 py-0.5 rounded">Window</span>
        <span className="cursor-pointer hover:bg-[#d8d8d8] px-2 py-0.5 rounded">Help</span>
      </div>

      {/* Right - System Icons */}
      <div className="flex items-center gap-3 text-xs">
        <Bluetooth className="w-3.5 h-3.5" />
        <Wifi className="w-3.5 h-3.5" />
        <span>100%</span>
        <Battery className="w-4 h-4" />
        <span>Thu 17:16</span>
        <Search className="w-3.5 h-3.5" />
      </div>
    </div>
  );
}
