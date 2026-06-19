import { Link } from "react-router-dom"
import { Terminal } from "@/components/ui/terminal";

function HeroSection() {
  return (
    <div className="relative mx-auto w-full overflow-hidden bg-gradient-to-br from-[#030713] via-[#07111f] to-[#0d1f34] p-5 shadow-2xl shadow-cyan-500/10 mb-32 lg:w-screen lg:left-1/2 lg:-translate-x-1/2">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_right,_rgba(0,245,255,0.18),_transparent_35%)]" />
      <div className="relative grid gap-12 lg:grid-cols-[1.05fr_0.95fr] items-center">
        <div className="space-y-8">
          <div className="inline-flex rounded-full  border border-[#00f5ff]/30 bg-[#0f172a]/80 px-4 py-2 text-xs uppercase tracking-[0.32em] text-[#00f5ff]">
            Neural Phishing Engine
          </div>

          <div className="space-y-4">
            <h1 className="text-5xl font-semibold leading-tight text-white sm:text-6xl">
              Detect phishing & spam emails instantly with AI
            </h1>
            <p className="max-w-2xl text-lg leading-8 text-gray-300">
              Deploy a secure email threat API that analyzes suspicious messages, highlights risks, and returns actionable classification results in seconds.
            </p>
          </div>

          <div className="flex flex-wrap gap-4">
            <Link
              to="/analysePage"
              className="inline-flex items-center justify-center rounded-full bg-[#00f5ff] px-8 py-3 text-sm font-semibold text-[#071f22] transition hover:bg-[#8cffff]"
            >
              Analyze an email
            </Link>
            <Link
              to="/APIdoc"
              className="inline-flex items-center justify-center rounded-full border border-[#00f5ff] px-8 py-3 text-sm font-semibold text-white transition hover:bg-white/10"
            >
              View API docs
            </Link>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div className="rounded-[28px] border border-white/10 bg-white/5 p-6 backdrop-blur-sm">
              <p className="text-sm uppercase tracking-[0.24em] text-[#60efff]">Accuracy</p>
              <p className="mt-4 text-3xl font-semibold text-white">99.2%</p>
              <p className="mt-3 text-sm text-gray-400">High reliability for phishing classification.</p>
            </div>
            <div className="rounded-[28px] border border-white/10 bg-white/5 p-6 backdrop-blur-sm">
              <p className="text-sm uppercase tracking-[0.24em] text-[#60efff]">Latency</p>
              <p className="mt-4 text-3xl font-semibold text-white">&lt; 500 ms</p>
              <p className="mt-3 text-sm text-gray-400">Fast response for real-time email workflows.</p>
            </div>
          </div>
        </div>

        <div className="rounded-[32px] border border-white/10 bg-[#020617]/95 p-6 shadow-[0_40px_120px_-60px_rgba(0,245,255,0.25)]">
          <Terminal
            commands={[
              "phishguard scan --url https://secure-bank-login-verify.com",
              "phishguard analyze --email ./suspicious_invoice.eml",
              "phishguard update --db",
              "phishguard --status"
            ]}
            outputs={{
              0: [
                "🔍 Analyzing URL structure...",
                "⚠ WARNING: Domain age is less than 24 hours.",
                "⚠ WARNING: SSL certificate issuer is untrusted.",
              ],
              1: [
                "Parsing email headers...",
                "✔ SPF check: PASSED",
                "❌ DKIM check: FAILED (Sender address spoofed)",
              ],
              2: [
                "🔄 Connecting to Global Threat Intelligence Database...",
              ],
              3: [
                "🛡 PhishGuard Core v1.0.0",
              ]
            }}
            typingSpeed={25}
            delayBetweenCommands={100}
          />
        </div>
      </div>
    </div>
  )
}

export default HeroSection