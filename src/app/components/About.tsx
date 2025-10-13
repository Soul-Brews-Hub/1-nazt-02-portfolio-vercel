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
    <section id="about" className="min-h-screen flex items-center py-24 px-8 bg-white">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-5xl md:text-6xl font-bold mb-4 text-gray-800">
            เกี่ยวกับ
          </h2>
          <div className="w-24 h-1 bg-pastel-mint mx-auto"></div>
        </div>

        <div className="grid md:grid-cols-2 gap-12 mb-16">
          <div className="bg-pastel-yellow bg-opacity-30 p-10 rounded-3xl shadow-xl">
            <div className="space-y-6 text-lg text-gray-700 leading-relaxed">
              <p>
                สวัสดีครับ ผมเป็น Full-stack Developer และวิศวกร IoT ที่มุ่งเน้นการแก้ไขปัญหาสิ่งแวดล้อมที่สำคัญในระดับภูมิภาค
                ทั้งมลพิษทางอากาศ อุทกภัย และการใช้พลังงานอย่างมีประสิทธิภาพ
              </p>
              <p>
                ปัจจุบันผมเป็นนักศึกษาปริญญาเอกสาขาการจัดการการเปลี่ยนแปลงสภาพภูมิอากาศ และนักพัฒนาซอฟต์แวร์ที่
                ศูนย์ข้อมูลการเปลี่ยนแปลงสภาพภูมิอากาศ (CCDC) มหาวิทยาลัยเชียงใหม่
              </p>
            </div>
          </div>
          <div className="bg-pastel-lavender bg-opacity-30 p-10 rounded-3xl shadow-xl">
            <p className="text-lg text-gray-700 leading-relaxed">
              พร้อมทั้งเป็นผู้นำชุมชนชมรมเชียงใหม่เมกเกอร์คลับ ซึ่งส่งเสริมการเรียนรู้เทคโนโลยีและการสร้างสรรค์นวัตกรรมแบบโอเพนซอร์ส
              ปรัชญาการทำงานของผมมุ่งเน้นไปที่การสนับสนุนการออกแบบแบบเปิด (Open Design)
              และการสร้างสถาปัตยกรรมที่ใช้ทรัพยากรอย่างมีประสิทธิภาพ
            </p>
          </div>
        </div>

        <div>
          <h3 className="text-3xl md:text-4xl font-bold mb-10 text-center text-gray-800">
            ความเชี่ยวชาญ
          </h3>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {skills.map((skill) => (
              <div
                key={skill}
                className="px-6 py-4 bg-gradient-to-br from-pastel-pink to-pastel-peach text-center font-bold text-gray-800 rounded-2xl hover:shadow-xl transition-all transform hover:scale-105"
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
