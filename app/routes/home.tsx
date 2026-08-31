import type { Route } from "./+types/home";
import { Link } from "react-router";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "Pipsi - Download Center" },
    { name: "description", content: "Download the latest Pipsi releases" },
  ];
}

export default function Home() {
  return (
    <div className="min-h-screen bg-nb-yellow flex flex-col items-center justify-center p-8">
      <div className="max-w-2xl w-full">
        {/* Main Card */}
        <div className="bg-nb-white border-4 border-nb-black shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] p-8 mb-8">
          <h1 className="text-6xl font-black mb-4 tracking-tight">
            PIPSI
          </h1>
          <p className="text-xl mb-8 font-medium">
            Your gateway to the latest releases. Fast, simple, and always up-to-date.
          </p>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-4">
            <Link
              to="/hsr"
              className="inline-block bg-nb-pink border-4 border-nb-black px-8 py-4 text-lg font-bold shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] transition-all text-center"
            >
              HSR Releases →
            </Link>
            <Link
              to="/zzz"
              className="inline-block bg-nb-orange border-4 border-nb-black px-8 py-4 text-lg font-bold shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] transition-all text-center"
            >
              ZZZ Releases →
            </Link>
            <Link
              to="/gi"
              className="inline-block bg-nb-green border-4 border-nb-black px-8 py-4 text-lg font-bold shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] transition-all text-center"
            >
              GI Releases →
            </Link>
            <Link
              to="/nte"
              className="inline-block bg-nb-blue border-4 border-nb-black px-8 py-4 text-lg font-bold shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] transition-all text-center"
            >
              NTE Releases →
            </Link>
          </div>
        </div>

        {/* Info Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="bg-nb-blue border-4 border-nb-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] p-6">
            <h3 className="text-2xl font-bold mb-2">⚡ Fast</h3>
            <p className="font-medium">Direct downloads from GitHub. No redirects, no waiting.</p>
          </div>
          <div className="bg-nb-green border-4 border-nb-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] p-6">
            <h3 className="text-2xl font-bold mb-2">🔄 Updated</h3>
            <p className="font-medium">Always fetches the latest release automatically.</p>
          </div>
        </div>

        {/* Footer */}
        <p className="text-center mt-8 font-medium text-nb-black/70">
          Mirrored from GitHub Releases
        </p>
      </div>
    </div>
  );
}
