"use client";

export default function Navigation() {
  return (
    <nav className="fixed top-0 left-0 right-0 bg-white border-b-2 border-black z-50">
      <div className="max-w-7xl mx-auto px-6 py-4">
        <div className="flex justify-between items-center">
          <div className="text-2xl font-bold text-black">NW</div>
          <ul className="flex gap-6">
            <li>
              <a
                href="#home"
                className="text-black hover:text-gray-600 font-semibold transition-colors"
              >
                หน้าแรก
              </a>
            </li>
            <li>
              <a
                href="#about"
                className="text-black hover:text-gray-600 font-semibold transition-colors"
              >
                เกี่ยวกับ
              </a>
            </li>
            <li>
              <a
                href="#projects"
                className="text-black hover:text-gray-600 font-semibold transition-colors"
              >
                โครงการ
              </a>
            </li>
            <li>
              <a
                href="#resume"
                className="text-black hover:text-gray-600 font-semibold transition-colors"
              >
                ประวัติ
              </a>
            </li>
            <li>
              <a
                href="#contact"
                className="text-black hover:text-gray-600 font-semibold transition-colors"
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
