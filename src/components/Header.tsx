import { Menu, Bell } from "lucide-react";
import { GhostButton } from "../foundation/components";

interface HeaderProps {
  onMenuClick: () => void;
}

export function Header({ onMenuClick }: HeaderProps) {
  return (
    <header className="lg:hidden sticky top-0 z-30 bg-white border-b border-gray-200 px-4 py-3 flex items-center justify-between">
      <div className="flex items-center gap-3">
        <GhostButton
          size="sm"
          onClick={onMenuClick}
          className="text-[#4A4A4A]"
        >
          <Menu size={24} />
        </GhostButton>
        <div>
          <h3 className="text-[#76A9BB]">EasyStock</h3>
        </div>
      </div>
      
      <GhostButton
        size="sm"
        className="text-[#4A4A4A] relative"
      >
        <Bell size={20} />
        <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full"></span>
      </GhostButton>
    </header>
  );
}