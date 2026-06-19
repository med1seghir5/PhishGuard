function Footer() {
  return (
    <footer className="border-t border-white/10 bg-[#020617] px-6 py-8 text-gray-400 sm:px-10">
      <div className="mx-auto flex max-w-7xl flex-col gap-8 md:flex-row md:items-center md:justify-between">
        <div className="space-y-3">
          <p className="text-lg font-semibold text-white">PhishGuard</p>
          <p className="text-sm text-[#94a3b8]">© 2026 PhishGuard. AI-driven email protection for modern security teams.</p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 md:grid-cols-4">
          <p className="hover:text-white transition cursor-pointer">Security Policy</p>
          <p className="hover:text-white transition cursor-pointer">Terms of Service</p>
          <p className="hover:text-white transition cursor-pointer">API Status</p>
          <p className="hover:text-white transition cursor-pointer">Privacy</p>
        </div>
      </div>
    </footer>
  )
}

export default Footer