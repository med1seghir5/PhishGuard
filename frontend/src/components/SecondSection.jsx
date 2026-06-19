

function SecondSection() {
  return (
    <section className="grid gap-6 md:grid-cols-3 mb-40 px-4 sm:px-6 lg:px-0">
      <div className="rounded-[32px] bg-[#071420] border border-white/10 p-8 shadow-lg shadow-cyan-500/5">
        <p className="text-sm uppercase tracking-[0.32em] text-[#60efff]">Accuracy rate</p>
        <p className="mt-5 text-5xl font-semibold text-white">99.2%</p>
        <p className="mt-4 text-gray-400">Reliable classification accuracy for phishing and spam detection.</p>
      </div>

      <div className="rounded-[32px] bg-[#071420] border border-white/10 p-8 shadow-lg shadow-cyan-500/5">
        <p className="text-sm uppercase tracking-[0.32em] text-[#60efff]">Email traffic</p>
        <p className="mt-5 text-5xl font-semibold text-white">2M+</p>
        <p className="mt-4 text-gray-400">Emails analyzed with our threat engine across production environments.</p>
      </div>

      <div className="rounded-[32px] bg-[#071420] border border-white/10 p-8 shadow-lg shadow-cyan-500/5">
        <p className="text-sm uppercase tracking-[0.32em] text-[#60efff]">Response time</p>
        <p className="mt-5 text-5xl font-semibold text-white">&lt; 500ms</p>
        <p className="mt-4 text-gray-400">Fast processing for real-time detection workflows.</p>
      </div>
    </section>
  )
}

export default SecondSection