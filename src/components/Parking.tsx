export default function Parking() {
  return (
    <section id="parking" className="py-20 bg-white">
      <div className="max-w-4xl mx-auto px-4">
        <p className="section-subtitle">PARKING</p>
        <h2 className="section-title">駐車場</h2>
        <div className="section-divider" />

        <div className="bg-stone-50 rounded-lg p-8 border border-stone-100">
          <div className="flex items-start gap-4">
            <div className="w-12 h-12 bg-stone-700 rounded-lg flex items-center justify-center flex-shrink-0">
              <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </div>
            <div>
              <p className="font-bold text-stone-800 mb-2">専用駐車場はございません</p>
              <p className="text-sm text-stone-500 leading-relaxed">
                近隣のコインパーキングをご利用ください。<br />
                公共交通機関でのご来店もおすすめです。
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
