function ChatInput() {
  return (
    <div className="border-t border-gray-800 p-4">
      <div className="mx-auto flex max-w-4xl items-center rounded-xl bg-[#2f2f2f] p-2">
        <input
          type="text"
          placeholder="Message ChatGPT..."
          className="flex-1 bg-transparent px-3 py-2 outline-none"
        />

        <button className="rounded-lg bg-white px-4 py-2 text-black">
          Send
        </button>
      </div>
    </div>
  );
}

export default ChatInput;