import { LogicMacMenuBar } from "./components/LogicMacMenuBar";
import { LogicControlBar } from "./components/LogicControlBar";
import { LogicToolbar } from "./components/LogicToolbar";
import { LogicChannelStrip } from "./components/LogicChannelStrip";
import { LogicMainArea } from "./components/LogicMainArea";
import { LogicBottomPanel } from "./components/LogicBottomPanel";

export default function App() {
  return (
    <div className="size-full flex flex-col bg-[#3f3f3f] overflow-hidden">
      {/* macOS Menu Bar */}
      <LogicMacMenuBar />
      
      {/* Window Control Bar */}
      <LogicControlBar />
      
      {/* Logic Pro Toolbar */}
      <LogicToolbar />
      
      {/* Main Content */}
      <div className="flex-1 flex overflow-hidden">
        {/* Left - Channel Strip with Faders */}
        <LogicChannelStrip />
        
        {/* Center - Main Area & Bottom Panel */}
        <div className="flex-1 flex flex-col overflow-hidden">
          <LogicMainArea />
          <LogicBottomPanel />
        </div>
      </div>
    </div>
  );
}