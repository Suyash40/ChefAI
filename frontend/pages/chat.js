import { useState, useEffect, useRef } from "react";
import Layout from "../components/Layout";
import axios from "axios";

export default function Chat() {
  const [message, setMessage] = useState("");
  const [chat, setChat] = useState([]);
  const [recipe, setRecipe] = useState(null);

  // ✅ NEW
  const [steps, setSteps] = useState([]);
  const [stepIndex, setStepIndex] = useState(0);

  const chatEndRef = useRef(null);

  // ✅ Load recipe + steps + start chat
  useEffect(() => {
    const init = async () => {
      const storedRecipe = JSON.parse(localStorage.getItem("selectedRecipe"));
      const systemPrompt = localStorage.getItem("systemPrompt");

      setRecipe(storedRecipe);

      // ✅ FIXED STEP PARSING
      if (storedRecipe?.instructions) {
        let raw = storedRecipe.instructions;

        // case 1: already array
        if (Array.isArray(raw)) {
          console.log("ARRAY STEPS:", raw);
          setSteps(raw);
        } else {
          // case 2: string
          const parsedSteps = raw
            .split(/###|\n|- /)   // 🔥 handles headings, new lines, bullets
            .map((s) => s.trim())
            .filter((s) => s.length > 25);

          console.log("STRING STEPS:", parsedSteps);

          setSteps(parsedSteps);
        }
      }

      if (!systemPrompt) return;

      try {
        const res = await axios.post("http://127.0.0.1:8000/chat", {
          session_id: "user1",
          system_prompt: systemPrompt,
          message: "Start with step-by-step instructions",
        });

        setChat([
          {
            user: null,
            bot: res.data.response,
          },
        ]);
      } catch (err) {
        console.error(err);
      }
    };

    init();
  }, []);

  // ✅ auto scroll
  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [chat]);

  const sendMessage = async () => {
    if (!message.trim()) return;

    const systemPrompt = localStorage.getItem("systemPrompt");

    try {
      const res = await axios.post("http://127.0.0.1:8000/chat", {
        session_id: "user1",
        system_prompt: systemPrompt,
        message,
      });

      setChat((prev) => [
        ...prev,
        { user: message, bot: res.data.response },
      ]);

      setMessage("");
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <Layout>
      {/* ✅ Recipe Header */}
      {recipe && (
        <div className="bg-white p-4 rounded-xl shadow mb-6">
          <h2 className="text-xl font-bold text-gray-800">
            {recipe.title}
          </h2>
          <p className="text-gray-500 text-sm mt-1">
            {recipe.ingredients?.join(", ")}
          </p>
        </div>
      )}

      {/* ✅ STEP FLOW (NEW) */}
      {steps.length > 0 && (
        <div className="bg-white p-5 rounded-2xl shadow-md mb-6 border border-gray-100">

          <div className="flex justify-between items-center mb-3">
            <h3 className="text-lg font-semibold text-gray-800">
              Step {stepIndex + 1}
            </h3>

            <span className="text-sm text-gray-400">
              {stepIndex + 1}/{steps.length}
            </span>
          </div>

          <p className="text-gray-600 leading-relaxed whitespace-pre-line">
            {steps[stepIndex]}
          </p>

          <div className="flex justify-end mt-4">
            <button
              onClick={() =>
                setStepIndex((prev) =>
                  Math.min(prev + 1, steps.length - 1)
                )
              }
              disabled={stepIndex === steps.length - 1}
              className="bg-gradient-to-r from-orange-500 to-orange-600 text-white px-5 py-2 rounded-lg shadow hover:scale-105 transition disabled:opacity-40"
            >
              {stepIndex === steps.length - 1 ? "Done ✅" : "Next Step →"}
            </button>
          </div>

        </div>
      )}

      {/* ✅ Chat Window */}
      <div className="flex flex-col gap-3 mb-6 h-[400px] overflow-y-auto px-2">
        {chat.map((c, i) => (
          <div key={i} className="flex flex-col gap-1">

            {/* USER MESSAGE */}
            {c.user && (
              <div className="self-end bg-gradient-to-r from-orange-500 to-orange-600 text-white px-4 py-2 rounded-2xl max-w-xs shadow">
                {c.user}
              </div>
            )}

            {/* BOT MESSAGE */}
            <div className="self-start bg-white shadow-md px-4 py-3 rounded-2xl mt-1 max-w-xs whitespace-pre-line border border-gray-100">
              {c.bot}
            </div>

          </div>
        ))}

        <div ref={chatEndRef} />
      </div>

      {/* ✅ Input */}
      <div className="flex gap-2">
        <input
          className="flex-1 p-3 bg-white rounded-xl border"
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Ask something about the recipe..."
          onKeyDown={(e) => e.key === "Enter" && sendMessage()}
        />

        <button
          onClick={sendMessage}
          className="bg-orange-500 text-white px-5 rounded-xl hover:bg-orange-600 transition"
        >
          Send
        </button>
      </div>
    </Layout>
  );
}