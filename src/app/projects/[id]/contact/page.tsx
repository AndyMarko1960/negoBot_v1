export default function ContactPage() {
  return (
    <div className="px-8 py-8 max-w-3xl">
      <div className="mb-6 pb-4 border-b border-[#E5E7EB]">
        <h1 className="text-[14px] font-semibold text-[#111827]">Contact</h1>
        <p className="text-[11px] text-[#6B7280] mt-1">Reach the ENS team, visit our website, or register for an upcoming event.</p>
      </div>

      {/* ENS reference */}
      <div className="bg-[#EFF6FF] border border-[#BFDBFE] rounded-lg p-5 mb-5">
        <p className="text-[12px] font-semibold text-[#2563EB] mb-1">ENS — Negotiation & Influencing</p>
        <p className="text-[10px] text-[#374151] mb-3">Experts in negotiation training, coaching and consulting since 1986.</p>
        <a href="https://www.ensinternational.com" target="_blank" rel="noopener noreferrer"
          className="text-[10px] text-[#2563EB] hover:underline font-semibold">
          www.ensinternational.com →
        </a>
      </div>

      {/* Current events */}
      <div className="border border-[#E5E7EB] rounded-lg p-5 mb-5">
        <p className="text-[12px] font-semibold text-[#111827] mb-3">Upcoming Events</p>
        <p className="text-[10px] text-[#9CA3AF] italic">Event calendar to be configured here. Contact the ENS team for current programme details.</p>
      </div>

      {/* Contact form */}
      <div className="border border-[#E5E7EB] rounded-lg p-5">
        <p className="text-[12px] font-semibold text-[#111827] mb-4">Send a message</p>
        <div className="space-y-3">
          <div>
            <label className="block text-[10px] font-semibold text-[#374151] mb-1">Your name</label>
            <input type="text" placeholder="First and last name" className="w-full border border-[#D1D5DB] rounded px-3 py-2 text-[10px] focus:outline-none focus:border-[#2563EB]" />
          </div>
          <div>
            <label className="block text-[10px] font-semibold text-[#374151] mb-1">Email</label>
            <input type="email" placeholder="your@email.com" className="w-full border border-[#D1D5DB] rounded px-3 py-2 text-[10px] focus:outline-none focus:border-[#2563EB]" />
          </div>
          <div>
            <label className="block text-[10px] font-semibold text-[#374151] mb-1">Message</label>
            <textarea rows={4} placeholder="How can ENS help you?" className="w-full border border-[#D1D5DB] rounded px-3 py-2 text-[10px] resize-none focus:outline-none focus:border-[#2563EB]" />
          </div>
          <button className="bg-[#2563EB] text-white text-[10px] font-semibold px-4 py-2 rounded hover:bg-[#1D4ED8] transition-colors">
            Send message
          </button>
        </div>
      </div>
    </div>
  );
}
