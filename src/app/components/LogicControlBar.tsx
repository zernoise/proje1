import { Circle, ChevronDown } from "lucide-react";

export function LogicControlBar() {
  return (
    <div className="h-9 bg-[#3f3f3f] flex items-center px-3 gap-2 border-b border-[#2a2a2a]">
      {/* Left Buttons */}
      <button className="w-5 h-5 rounded-full bg-[#ff5f57] hover:bg-[#ff6f67]" />
      <button className="w-5 h-5 rounded-full bg-[#ffbd2e] hover:bg-[#ffcd3e]" />
      <button className="w-5 h-5 rounded-full bg-[#28ca42] hover:bg-[#38da52]" />

      {/* Title */}
      <div className="flex-1 text-center text-white text-sm">
        Untitled - Tracks
      </div>
    </div>
  );
}
