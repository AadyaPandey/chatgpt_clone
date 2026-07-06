import Message from "./Message";

function ChatWindow({ currentChat }) {
  return (
    <section className="flex-1 overflow-y-auto">
      <div className="mx-auto w-full max-w-4xl px-6 py-8">
        { currentChat.messages.map((message) => (
          <Message key={message.id} role={message.role} text={message.text} />
        ))}
      </div>
    </section>
  );
}

export default ChatWindow;