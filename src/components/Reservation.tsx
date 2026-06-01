export default function Reservation() {
  return (
    <section id="reservation" className="py-20 bg-white">
      <div className="max-w-3xl mx-auto px-4">
        <p className="section-subtitle">RESERVATION</p>
        <h2 className="section-title">ご予約</h2>
        <div className="section-divider" />

        <div className="bg-stone-50 rounded-lg p-8 border border-stone-100 text-center">
          <div className="w-14 h-14 bg-primary-700 rounded-full flex items-center justify-center mx-auto mb-4">
            <svg className="w-7 h-7 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
            </svg>
          </div>
          <p className="text-stone-600 leading-relaxed">
            現在、ご予約は受け付けておりません。<br />
            ご来店の際はお気軽にお越しください。
          </p>
        </div>
      </div>
    </section>
  )
}
