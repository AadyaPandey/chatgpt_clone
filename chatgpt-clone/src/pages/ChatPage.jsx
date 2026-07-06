import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
//import Chats from "../data/chats";

import ChatWindow from "../components/Chat/ChatWindow";
import ChatInput from "../components/Input/ChatInput";

import { getChatById } from "../Services/ChatApi";

function ChatPage() {
  const { id } = useParams(); //this is used to get info from your url

  const [currentChat, setCurrentChat] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadChat() {
      try {
        const chat = await getChatById(id);
        console.log(chat);
        setCurrentChat(chat);
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    }

    loadChat();
  }, [id]);

  if (loading) {
    return (
      <div className="flex flex-1 items-center justify-center text-gray-400">
        Loading...
      </div>
    );
  }

  if (!currentChat) {
    return (
      <div className="flex flex-1 items-center justify-center text-gray-400">
        Chat not found
      </div>
    );
  }

  return (
    <>
      <ChatWindow currentChat={currentChat} />
      <ChatInput currentChat={currentChat} />
    </>
  );
}

export default ChatPage;