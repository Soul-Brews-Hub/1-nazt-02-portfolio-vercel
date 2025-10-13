export default function About() {
  const skills = [
    "Python",
    "Flask",
    "IoT Systems",
    "Full-stack Development",
    "Data Engineering",
    "Machine Learning",
    "Environmental Tech",
    "Open Source",
    "Database Architecture",
  ];

  return (
    <section id="about" className="py-16 px-6 bg-gray-50">
      <div className="max-w-5xl mx-auto">
        <h2 className="text-3xl md:text-4xl font-bold mb-8 text-center text-black">
          เกี่ยวกับ
        </h2>

        <div className="space-y-4 mb-10 text-base md:text-lg text-gray-700 leading-relaxed">
          <p>
            สวัสดีครับ ผมเป็น Full-stack Developer และวิศวกร IoT ที่มุ่งเน้นการแก้ไขปัญหาสิ่งแวดล้อมที่สำคัญในระดับภูมิภาค
            ทั้งมลพิษทางอากาศ อุทกภัย และการใช้พลังงานอย่างมีประสิทธิภาพ
          </p>
          <p>
            ปัจจุบันผมเป็นนักศึกษาปริญญาเอกสาขาการจัดการการเปลี่ยนแปลงสภาพภูมิอากาศ และนักพัฒนาซอฟต์แวร์ที่
            ศูนย์ข้อมูลการเปลี่ยนแปลงสภาพภูมิอากาศ (CCDC) มหาวิทยาลัยเชียงใหม่ พร้อมทั้งเป็นผู้นำชุมชน
            ชมรมเชียงใหม่เมกเกอร์คลับ ซึ่งส่งเสริมการเรียนรู้เทคโนโลยีและการสร้างสรรค์นวัตกรรมแบบโอเพนซอร์ส
          </p>
          <p>
            ปรัชญาการทำงานของผมมุ่งเน้นไปที่การสนับสนุนการออกแบบแบบเปิด (Open Design)
            และการสร้างสถาปัตยกรรมที่ใช้ทรัพยากรอย่างมีประสิทธิภาพ เพื่อให้เทคโนโลยีสามารถเข้าถึงได้และขยายขนาดได้
            สำหรับการใช้งานสาธารณะในวงกว้าง
          </p>
        </div>

        <div>
          <h3 className="text-2xl md:text-3xl font-bold mb-5 text-black">
            ความเชี่ยวชาญ
          </h3>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
            {skills.map((skill) => (
              <div
                key={skill}
                className="px-6 py-3 bg-white border-2 border-black text-center font-semibold hover:bg-black hover:text-white transition-colors"
              >
                {skill}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
