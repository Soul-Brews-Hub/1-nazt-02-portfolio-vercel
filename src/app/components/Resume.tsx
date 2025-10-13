export default function Resume() {
  const experience = [
    {
      title: "นักพัฒนาซอฟต์แวร์ & นักวิจัย",
      company: "หน่วยวิจัย 3E & CCDC, มหาวิทยาลัยเชียงใหม่",
      date: "ปัจจุบัน",
      details: [
        "พัฒนาและดูแลระบบ DustBoy (เครือข่ายเซนเซอร์เกือบ 1,000 จุดทั่วประเทศ)",
        "ออกแบบสถาปัตยกรรมฐานข้อมูลที่รองรับข้อมูลหลายพันล้านรายการด้วยทรัพยากรต่ำ",
        "พัฒนาระบบ FloodBoy ที่ขับเคลื่อนด้วย AI สำหรับการจัดการอุทกภัย",
        "วิจัยด้านการเพิ่มประสิทธิภาพพลังงานด้วย Deep Learning",
      ],
    },
    {
      title: "ผู้นำชุมชน & Full-stack Developer",
      company: "ชมรมเชียงใหม่เมกเกอร์คลับ (Chiang Mai Maker Club)",
      date: "2016 - ปัจจุบัน",
      details: [
        "นำชุมชนเมกเกอร์และส่งเสริมการเรียนรู้เทคโนโลยีแบบปฏิบัติจริง",
        "จัดกิจกรรมเวิร์คช็อปและแบ่งปันความรู้ด้าน IoT และ Full-stack Development",
        "สร้างเครือข่ายนักพัฒนาและผู้สร้างสรรค์นวัตกรรมในภาคเหนือ",
        "วิทยากรงาน NECTEC-ACE 2016 เรื่อง IoT-NETPIE",
      ],
    },
    {
      title: "นักพัฒนาซอฟต์แวร์",
      company: "Maker Asia Co., Ltd.",
      date: "ก่อนหน้า",
      details: [
        "พัฒนาซอฟต์แวร์เชิงพาณิชย์ด้านฮาร์ดแวร์และ IoT",
        "ทำงานร่วมกับอุตสาหกรรมเมกเกอร์และพัฒนา Full-stack Solutions",
      ],
    },
  ];

  const education = [
    {
      degree: "ปริญญาเอก - การจัดการการเปลี่ยนแปลงสภาพภูมิอากาศ",
      school: "มหาวิทยาลัยเชียงใหม่ (Master Program in Development Science - MIdS)",
      date: "ปัจจุบัน",
      details: [
        "วิจัยด้านเทคโนโลยีสิ่งแวดล้อมและการจัดการพลังงาน",
        "พัฒนาระบบ IoT เพื่อการเฝ้าระวังและจัดการทรัพยากรสิ่งแวดล้อม",
      ],
    },
    {
      degree: "ปริญญาตรี - วิทยาศาสตร์",
      school: "มหาวิทยาลัยเชียงใหม่",
      date: "ก่อนหน้า",
      details: [],
    },
  ];

  const awards = [
    {
      title: "รางวัลนวัตกรรมแห่งชาติ 2567",
      organization: "โครงการ DustBoy - ผ่านเข้ารอบสุดท้าย",
      date: "2024",
    },
    {
      title: "Sustainability Journal (MDPI)",
      organization: "Optimizing Residential Energy Usage with Smart Devices",
      date: "2024",
    },
    {
      title: "วิทยากร PyCon APAC 2021",
      organization: "นำเสนอเทคโนโลยี Python และ IoT",
      date: "2021",
    },
  ];

  return (
    <section id="resume" className="py-16 px-6 bg-gray-50">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-3xl md:text-4xl font-bold mb-10 text-center text-black">
          ประวัติการทำงานและการศึกษา
        </h2>

        {/* Experience */}
        <div className="mb-12">
          <h3 className="text-2xl md:text-3xl font-bold mb-6 text-black">ประสบการณ์ทำงาน</h3>
          <div className="space-y-8">
            {experience.map((item, index) => (
              <div
                key={index}
                className="border-l-4 border-black pl-6 pb-6 relative"
              >
                <div className="absolute -left-2 top-0 w-4 h-4 bg-black rounded-full" />
                <div className="flex flex-col md:flex-row md:justify-between md:items-start mb-2">
                  <h4 className="text-xl font-bold text-black">{item.title}</h4>
                  <span className="text-sm font-semibold text-gray-600">
                    {item.date}
                  </span>
                </div>
                <p className="text-lg text-gray-700 mb-3">{item.company}</p>
                <ul className="list-disc list-inside space-y-2 text-gray-700">
                  {item.details.map((detail, idx) => (
                    <li key={idx}>{detail}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* Education */}
        <div className="mb-12">
          <h3 className="text-2xl md:text-3xl font-bold mb-6 text-black">การศึกษา</h3>
          <div className="space-y-8">
            {education.map((item, index) => (
              <div
                key={index}
                className="border-l-4 border-black pl-6 pb-6 relative"
              >
                <div className="absolute -left-2 top-0 w-4 h-4 bg-black rounded-full" />
                <div className="flex flex-col md:flex-row md:justify-between md:items-start mb-2">
                  <h4 className="text-xl font-bold text-black">{item.degree}</h4>
                  <span className="text-sm font-semibold text-gray-600">
                    {item.date}
                  </span>
                </div>
                <p className="text-lg text-gray-700 mb-3">{item.school}</p>
                {item.details.length > 0 && (
                  <ul className="list-disc list-inside space-y-2 text-gray-700">
                    {item.details.map((detail, idx) => (
                      <li key={idx}>{detail}</li>
                    ))}
                  </ul>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Awards */}
        <div>
          <h3 className="text-2xl md:text-3xl font-bold mb-6 text-black">
            ผลงานตีพิมพ์และรางวัล
          </h3>
          <div className="space-y-8">
            {awards.map((item, index) => (
              <div
                key={index}
                className="border-l-4 border-black pl-6 pb-6 relative"
              >
                <div className="absolute -left-2 top-0 w-4 h-4 bg-black rounded-full" />
                <div className="flex flex-col md:flex-row md:justify-between md:items-start mb-2">
                  <h4 className="text-xl font-bold text-black">{item.title}</h4>
                  <span className="text-sm font-semibold text-gray-600">
                    {item.date}
                  </span>
                </div>
                <p className="text-lg text-gray-700">{item.organization}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
