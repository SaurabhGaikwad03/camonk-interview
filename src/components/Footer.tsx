export default function Footer() {
  return (
    <footer className="bg-[#0B0F19] text-gray-400 mt-20">
      <div className="max-w-7xl mx-auto px-6 py-14 grid gap-10 md:grid-cols-4">
        <div>
          <div className="flex items-center gap-2 mb-4">
            <div className="h-8 w-8 rounded-full bg-indigo-600 text-white flex items-center justify-center font-bold text-sm">
              CA
            </div>
            <span className="text-white font-semibold text-lg">CA MONK</span>
          </div>
          <p className="text-sm leading-relaxed">
            Empowering the next generation of financial leaders with tools,
            community, and knowledge.
          </p>
        </div>

        <div>
          <h4 className="text-white font-semibold mb-4">RESOURCES</h4>
          <ul className="space-y-2 text-sm">
            {["Blog", "Webinars", "Case Studies"].map((item) => (
              <li key={item}>
                <a
                  href="#"
                  className="relative inline-block hover:text-white transition
                             after:absolute after:left-0 after:-bottom-0.5 after:h-[1px]
                             after:w-0 after:bg-white after:transition-all
                             hover:after:w-full"
                >
                  {item}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="text-white font-semibold mb-4">PLATFORM</h4>
          <ul className="space-y-2 text-sm">
            {["Job Board", "Practice Tests", "Mentorship"].map((item) => (
              <li key={item}>
                <a
                  href="#"
                  className="relative inline-block hover:text-white transition
                             after:absolute after:left-0 after:-bottom-0.5 after:h-[1px]
                             after:w-0 after:bg-white after:transition-all
                             hover:after:w-full"
                >
                  {item}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="text-white font-semibold mb-4">CONNECT</h4>
          <ul className="space-y-2 text-sm">
            {["LinkedIn", "Twitter", "Instagram"].map((item) => (
              <li key={item}>
                <a
                  href="#"
                  target="_blank"
                  rel="noreferrer"
                  className="relative inline-block hover:text-white transition
                             after:absolute after:left-0 after:-bottom-0.5 after:h-[1px]
                             after:w-0 after:bg-white after:transition-all
                             hover:after:w-full"
                >
                  {item}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="border-t border-gray-800 py-4 text-xs text-center">
        © {new Date().getFullYear()} CA Monk. All rights reserved.
      </div>
    </footer>
  );
}
