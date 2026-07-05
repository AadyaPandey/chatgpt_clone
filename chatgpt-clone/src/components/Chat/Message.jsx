function Message({ role, text }) {
  return (
    <div
      className={`mb-6 flex ${
        role === "user" ? "justify-end" : "justify-start"
      }`}
    >
      <div
        className="max-w-2xl rounded-2xl px-4 py-3 bg-[#2f2f2f] text-white"
      >
        {text}
      </div>
    </div>
  );
}

export default Message;