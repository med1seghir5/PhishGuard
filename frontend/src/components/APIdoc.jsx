function APIdoc() {
  return (
    <div className="background-grille-lumineuse min-h-screen px-4 py-10 text-white sm:px-6 lg:px-10">
      <div className="mx-auto max-w-7xl space-y-10">
        <header className="rounded-3xl bg-[#111827]/80 border border-[#2a3448] p-8 shadow-xl sm:p-10">
          <div className="flex flex-col gap-4">
            <span className="text-[#00f5ff] uppercase tracking-[0.3em] text-sm font-semibold">
              API Documentation
            </span>
            <h1 className="text-3xl font-bold sm:text-4xl">
              Email analysis & phishing detection
            </h1>
            <p className="text-gray-300 max-w-3xl leading-7">
              Our API exposes a single POST endpoint to analyze an email and determine whether the message is spam or phishing. Send content as a file or raw text for fast, secure detection.
            </p>
          </div>
        </header>

        <section className="grid gap-8 lg:grid-cols-2">
          <div className="rounded-3xl bg-[#111827]/80 border border-[#2a3448] p-8 shadow-md">
            <h2 className="text-2xl font-semibold text-[#00f5ff] mb-4">Primary endpoint</h2>
            <div className="space-y-4">
              <div>
                <span className="text-sm text-gray-400 uppercase">URL</span>
                <p className="text-white font-semibold">POST http://localhost:3000/analyse</p>
              </div>
              <div>
                <span className="text-sm text-gray-400 uppercase">Description</span>
                <p className="text-gray-300">
                  Analyzes email content and returns classification, confidence, a French explanation, and detected risk flags.
                </p>
              </div>
              <div>
                <span className="text-sm text-gray-400 uppercase">CORS</span>
                <p className="text-gray-300">Allowed origin: http://localhost:5173</p>
              </div>
            </div>
          </div>

          <div className="rounded-3xl bg-[#111827]/80 border border-[#2a3448] p-8 shadow-md">
            <h2 className="text-2xl font-semibold text-[#00f5ff] mb-4">Form fields</h2>
            <div className="space-y-4 text-gray-300">
              <div>
                <strong className="text-white">emailFile</strong>
                <p className="text-sm">Upload as multipart/form-data. Required if raw text is not provided.</p>
              </div>
              <div>
                <strong className="text-white">email</strong>
                <p className="text-sm">Raw email text. Optional when a file is uploaded.</p>
              </div>
            </div>
          </div>
        </section>

        <section className="rounded-3xl bg-[#111827]/80 border border-[#2a3448] p-8 shadow-md">
          <h2 className="text-2xl font-semibold text-[#00f5ff] mb-6">Expected response</h2>
          <p className="text-gray-300 mb-5">
            On success, the API returns a JSON object with the analysis result and status.
          </p>

          <pre className="bg-[#0f172a] rounded-2xl p-6 overflow-x-auto text-sm text-[#d6deeb] border border-[#2a3448]">
{`{
  "message": "email analysed successfully",
  "result": {
    "classification": "spam" | "normal",
    "confidence": 0-100,
    "reason": "Short explanation in French",
    "red_flags": ["flag1", "flag2"]
  },
  "isSpam": true | false
}`}
          </pre>

          <div className="grid gap-4 md:grid-cols-3 mt-6 text-gray-300">
            <div className="rounded-2xl bg-[#111827] border border-[#233652] p-4">
              <h3 className="text-sm uppercase text-[#00f5ff] mb-2">classification</h3>
              <p>Returned value: <strong>spam</strong> or <strong>normal</strong>.</p>
            </div>
            <div className="rounded-2xl bg-[#111827] border border-[#233652] p-4">
              <h3 className="text-sm uppercase text-[#00f5ff] mb-2">confidence</h3>
              <p>Score between 0 and 100.</p>
            </div>
            <div className="rounded-2xl bg-[#111827] border border-[#233652] p-4">
              <h3 className="text-sm uppercase text-[#00f5ff] mb-2">red_flags</h3>
              <p>Detected risk indicators. Empty if the email is normal.</p>
            </div>
          </div>
        </section>

        <section className="grid gap-8 lg:grid-cols-2">
          <div className="rounded-3xl bg-[#111827]/80 border border-[#2a3448] p-8 shadow-md">
            <h2 className="text-2xl font-semibold text-[#00f5ff] mb-4">Error handling</h2>
            <div className="space-y-4 text-gray-300">
              <div>
                <p className="font-semibold text-white">400 Bad Request</p>
                <p>Missing required email content.</p>
              </div>
              <div>
                <p className="font-semibold text-white">500 Internal Server Error</p>
                <p>Server or model processing issue.</p>
              </div>
            </div>
          </div>

          <div className="rounded-3xl bg-[#111827]/80 border border-[#2a3448] p-8 shadow-md">
            <h2 className="text-2xl font-semibold text-[#00f5ff] mb-4">Request example</h2>
            <pre className="bg-[#0f172a] rounded-2xl p-6 overflow-x-auto text-sm text-[#d6deeb] border border-[#2a3448]">
{`const formData = new FormData();
formData.append('emailFile', file);

const response = await fetch('http://localhost:3000/analyse', {
  method: 'POST',
  body: formData,
});

const data = await response.json();
console.log(data);`}
            </pre>
          </div>
        </section>

        <section className="rounded-3xl bg-[#111827]/80 border border-[#2a3448] p-8 shadow-md">
          <h2 className="text-2xl font-semibold text-[#00f5ff] mb-4">Important notes</h2>
          <ul className="list-disc pl-5 space-y-3 text-gray-300">
            <li>The API uses an AI model to analyze email content and identify phishing signals.</li>
            <li>Send email content in French or English; the model response includes a reason in French.</li>
            <li>To test from the frontend, use the Analyze page.</li>
          </ul>
        </section>
      </div>
    </div>
  );
}

export default APIdoc;
