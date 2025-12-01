import FileUpload from "./dashboard/components/FileUpload";

export default function Home() {
  return (
    <div className="min-h-screen bg-linear-to-br from-slate-50 via-purple-50 to-pink-50">
      {/* Simple Header */}
      <header className="bg-white/80 backdrop-blur-sm border-b border-gray-200 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-linear-to-br from-purple-500 to-pink-500 rounded-xl flex items-center justify-center shadow-lg">
              <svg
                className="w-6 h-6 text-white"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"
                />
              </svg>
            </div>
            <div>
              <h1 className="text-xl font-bold text-gray-800">Bloom</h1>
              <p className="text-xs text-gray-500">Free Dashboard Generator</p>
            </div>
          </div>
          <div className="flex items-center gap-2 text-sm text-gray-600">
            <span className="hidden sm:inline">✨ Powered by AI</span>
            <span className="px-3 py-1 bg-green-100 text-green-700 rounded-full font-medium text-xs">
              100% Free
            </span>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-6 py-12">
        {/* Hero Section - Compact */}
        <div className="text-center mb-12 space-y-4">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-800">
            Boooring Data {"=>"}
            <span className="bg-linear-to-r from-purple-600 to-pink-600 text-transparent bg-clip-text">
              {" "}
              Beautiful Dashboard
            </span>
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Upload your data, get AI-powered insights and interactive
            visualizations instantly.
            <br /> No signup required.
          </p>
        </div>

        {/* Main Tool Area */}
        <div className="max-w-5xl mx-auto">
          <FileUpload />
        </div>

        {/* Quick Info Cards Below */}
        <div className="grid md:grid-cols-3 gap-6 mt-16 max-w-5xl mx-auto">
          <InfoCard
            icon="⚡"
            title="Instant Results"
            description="Upload boring data and get your dashboard in seconds"
          />
          <InfoCard
            icon="🤖"
            title="AI-Powered"
            description="Smart chart recommendations based on your data"
          />
          <InfoCard
            icon="🔒"
            title="Private & Secure"
            description="Your data never leaves your browser"
          />
        </div>

        {/* How to Use - Simple */}
        <div className="mt-20 max-w-4xl mx-auto">
          <h3 className="text-2xl font-bold text-gray-800 text-center mb-8">
            How It Works
          </h3>
          <div className="grid md:grid-cols-3 gap-8">
            <SimpleStep
              number="1"
              text="Upload your CSV,XLSM,XSLX file (max 10MB)"
            />
            <SimpleStep
              number="2"
              text="AI analyzes and suggests visualizations"
            />
            <SimpleStep
              number="3"
              text="Select charts and export your dashboard"
            />
          </div>
        </div>

        {/* Example Use Cases */}
        <div className="mt-20 bg-white rounded-2xl shadow-sm border border-gray-200 p-8 max-w-4xl mx-auto">
          <h3 className="text-xl font-bold text-gray-800 mb-6 text-center">
            Perfect For:
          </h3>
          <div className="grid sm:grid-cols-2 md:grid-cols-4 gap-4">
            <UseCaseTag text="📊 Sales Data" />
            <UseCaseTag text="📈 Analytics Reports" />
            <UseCaseTag text="💰 Financial Data" />
            <UseCaseTag text="👥 User Metrics" />
            <UseCaseTag text="🛒 E-commerce Stats" />
            <UseCaseTag text="📉 Survey Results" />
            <UseCaseTag text="🌐 Web Traffic" />
            <UseCaseTag text="📱 App Analytics" />
          </div>
        </div>
      </main>

      {/* Minimal Footer */}
      <footer className="mt-20 py-8 border-t border-gray-200 bg-white/50">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-gray-600">
            <p>© 2024 Bloom • Built with ❤️ for data enthusiasts</p>
            <div className="flex items-center gap-6">
              <a href="#" className="hover:text-purple-600 transition">
                About
              </a>
              <a href="#" className="hover:text-purple-600 transition">
                Privacy
              </a>
              <a href="#" className="hover:text-purple-600 transition">
                GitHub
              </a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

function InfoCard({
  icon,
  title,
  description,
}: {
  icon: string;
  title: string;
  description: string;
}) {
  return (
    <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200 hover:shadow-md transition">
      <div className="text-3xl mb-3">{icon}</div>
      <h4 className="font-semibold text-gray-800 mb-2">{title}</h4>
      <p className="text-sm text-gray-600">{description}</p>
    </div>
  );
}

function SimpleStep({ number, text }: { number: string; text: string }) {
  return (
    <div className="flex items-start gap-4">
      <div className="w-8 h-8 bg-linear-to-br from-purple-500 to-pink-500 rounded-full flex items-center justify-center text-white font-bold shrink-0 shadow-md">
        {number}
      </div>
      <p className="text-gray-700 pt-1">{text}</p>
    </div>
  );
}

function UseCaseTag({ text }: { text: string }) {
  return (
    <div className="px-4 py-2 bg-linear-to-r from-purple-50 to-pink-50 rounded-lg text-center text-sm font-medium text-gray-700 border border-purple-100">
      {text}
    </div>
  );
}
