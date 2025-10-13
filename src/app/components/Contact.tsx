export default function Contact() {
  const contacts = [
    {
      label: "Email",
      value: "nat.wrw@gmail.com",
      href: "mailto:nat.wrw@gmail.com",
    },
    {
      label: "GitHub",
      value: "@nazt",
      href: "https://github.com/nazt",
    },
    {
      label: "Hackster.io",
      value: "Nat Weerawan",
      href: "https://www.hackster.io/nazt",
    },
    {
      label: "ResearchGate",
      value: "Nat Weerawan",
      href: "https://www.researchgate.net/profile/Nat_Weerawan",
    },
  ];

  return (
    <section id="contact" className="min-h-screen flex items-center py-24 px-8 bg-gradient-to-br from-pastel-pink via-pastel-peach to-pastel-yellow">
      <div className="max-w-5xl mx-auto w-full">
        <div className="text-center mb-16">
          <h2 className="text-5xl md:text-6xl font-bold mb-4 text-gray-800">
            ติดต่อ
          </h2>
          <div className="w-24 h-1 bg-pastel-lavender mx-auto mb-8"></div>
          <p className="text-xl md:text-2xl text-gray-700 max-w-3xl mx-auto leading-relaxed">
            ยินดีรับฟังข้อเสนอแนะและโอกาสความร่วมมือด้านเทคโนโลยีสิ่งแวดล้อม IoT และโอเพนซอร์ส
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          {contacts.map((contact) => (
            <a
              key={contact.label}
              href={contact.href}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-white p-8 rounded-3xl shadow-xl hover:shadow-2xl transition-all transform hover:scale-105"
            >
              <div className="text-sm font-bold text-gray-500 mb-2">
                {contact.label}
              </div>
              <div className="text-2xl font-bold text-gray-800">{contact.value}</div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
