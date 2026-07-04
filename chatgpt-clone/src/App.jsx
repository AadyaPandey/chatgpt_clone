import Sidebar from "./components/Sidebar/Sidebar";
import ChatWindow from "./components/Chat/ChatWindow";
import ChatInput from "./components/Input/ChatInput";

function App() {
  return (
    <div className="flex h-screen bg-gray-900 text-white">
      <Sidebar />

      <div className="flex flex-1 flex-col">
        <ChatWindow />
        <ChatInput />
      </div>
    </div>
  );
}

export default App;