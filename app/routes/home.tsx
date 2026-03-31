import type { Route } from "./+types/home";
import { useQuery, useMutation } from "convex/react";
import { api } from "../../convex/_generated/api";
import { useState } from "react";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "Convex Test" },
    { name: "description", content: "Testing Convex read/write" },
  ];
}

export default function Home() {
  const messages = useQuery(api.messages.list);
  const sendMessage = useMutation(api.messages.send);
  const [text, setText] = useState("");
  const [author, setAuthor] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!text.trim() || !author.trim()) return;
    await sendMessage({ text: text.trim(), author: author.trim() });
    setText("");
  };

  return (
    <div className="max-w-md mx-auto p-8">
      <h1 className="text-2xl font-bold mb-6">Convex Test</h1>

      <form onSubmit={handleSubmit} className="space-y-3 mb-8">
        <input
          type="text"
          placeholder="Your name"
          value={author}
          onChange={(e) => setAuthor(e.target.value)}
          className="w-full px-3 py-2 border border-input rounded-md bg-background"
        />
        <input
          type="text"
          placeholder="Type a message..."
          value={text}
          onChange={(e) => setText(e.target.value)}
          className="w-full px-3 py-2 border border-input rounded-md bg-background"
        />
        <button
          type="submit"
          className="w-full px-4 py-2 bg-primary text-primary-foreground rounded-md hover:opacity-90"
        >
          Send
        </button>
      </form>

      {messages === undefined ? (
        <p className="text-muted-foreground">Loading...</p>
      ) : messages.length === 0 ? (
        <p className="text-muted-foreground">No messages yet. Send one!</p>
      ) : (
        <ul className="space-y-2 list-none p-0">
          {messages.map((msg) => (
            <li key={msg._id} className="p-3 border border-border rounded-md">
              <span className="font-medium">{msg.author}:</span> {msg.text}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
