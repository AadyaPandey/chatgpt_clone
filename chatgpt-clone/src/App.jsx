import { useEffect, useState } from "react";
import ChatPage from "./Pages/ChatPage";
import { Routes, Route } from "react-router-dom";
import Sidebar from "./components/Sidebar/Sidebar";
import Welcome from "./Pages/Welcome";
import ChatHeader from "./components/Chat/ChatHeader";
import { getTitles } from "./Services/ChatApi";
// import ChatInput from "./components/Input/ChatInput";
// import Chats from "./data/chats.js";
function App() {
  const [isOpen, setIsOpen] = useState(true);
  //get all title and pass it to sidebar
  const [chats, setChats] = useState([]);

  useEffect(() => {
    async function loadTitles() {
      try {
        const data = await getTitles();
        setChats(data);
      } catch (err) {
        console.error(err);
      }
    }

    loadTitles();
  }, []);

  return (
    <div className="flex h-screen bg-[#212121] text-white">
      <Sidebar isOpen={isOpen} chats={chats} />
      <main className="flex flex-1 flex-col">
        <ChatHeader isOpen={isOpen} setIsOpen={setIsOpen} />
        <Routes>
          <Route path="/" element={<Welcome />} />

          <Route
            path="/chat/:id" //this is a dynamic route
            element={<ChatPage isOpen={isOpen} setIsOpen={setIsOpen} />}
          />
        </Routes>
      </main>
    </div>
  );
}
export default App;