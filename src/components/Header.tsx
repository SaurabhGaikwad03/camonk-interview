import { useState } from "react";

export default function Header() {
  const [open, setOpen] = useState(false);

  const navItems = ["Tools", "Practice", "Events", "Job Board", "Points"];

  return (
    <header className="border-b bg-white sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="h-8 w-8 rounded-full bg-indigo-600 text-white flex items-center justify-center font-bold text-sm">
            CA
          </div>
          <span className="font-semibold text-gray-900">CA Monk</span>
        </div>

        <nav className="hidden md:flex items-center gap-6 text-sm text-gray-600">
          {navItems.map((item) => (
            <a key={item} href="#" className="relative group font-medium">
              {item}
              <span className="absolute left-0 -bottom-1 h-[2px] w-0 bg-indigo-600 transition-all duration-300 group-hover:w-full"></span>
            </a>
          ))}
        </nav>

        <button className="hidden md:block bg-indigo-600 text-white px-4 py-2 rounded-md text-sm hover:bg-indigo-700 transition">
          Profile
        </button>

        <button
          className="md:hidden text-gray-700"
          onClick={() => setOpen(!open)}
        >
          ☰
        </button>
      </div>

      {open && (
        <div className="md:hidden border-t bg-white px-6 py-4 space-y-4">
          {navItems.map((item) => (
            <a
              key={item}
              href="#"
              className="block text-gray-700 font-medium hover:text-indigo-600 transition"
              onClick={() => setOpen(false)}
            >
              {item}
            </a>
          ))}

          <button className="w-full bg-indigo-600 text-white py-2 rounded-md text-sm hover:bg-indigo-700 transition">
            Profile
          </button>
        </div>
      )}
    </header>
  );
}
