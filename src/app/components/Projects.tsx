export default function Projects() {
  const projects = [
    {
      title: "DustBoy",
      description:
        "ระบบเฝ้าระวังคุณภาพอากาศโอเพนซอร์สที่ติดตั้งเกือบ 1,000 จุดทั่วประเทศไทย วัดค่า PM1, PM2.5 และ PM10 ใช้สถาปัตยกรรมที่ปรับขนาดได้สูง (1 CPU, 2GB RAM จัดการข้อมูลหลายพันล้านรายการ) ได้รับเลือกเป็นนวัตกรรมรอบสุดท้ายรางวัลนวัตกรรมแห่งชาติ 2567",
      tags: ["Python", "IoT", "Data Engineering", "Open Source"],
      link: "https://www.cmu.ac.th",
    },
    {
      title: "FloodBoy",
      description:
        "ระบบจัดการอุทกภัยเชิงรุกที่ขับเคลื่อนด้วย AI ใช้เครือข่ายเครื่องตรวจวัดระดับน้ำอัตโนมัติ เพื่อให้การจัดการเชิงรุกและเผยแพร่การแจ้งเตือนทั่วพื้นที่เสี่ยงในภาคเหนือ พัฒนาโดยทีมวิจัย CCDC มหาวิทยาลัยเชียงใหม่ ปี 2568",
      tags: ["AI/ML", "IoT", "Real-time Systems", "Environmental Tech"],
      link: "https://www.youtube.com/watch?v=z8mzOcuSmQQ",
    },
    {
      title: "Deep Energy Optimizer",
      description:
        "งานวิจัยด้านการเพิ่มประสิทธิภาพการใช้พลังงานในที่พักอาศัยด้วยอุปกรณ์อัจฉริยะ ใช้ Convolutional Neural Networks (CNNs) สำหรับการทำนายและการจัดการการใช้พลังงานแบบไดนามิก ตีพิมพ์ในวารสาร Sustainability (MDPI)",
      tags: ["Deep Learning", "CNN", "Energy Efficiency", "Smart Devices"],
      link: "https://www.mdpi.com/2071-1050/17/14/6359",
    },
  ];

  return (
    <section id="projects" className="min-h-screen flex items-center py-24 px-8 bg-gradient-to-br from-pastel-sage via-pastel-mint to-pastel-blue">
      <div className="max-w-7xl mx-auto w-full">
        <div className="text-center mb-16">
          <h2 className="text-5xl md:text-6xl font-bold mb-4 text-gray-800">
            โครงการ
          </h2>
          <div className="w-24 h-1 bg-pastel-peach mx-auto"></div>
        </div>

        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-3">
          {projects.map((project) => (
            <article
              key={project.title}
              className="bg-white p-8 rounded-3xl shadow-2xl hover:shadow-3xl transition-all transform hover:scale-105"
            >
              <div className="flex justify-between items-start mb-6">
                <h3 className="text-3xl font-bold text-gray-800">
                  {project.title}
                </h3>
                {project.link && (
                  <a
                    href={project.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm font-bold text-pastel-blue hover:text-gray-800 transition-colors"
                  >
                    Link →
                  </a>
                )}
              </div>

              <p className="text-gray-700 mb-8 leading-relaxed text-lg">
                {project.description}
              </p>

              <div className="flex flex-wrap gap-3">
                {project.tags.map((tag) => (
                  <span
                    key={tag}
                    className="px-4 py-2 bg-gradient-to-r from-pastel-lavender to-pastel-pink text-gray-800 text-sm font-bold rounded-full"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
