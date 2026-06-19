function DescriptionSection() {
  return (
    <section className="mx-auto mb-40 max-w-7xl space-y-10 px-4 sm:px-6 lg:px-0">
      <div className="text-center">
        <h2 className="text-4xl font-semibold text-white sm:text-5xl">Unmatched defensive intelligence</h2>
        <p className="mx-auto mt-5 max-w-3xl text-lg leading-8 text-gray-400">
          Traditional filters miss what we catch. PhishGuard evaluates intent, metadata, and the psychological patterns behind every message.
        </p>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        <div className="rounded-[32px] border border-white/10 bg-[#071421]/80 p-8 shadow-xl shadow-cyan-500/5">
          <h3 className="text-xl font-semibold text-white">Behavioral NLP engine</h3>
          <p className="mt-4 text-gray-400">
            Fine-tuned on malicious datasets to detect social engineering, urgency, and phishing patterns.
          </p>
          <ul className="mt-5 space-y-3 text-sm text-[#cbd5e1]">
            <li>• Sentiment polarity tracking</li>
            <li>• Urgency coefficient analysis</li>
            <li>• Header and sender intent correlation</li>
          </ul>
        </div>

        <div className="rounded-[32px] border border-white/10 bg-[#071421]/80 p-8 shadow-xl shadow-cyan-500/5">
          <h3 className="text-xl font-semibold text-white">Built for developers</h3>
          <p className="mt-4 text-gray-400">
            A RESTful API that integrates into your mail flow or SOC dashboard with minimal effort.
          </p>
          <ul className="mt-5 space-y-3 text-sm text-[#cbd5e1]">
            <li>• Simple POST endpoint</li>
            <li>• File upload or raw text support</li>
            <li>• JSON response with actionable output</li>
          </ul>
        </div>

        <div className="rounded-[32px] border border-white/10 bg-[#071421]/80 p-8 shadow-xl shadow-cyan-500/5">
          <h3 className="text-xl font-semibold text-white">Security-grade readiness</h3>
          <p className="mt-4 text-gray-400">
            Collaborates with security teams to reduce false positives while staying fast and scalable.
          </p>
          <ul className="mt-5 space-y-3 text-sm text-[#cbd5e1]">
            <li>• Zero-hour threat coverage</li>
            <li>• AI-powered risk explanation</li>
            <li>• Enterprise-ready performance</li>
          </ul>
        </div>
      </div>
    </section>
  )
}

export default DescriptionSection