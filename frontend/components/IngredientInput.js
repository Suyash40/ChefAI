import { useState } from "react";
import { useRouter } from "next/router";
import axios from "axios";

export default function IngredientInput() {
  const [text, setText] = useState("");
  const [file, setFile] = useState(null);
  const [loading, setLoading] = useState(false);

  const router = useRouter();

  const handleSubmit = async () => {
    try {
      setLoading(true);

      let res;

      // 🖼️ IMAGE CASE
      if (file) {
        const formData = new FormData();
        formData.append("file", file);

        const extractRes = await axios.post(
          "http://localhost:8000/extract-ingredients",
          formData,
          {
            headers: {
              "Content-Type": "multipart/form-data",
            },
          }
        );

        const ingredients = extractRes.data.ingredients
          .split(",")
          .map((i) => i.trim());

        res = await axios.post(
          "http://localhost:8000/recommend-recipes",
          { ingredients }
        );
      }

      // 📝 TEXT CASE
      else {
        const ingredients = text.split(",").map((i) => i.trim());

        res = await axios.post(
          "http://localhost:8000/recommend-recipes",
          { ingredients }
        );
      }

      const formatted = res.data.documents[0].map((doc, i) => ({
        title: res.data.metadatas[0][i]?.title,
        ingredients: res.data.metadatas[0][i]?.ingredients,
        instructions: doc,
      }));

      localStorage.setItem("recipes", JSON.stringify(formatted)); router.push("/recipes");
    } catch (err) {
      console.error(err);
      alert("Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex flex-col gap-5 max-w-xl mx-auto">

      {/* TEXT INPUT */}
      <input
        className="p-4 rounded-xl bg-white border border-gray-200 shadow-sm focus:ring-2 focus:ring-orange-400 outline-none"
        placeholder="onion, tomato, potato..."
        value={text}
        onChange={(e) => setText(e.target.value)}
      />

      {/* OR Divider */}
      <div className="text-center text-gray-400">OR</div>

      {/* IMAGE INPUT */}
      <label className="cursor-pointer border-2 border-dashed border-gray-300 p-6 rounded-xl text-center hover:border-orange-400 transition">

        {!file ? (
          <p className="text-gray-500">Upload ingredient image</p>
        ) : (
          <div className="flex flex-col items-center gap-2">
            <img
              src={URL.createObjectURL(file)}
              alt="preview"
              className="w-32 h-32 object-cover rounded-lg"
            />
            <p className="text-sm text-gray-600">{file.name}</p>

            {/* 🔥 REMOVE BUTTON */}
            <button
              type="button"
              onClick={(e) => {
                e.preventDefault(); // prevent label click
                setFile(null);
              }}
              className="text-red-500 text-sm hover:underline"
            >
              Remove image
            </button>
          </div>
        )}

        <input
          type="file"
          accept="image/*"
          className="hidden"
          onChange={(e) => setFile(e.target.files[0])}
        />
      </label>

      {/* BUTTON */}
      <button
        onClick={handleSubmit}
        disabled={loading}
        className="bg-orange-500 text-white p-3 rounded-xl hover:bg-orange-600 transition disabled:opacity-50"
      >
        {loading
          ? "Processing image..."
          : file
            ? "Find Recipes from Image"
            : "Find Recipes"}
      </button>

    </div>
  );
}