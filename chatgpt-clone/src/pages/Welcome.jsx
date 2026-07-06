function Welcome() {
  return (
    <>
      <section className="flex flex-1 items-center justify-center overflow-y-auto">
        <div className="w-full max-w-4xl px-6 text-center">
          <h1 className="mb-4 text-4xl font-bold">Welcome to ChatGPT Clone</h1>

          <p className="text-gray-400">
            Select a conversation from the sidebar or start a new chat.
          </p>
        </div>
      </section>
    </>
  );
}

export default Welcome;