import { useEffect, useState } from "react";
import Layout from "../components/Layout";
import RecipeCard from "../components/RecipeCard";

export default function Recipes() {
  const [recipes, setRecipes] = useState([]);

  // ✅ run only on client
  useEffect(() => {
    const data = JSON.parse(localStorage.getItem("recipes") || "[]");
    setRecipes(data);
  }, []);

  return (
    <Layout>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {Array.isArray(recipes) &&
          recipes.map((r, i) => (
            <RecipeCard key={i} recipe={r} />
          ))}
      </div>
    </Layout>
  );
}