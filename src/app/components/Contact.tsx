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
    <section id="contact" className="py-16 px-6 bg-white">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-3xl md:text-4xl font-bold mb-6 text-center text-black">
          ติดต่อ
        </h2>
        <p className="text-base md:text-lg text-gray-700 text-center mb-10 max-w-2xl mx-auto">
          ยินดีรับฟังข้อเสนอแนะและโอกาสความร่วมมือด้านเทคโนโลยีสิ่งแวดล้อม IoT และโอเพนซอร์ส
        </p>

        <div className="grid gap-4 md:grid-cols-2">
          {contacts.map((contact) => (
            <a
              key={contact.label}
              href={contact.href}
              target="_blank"
              rel="noopener noreferrer"
              className="border-2 border-black p-6 hover:bg-black hover:text-white transition-colors group"
            >
              <div className="text-sm font-semibold text-gray-600 group-hover:text-gray-300 mb-1">
                {contact.label}
              </div>
              <div className="text-lg font-bold">{contact.value}</div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
