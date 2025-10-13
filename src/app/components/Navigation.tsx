"use client";

export default function Navigation() {
  return (
    <nav className="fixed top-0 left-0 right-0 bg-white bg-opacity-95 backdrop-blur-sm shadow-lg z-50">
      <div className="max-w-7xl mx-auto px-8 py-5">
        <div className="flex justify-between items-center">
          <div className="text-3xl font-bold bg-gradient-to-r from-pastel-blue to-pastel-lavender bg-clip-text text-transparent">
            NW
          </div>
          <ul className="flex gap-8">
            <li>
              <a
                href="#home"
                className="text-gray-800 hover:text-pastel-blue font-bold transition-colors text-lg"
              >
                หน้าแรก
              </a>
            </li>
            <li>
              <a
                href="#about"
                className="text-gray-800 hover:text-pastel-mint font-bold transition-colors text-lg"
              >
                เกี่ยวกับ
              </a>
            </li>
            <li>
              <a
                href="#projects"
                className="text-gray-800 hover:text-pastel-sage font-bold transition-colors text-lg"
              >
                โครงการ
              </a>
            </li>
            <li>
              <a
                href="#resume"
                className="text-gray-800 hover:text-pastel-lavender font-bold transition-colors text-lg"
              >
                ประวัติ
              </a>
            </li>
            <li>
              <a
                href="#contact"
                className="text-gray-800 hover:text-pastel-peach font-bold transition-colors text-lg"
              >
                ติดต่อ
              </a>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  );
}
