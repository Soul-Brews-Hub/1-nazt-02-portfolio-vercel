export default function Hero() {
  return (
    <section id="home" className="px-6 py-24 md:py-32 bg-white">
      <div className="max-w-4xl mx-auto text-center">
        <h1 className="text-6xl md:text-7xl font-bold mb-4 text-black leading-tight">
          ณัฐ วีระวรรณ์
        </h1>
        <p className="text-xl md:text-2xl font-semibold mb-3 text-gray-700">
          Full-stack Developer & IoT Engineer
        </p>
        <p className="text-base md:text-lg mb-8 text-gray-600 max-w-2xl mx-auto leading-relaxed">
          สร้างโซลูชันด้านเทคโนโลยีเพื่อแก้ไขปัญหาสิ่งแวดล้อมและการเปลี่ยนแปลงสภาพภูมิอากาศ
        </p>
        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <a
            href="#projects"
            className="px-6 py-3 bg-black text-white font-semibold hover:bg-gray-800 transition-colors"
          >
            ดูผลงาน
          </a>
          <a
            href="#contact"
            className="px-6 py-3 bg-white text-black font-semibold border-2 border-black hover:bg-gray-50 transition-colors"
          >
            ติดต่อ
          </a>
        </div>
      </div>
    </section>
  );
}
