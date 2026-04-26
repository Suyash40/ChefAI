import { useRouter } from "next/router";
import Image from "next/image";
import axios from "axios";

export default function RecipeCard({ recipe }) {
  const router = useRouter();

  const handleClick = async () => {
    try {
      const res = await axios.post(
        "http://127.0.0.1:8000/select-recipe",
        recipe
      );

      localStorage.setItem("systemPrompt", res.data.system_prompt);
      router.push("/chat");
    } catch (err) {
      console.error(err);
      alert("Failed to select recipe");
    }
  };

  // 🔥 fallback static food images (reliable)
  const fallbackImages = [
    "https://images.unsplash.com/photo-1504674900247-0877df9cc836",
    "https://images.unsplash.com/photo-1546069901-ba9599a7e63c",
    "https://images.unsplash.com/photo-1498837167922-ddd27525d352",
    "https://images.unsplash.com/photo-1551782450-a2132b4ba21d",
  ];

  // pick image based on index (stable variation)
  const image =
    fallbackImages[
      Math.abs(recipe.title?.length || 0) % fallbackImages.length
    ];

  return (
    <div
      onClick={handleClick}
      className="bg-white rounded-2xl shadow-md hover:shadow-xl p-5 cursor-pointer hover:-translate-y-1 transition duration-300"
    >
      <Image
        src={`${image}?w=400&h=200&fit=crop`}
        alt={recipe.title || "Recipe image"}
        width={400}
        height={200}
        loading="eager"
        className="rounded-xl mb-4 object-cover w-full h-40"
      />

      <h2 className="text-xl font-semibold text-gray-800">
        {recipe.title}
      </h2>

      <p className="text-gray-500 text-sm mt-2">
        {recipe.ingredients?.slice(0, 3).join(", ")}...
      </p>
    </div>
  );
}