from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel

app = FastAPI(title="ChatGPT Clone Backend")

# -----------------------------
# CORS
# -----------------------------
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# -----------------------------
# Request Model
# -----------------------------
class MessageRequest(BaseModel):
    text: str


# -----------------------------
# Dummy Database
# -----------------------------
chats = [
    {
        "id": 1,
        "title": "Learning React",
        "messages": [
            {
                "id": 1,
                "role": "assistant",
                "text": "Welcome to React!",
            }
        ],
    },
    {
        "id": 2,
        "title": "Build ChatGPT Clone",
        "messages": [
            {
                "id": 1,
                "role": "assistant",
                "text": "Let's build a ChatGPT clone.",
            }
        ],
    },
    {
        "id": 3,
        "title": "FastAPI Backend",
        "messages": [
            {
                "id": 1,
                "role": "assistant",
                "text": "Ask me anything about FastAPI.",
            }
        ],
    },
]


# -----------------------------
# Routes
# -----------------------------
@app.get("/")
def root():
    return {"message": "Backend Running 🚀"}


@app.get("/api/chats")
def get_chats():
    return [
        {
            "id": chat["id"],
            "title": chat["title"],
        }
        for chat in chats
    ]

@app.get("/api/title")
def get_chat_titles():
    return [
        {
            "id": chat["id"],
            "title": chat["title"],
        }
        for chat in chats
    ]



@app.get("/api/chats/{chat_id}")
def get_chat(chat_id: int):
    for chat in chats:
        if chat["id"] == chat_id:
            return chat

    raise HTTPException(status_code=404, detail="Chat not found")


@app.post("/api/chats")
def create_chat():
    new_chat = {
        "id": len(chats) + 1,
        "title": f"New Chat {len(chats) + 1}",
        "messages": [],
    }

    chats.append(new_chat)

    return new_chat


@app.post("/api/chats/{chat_id}/messages")
def send_message(chat_id: int, body: MessageRequest):
    for chat in chats:
        if chat["id"] == chat_id:

            user_message = {
                "id": len(chat["messages"]) + 1,
                "role": "user",
                "text": body.text,
            }

            chat["messages"].append(user_message)

            ai_message = {
                "id": len(chat["messages"]) + 1,
                "role": "assistant",
                "text": f"Dummy AI Reply to: {body.text}",
            }

            chat["messages"].append(ai_message)

            return chat

    raise HTTPException(status_code=404, detail="Chat not found")