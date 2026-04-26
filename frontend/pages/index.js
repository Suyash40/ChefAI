import Layout from "../components/Layout";
import IngredientInput from "../components/IngredientInput";

export default function Home() {
  return (
    <Layout>
      <div className="flex flex-col items-center justify-center text-center mt-20">

        {/* Hero Section */}
        <h1 className="text-5xl font-bold bg-gradient-to-r from-orange-500 to-pink-500 bg-clip-text text-transparent">
          Cook smarter with AI 🍳
        </h1>

        <p className="text-gray-500 mt-4 max-w-xl">
          Turn your everyday ingredients into delicious recipes instantly.
        </p>

        {/* Input */}
        <div className="mt-10 w-full max-w-xl">
          <IngredientInput />
        </div>

      </div>
    </Layout>
  );
}