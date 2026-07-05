import { useState } from "react";
import Sidebar from "./components/Sidebar/Sidebar";
import ChatHeader from "./components/Chat/ChatHeader";
import ChatWindow from "./components/Chat/ChatWindow";
import ChatInput from "./components/Input/ChatInput";

function App() {
  const [isOpen, setIsOpen] = useState(true);
  const [conversation, setConversation] = useState(null);

  return (
    <div className="flex h-screen bg-[#212121] text-white">
      <Sidebar isOpen={isOpen} setConversation={setConversation} />

      <main className="flex flex-1 flex-col">
        <ChatHeader isOpen={isOpen} setIsOpen={setIsOpen} />
        <ChatWindow conversation={conversation} />
        <ChatInput />
      </main>
    </div>
  );
}

export default App;