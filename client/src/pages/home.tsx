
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

  const shortcuts = [
    {
      name: "Replit",
      url: "https://replit.com",
      icon: "https://replit.com/public/images/logo-small.png",
    },
    {
      name: "GitHub",
      url: "https://github.com",
      icon: "https://github.githubassets.com/favicons/favicon.svg",
    },
    {
      name: "Instagram",
      url: "instagram://user?username=a_augusto17",
      fallbackUrl: "https://www.instagram.com/a_augusto17?igsh=eWIxbHZlNTRiamFy",
      icon: "https://static.cdninstagram.com/rsrc.php/v3/yt/r/30PrGfR3xhB.png",
    },
  ];

  const handleShortcutClick = (e: React.MouseEvent, shortcut: typeof shortcuts[0]) => {
    if (shortcut.name === "Instagram") {
      e.preventDefault();
      window.location.href = shortcut.url;
      setTimeout(() => {
        if (shortcut.fallbackUrl) {
          window.location.href = shortcut.fallbackUrl;
        }
      }, 1000);
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-black text-white">
      <div className="flex-1 flex flex-col items-center justify-center px-4">
        <div className="w-full max-w-2xl space-y-12">
          <div className="text-center space-y-4">
            <h1 className="text-7xl font-bold text-white tracking-tight">
              Search
            </h1>
          </div>

          <form onSubmit={handleSearch} className="w-full">
            <div className="relative flex items-center">
              <Search className="absolute left-5 h-5 w-5 text-gray-400" />
              <Input
                type="search"
                placeholder="Buscar en Google o escribir URL"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full h-12 pl-14 pr-4 text-base rounded-full bg-white text-black border-none focus-visible:ring-2 focus-visible:ring-gray-400 shadow-lg"
                autoFocus
              />
            </div>
          </form>

          <div className="flex justify-center gap-6 pt-8">
            {shortcuts.map((shortcut) => (
              <a
                key={shortcut.name}
                href={shortcut.fallbackUrl || shortcut.url}
                onClick={(e) => handleShortcutClick(e, shortcut)}
                className="flex flex-col items-center gap-3 group"
              >
                <div className="w-20 h-20 rounded-2xl bg-white hover:bg-gray-200 transition-colors flex items-center justify-center shadow-md">
                  <img
                    src={shortcut.icon}
                    alt={shortcut.name}
                    className="w-12 h-12 object-contain"
                  />
                </div>
                <span className="text-sm text-gray-300 group-hover:text-white transition-colors">
                  {shortcut.name}
                </span>
              </a>
            ))}
          </div>
        </div>
      </div>

      <footer className="pb-4 px-4 text-center">
        <p className="text-sm text-gray-500">
          Creado por{" "}
          <a
            href="instagram://user?username=a_augusto17"
            onClick={(e) => {
              e.preventDefault();
              window.location.href = "instagram://user?username=a_augusto17";
              setTimeout(() => {
                window.location.href = "https://www.instagram.com/a_augusto17?igsh=eWIxbHZlNTRiamFy";
              }, 1000);
            }}
            className="text-white hover:underline font-medium"
          >
            @a_augusto17
          </a>
        </p>
      </footer>
    </div>
  );
}
