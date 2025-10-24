import { useState } from "react";
import { Search } from "lucide-react";
import { Input } from "@/components/ui/input";

export default function Home() {
  const [searchQuery, setSearchQuery] = useState("");

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      window.location.href = `https://www.google.com/search?q=${encodeURIComponent(searchQuery)}`;
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-black text-white">
      <div className="flex-1 flex flex-col items-center justify-center px-4">
        <div className="w-full max-w-2xl space-y-8">
          <h1 className="text-6xl font-bold text-white text-center">
            TetSearch
          </h1>

          <form onSubmit={handleSearch}>
            <div className="relative">
              <Search className="absolute left-4 top-3.5 h-5 w-5 text-gray-400" />
              <Input
                type="search"
                placeholder="Buscar en Google"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full h-12 pl-12 pr-4 text-base rounded-full bg-white text-black border-none shadow-lg"
                autoFocus
              />
            </div>
          </form>

          <div className="flex justify-center gap-8 pt-4">
            <a
              href="https://replit.com"
              className="flex flex-col items-center gap-2 hover:opacity-80"
            >
              <div className="w-16 h-16 rounded-xl bg-white flex items-center justify-center">
                <span className="text-2xl">🔧</span>
              </div>
              <span className="text-sm text-gray-300">Replit</span>
            </a>

            <a
              href="https://github.com"
              className="flex flex-col items-center gap-2 hover:opacity-80"
            >
              <div className="w-16 h-16 rounded-xl bg-white flex items-center justify-center">
                <span className="text-2xl">💻</span>
              </div>
              <span className="text-sm text-gray-300">GitHub</span>
            </a>

            <a
              href="instagram://user?username=a_augusto17"
              onClick={(e) => {
                e.preventDefault();
                window.location.href = "instagram://user?username=a_augusto17";
                setTimeout(() => {
                  window.location.href = "https://www.instagram.com/a_augusto17";
                }, 1000);
              }}
              className="flex flex-col items-center gap-2 hover:opacity-80"
            >
              <div className="w-16 h-16 rounded-xl bg-white flex items-center justify-center">
                <span className="text-2xl">📸</span>
              </div>
              <span className="text-sm text-gray-300">Instagram</span>
            </a>
          </div>
        </div>
      </div>

      <footer className="pb-4 text-center">
        <p className="text-sm text-gray-500">
          Creado por{" "}
          <a
            href="instagram://user?username=a_augusto17"
            onClick={(e) => {
              e.preventDefault();
              window.location.href = "instagram://user?username=a_augusto17";
              setTimeout(() => {
                window.location.href = "https://www.instagram.com/a_augusto17";
              }, 1000);
            }}
            className="text-white hover:underline"
          >
            @a_augusto17
          </a>
        </p>
      </footer>
    </div>
  );
}