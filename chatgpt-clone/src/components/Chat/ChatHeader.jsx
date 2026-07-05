import { PanelLeft } from "lucide-react";

function ChatHeader({ isOpen, setIsOpen }) {
  return (
    <header className="flex h-16 items-center border-b border-gray-800 px-4">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="rounded-lg p-2 transition-colors hover:bg-[#303030]"
      >
        <PanelLeft size={20} />
      </button>

      <h1 className="ml-3 text-lg font-medium">ChatGPT Clone</h1>
    </header>
  );
}

export default ChatHeader;