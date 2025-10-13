export default function Hero() {
  return (
    <section id="home" className="min-h-screen flex items-center justify-center px-6 py-20 bg-white">
      <div className="max-w-4xl mx-auto text-center">
        <h1 className="text-5xl md:text-7xl font-bold mb-6 text-black">
          ณัฐ วีระวรรณ์
        </h1>
        <p className="text-2xl md:text-3xl font-semibold mb-4 text-gray-700">
          Full-stack Developer & IoT Engineer
        </p>
        <p className="text-lg md:text-xl mb-12 text-gray-600 max-w-3xl mx-auto">
          สร้างโซลูชันด้านเทคโนโลยีเพื่อแก้ไขปัญหาสิ่งแวดล้อมและการเปลี่ยนแปลงสภาพภูมิอากาศ
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <a
            href="#projects"
            className="px-8 py-4 bg-black text-white font-semibold rounded-lg hover:bg-gray-800 transition-colors"
          >
            ดูผลงาน
          </a>
          <a
            href="#contact"
            className="px-8 py-4 bg-white text-black font-semibold rounded-lg border-2 border-black hover:bg-gray-50 transition-colors"
          >
            ติดต่อ
          </a>
        </div>
      </div>
    </section>
  );
}
