import { useNavigate } from "react-router-dom";
// import Chats from "../../data/chats";

function Sidebar({ isOpen, chats }) {
  const navigate = useNavigate();

  const handleChatClick = (id) => {
    navigate(`/chat/${id}`); //
  };

  const handleNewChat = () => {
    navigate("/");
  };

  return (
    <aside
      className={`overflow-hidden border-r border-gray-800 bg-[#171717] transition-all duration-300 ${
        isOpen ? "w-64" : "w-0"
      }`}
    >
      <div className="flex h-full w-64 flex-col">
        <div className="p-4">
          <button
            onClick={handleNewChat}
            className="w-full rounded-lg border border-gray-700 py-3 hover:bg-gray-800"
          >
            + New Chat
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-2">
          {chats.map((chat) => (
            <div
              key={chat.id}
              onClick={() => handleChatClick(chat.id)}
              className="cursor-pointer rounded-lg p-3 transition hover:bg-gray-800"
            >
              {chat.title}
            </div>
          ))}
        </div>
      </div>
    </aside>
  );
}

export default Sidebar;