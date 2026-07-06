const API = "http://localhost:8000/api";

export async function getChats() {
  const res = await fetch(`${API}/chats`);
  return await res.json();
}

export async function getChatById(id) {
  const res = await fetch(`${API}/chats/${id}`);
  return await res.json();
}

export async function getTitles() {
  const res = await fetch(`${API}/title`);

  if (!res.ok) {
    throw new Error("Failed to fetch titles");
  }

  return await res.json();
}

export async function createChat() {
  const res = await fetch(`${API}/chats`, {
    method: "POST",
  });

  return await res.json();
}

export async function sendMessage(chatId, text) {
  const res = await fetch(`${API}/chats/${chatId}/messages`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ text }),
  });

  return await res.json();
}