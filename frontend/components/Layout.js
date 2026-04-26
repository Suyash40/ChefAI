export default function Layout({ children }) {
  return (
    <div className="min-h-screen px-6 py-6 bg-[#fdf6e3]">

      {/* Navbar */}
      <div className="flex justify-between items-center mb-10">
        <h1 className="text-2xl font-bold bg-gradient-to-r from-orange-500 to-pink-500 bg-clip-text text-transparent">
          🍳 ChefAI
        </h1>
      </div>

      <div className="max-w-6xl mx-auto">
        {children}
      </div>
    </div>
  );
}