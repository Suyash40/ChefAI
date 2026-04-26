import { useState } from "react";
import { chatAPI } from "../lib/api";

export default function ChatBox() {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");

  const systemPrompt = localStorage.getItem("systemPrompt");

  const sendMessage = async () => {
    const res = await chatAPI({
      session_id: "user1",
      system_prompt: systemPrompt,
      message: input,
    });

    setMessages(prev => [
      ...prev,
      { role: "user", text: input },
      { role: "bot", text: res.data.response }
    ]);

    setInput("");
  };

  return (
    <div className="flex flex-col gap-4 max-w-xl mx-auto">
      <div className="h-96 overflow-y-auto bg-[#fffaf0] p-4 rounded-xl">
        {messages.map((m, i) => (
          <div key={i} className={m.role === "user" ? "text-right" : ""}>
            <p>{m.text}</p>
          </div>
        ))}
      </div>

      <div className="flex gap-2">
        <input
          className="flex-1 p-2 border rounded"
          value={input}
          onChange={(e) => setInput(e.target.value)}
        />
        <button onClick={sendMessage}>Send</button>
      </div>
    </div>
  );
}