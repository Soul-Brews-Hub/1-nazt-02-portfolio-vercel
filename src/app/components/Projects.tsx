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
    <section id="projects" className="py-16 px-6 bg-white">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-3xl md:text-4xl font-bold mb-10 text-center text-black">
          โครงการ
        </h2>

        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {projects.map((project) => (
            <article
              key={project.title}
              className="border-2 border-black p-6 hover:shadow-lg transition-shadow bg-white"
            >
              <div className="flex justify-between items-start mb-4">
                <h3 className="text-2xl font-bold text-black">
                  {project.title}
                </h3>
                {project.link && (
                  <a
                    href={project.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm font-semibold text-black hover:underline"
                  >
                    Link →
                  </a>
                )}
              </div>

              <p className="text-gray-700 mb-6 leading-relaxed">
                {project.description}
              </p>

              <div className="flex flex-wrap gap-2">
                {project.tags.map((tag) => (
                  <span
                    key={tag}
                    className="px-3 py-1 bg-black text-white text-sm font-medium"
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
