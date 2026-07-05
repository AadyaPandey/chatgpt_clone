import Message from "./Message";

function ChatWindow({ conversation }) {
  if (!conversation) {
    return (
      <section className="flex flex-1 items-center justify-center">
        <div className="text-center">
          <h1 className="text-4xl font-bold text-white">Welcome!!</h1>
          <p className="mt-3 text-gray-400">
            Select a conversation from the sidebar or start a new chat.
          </p>
        </div>
      </section>
    );
  }
  return (
    <section className="flex-1 overflow-y-auto">
      <div className="mx-auto w-full max-w-4xl px-6 py-8">
        {conversation && conversation.messages.map((message) => (
          <Message key={message.id} role={message.role} text={message.text} />
        ))}
      </div>
    </section>
  );
}

export default ChatWindow;