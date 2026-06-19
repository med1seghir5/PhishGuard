import axios from "axios";
import { useEffect, useState } from "react";

function AnalysePage() {
  const [email, setEmail] = useState("");
  const [file, setFile] = useState(null);
  const [shouldAnalyze, setShouldAnalyze] = useState(false);
  const [analyse, setAnalyse] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!shouldAnalyze) return;

    async function handleEmail() {
      setLoading(true);
      setError("");

      try {
        let response;

        if (file) {
          const formData = new FormData();
          formData.append("emailFile", file);

          if (email.trim()) {
            formData.append("email", email);
          }

          response = await axios.post("http://localhost:3000/analyse", formData);
        } else {
          response = await axios.post(
            "http://localhost:3000/analyse",
            { email: email.trim() },
            {
              headers: {
                "Content-Type": "application/json",
              },
            }
          );
        }

        setAnalyse(response.data);
      } catch (err) {
        if (err.response) {
          setError(err.response.data.message || "Unable to analyze the email.");
        } else {
          setError("Unable to analyze the email.");
        }
      } finally {
        setLoading(false);
        setShouldAnalyze(false);
      }
    }

    handleEmail();
  }, [shouldAnalyze, email, file]);

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!file && !email.trim()) {
      window.alert("Please provide an email or upload a file.");
      return;
    }

    setShouldAnalyze(true);
  };

  const handleReset = () => {
    setEmail("");
    setFile(null);
    setAnalyse(null);
    setError("");
  };

  return (
    <div className="background-grille-lumineuse min-h-screen px-4 py-10 sm:px-6 lg:px-10">
      <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[1.05fr_0.95fr]">
        <form
          onSubmit={handleSubmit}
          className="rounded-[32px] border border-white/10 bg-[#081124]/90 p-8 shadow-[0_30px_80px_-40px_rgba(0,245,255,0.35)] backdrop-blur-xl"
        >
          <div className="space-y-6">
            <div className="space-y-3">
              <span className="inline-flex rounded-full bg-[#002736] px-3 py-1 text-xs uppercase tracking-[0.28em] text-[#60efff]">
                Email threat analysis
              </span>
              <h1 className="text-3xl font-semibold text-white sm:text-4xl">
                Analyze phishing risk instantly
              </h1>
              <p className="max-w-2xl text-sm leading-7 text-gray-300 sm:text-base">
                Paste the email body or upload a file to detect phishing risk, confidence score, and red flags in one report.
              </p>
            </div>

            <div className="grid gap-6">
              <label className="block text-sm font-medium text-white">
                Upload email file
                <div className="relative mt-3 rounded-3xl border border-dashed border-white/15 bg-[#020617]/80 p-5 transition hover:border-cyan-400/50">
                  <input
                    type="file"
                    accept=".eml,.txt"
                    onChange={(e) => setFile(e.target.files?.[0] ?? null)}
                    className="absolute inset-0 h-full w-full cursor-pointer opacity-0 rounded-3xl"
                  />
                  <div className="flex flex-col items-center justify-center gap-2 text-center">
                    <span className="text-sm font-semibold text-[#60efff]">Drag & drop or click to upload</span>
                    <p className="text-xs text-gray-400">Supported files: .eml, .txt</p>
                    {file && (
                      <p className="mt-3 inline-flex rounded-full bg-white/5 px-3 py-1 text-sm text-emerald-300">
                        {file.name}
                      </p>
                    )}
                  </div>
                </div>
              </label>
            </div>
          </div>

          <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <button
              type="submit"
              disabled={loading}
              className="inline-flex w-full items-center justify-center rounded-full bg-cyan-400 px-8 py-4 text-sm font-semibold text-[#020617] transition hover:bg-cyan-300 disabled:cursor-not-allowed disabled:bg-white/20 sm:w-auto"
            >
              {loading ? "Analyzing..." : "Analyze email"}
            </button>
            <button
              type="button"
              onClick={handleReset}
              className="inline-flex w-full items-center justify-center rounded-full border border-white/10 bg-white/5 px-8 py-4 text-sm font-semibold text-white transition hover:border-cyan-300/50 sm:w-auto"
            >
              Reset form
            </button>
          </div>

          <p className="mt-4 text-sm text-gray-400">
            Plain text is optional if you upload a file. Upload a file for faster analysis.
          </p>
        </form>

        <section className="rounded-[32px] border border-white/10 bg-[#081124]/90 p-8 shadow-[0_30px_80px_-40px_rgba(0,245,255,0.35)] backdrop-blur-xl">
          <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h2 className="text-2xl font-semibold text-white">Analysis summary</h2>
              <p className="text-gray-400">Review secure detection details and risk indicators.</p>
            </div>
            <span className="inline-flex rounded-full bg-white/5 px-3 py-1 text-xs uppercase tracking-[0.28em] text-[#60efff]">
              {loading ? "Processing" : analyse ? "Latest result" : "Awaiting input"}
            </span>
          </div>

          {loading ? (
            <div className="rounded-3xl border border-cyan-500/10 bg-[#020617]/80 px-6 py-8 text-cyan-200">
              Analyzing email... please wait.
            </div>
          ) : error ? (
            <div className="rounded-3xl border border-red-500/10 bg-[#2b1119]/80 px-6 py-8 text-red-300">
              {error}
            </div>
          ) : analyse ? (
            <div className="space-y-6 text-white">
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="rounded-3xl border border-white/10 bg-[#020617]/80 p-5">
                  <p className="text-sm uppercase tracking-[0.28em] text-[#60efff]">Classification</p>
                  <p className="mt-3 text-xl font-semibold text-white">{analyse.result.classification}</p>
                </div>
                <div className="rounded-3xl border border-white/10 bg-[#020617]/80 p-5">
                  <p className="text-sm uppercase tracking-[0.28em] text-[#60efff]">Confidence</p>
                  <p className="mt-3 text-xl font-semibold text-white">{analyse.result.confidence}%</p>
                </div>
              </div>

              <div className="rounded-3xl border border-white/10 bg-[#020617]/80 p-6">
                <p className="text-sm uppercase tracking-[0.28em] text-[#60efff]">Reason</p>
                <p className="mt-3 text-gray-300 leading-7">{analyse.result.reason}</p>
              </div>

              <div className="rounded-3xl border border-white/10 bg-[#020617]/80 p-6">
                <div className="flex flex-wrap items-center gap-3">
                  <p className="text-sm uppercase tracking-[0.28em] text-[#60efff]">Status</p>
                  <span className={`rounded-full px-3 py-1 text-sm font-semibold ${analyse.isSpam ? "bg-red-500/10 text-red-300" : "bg-emerald-500/10 text-emerald-300"}`}>
                    {analyse.isSpam ? "Spam detected" : "Safe email"}
                  </span>
                </div>
                <div className="mt-5">
                  <p className="text-sm uppercase tracking-[0.28em] text-[#60efff]">Red Flags</p>
                  {analyse.result.red_flags.length > 0 ? (
                    <ul className="mt-3 list-disc space-y-2 pl-5 text-gray-300">
                      {analyse.result.red_flags.map((flag, index) => (
                        <li key={index}>{flag}</li>
                      ))}
                    </ul>
                  ) : (
                    <p className="mt-3 text-emerald-300">No red flags detected.</p>
                  )}
                </div>
              </div>
            </div>
          ) : (
            <div className="rounded-3xl border border-white/10 bg-[#020617]/80 px-6 py-8 text-gray-400">
              No analysis results yet. Submit an email or file to begin.
            </div>
          )}
        </section>
      </div>
    </div>
  );
}

export default AnalysePage;
