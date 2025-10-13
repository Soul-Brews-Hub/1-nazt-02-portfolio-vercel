export default function Hero() {
  return (
    <section id="home" className="min-h-screen flex items-center justify-center px-8 bg-gradient-to-br from-pastel-blue via-pastel-mint to-pastel-lavender">
      <div className="max-w-5xl mx-auto text-center">
        <div className="mb-12">
          <h1 className="text-7xl md:text-8xl font-bold mb-6 text-gray-800 leading-tight">
            ณัฐ วีระวรรณ์
          </h1>
          <p className="text-3xl md:text-4xl font-semibold mb-6 text-gray-700">
            Full-stack Developer & IoT Engineer
          </p>
          <div className="w-32 h-1 bg-pastel-peach mx-auto mb-8"></div>
          <p className="text-xl md:text-2xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            สร้างโซลูชันด้านเทคโนโลยีเพื่อแก้ไขปัญหาสิ่งแวดล้อมและการเปลี่ยนแปลงสภาพภูมิอากาศ
          </p>
        </div>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <a
            href="#projects"
            className="px-10 py-4 bg-pastel-peach text-gray-800 font-bold rounded-full hover:bg-opacity-80 transition-all transform hover:scale-105 shadow-lg"
          >
            ดูผลงาน
          </a>
          <a
            href="#contact"
            className="px-10 py-4 bg-white text-gray-800 font-bold rounded-full hover:bg-opacity-80 transition-all transform hover:scale-105 shadow-lg"
          >
            ติดต่อ
          </a>
        </div>
      </div>
    </section>
  );
}
