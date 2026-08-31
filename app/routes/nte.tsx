import type { Route } from "./+types/nte";
import { useState } from "react";

interface GitHubAsset {
  id: number;
  name: string;
  browser_download_url: string;
  size: number;
  content_type: string;
}

interface GitHubRelease {
  id: number;
  tag_name: string;
  name: string;
  published_at: string;
  assets: GitHubAsset[];
  body: string;
}

export function meta({}: Route.MetaArgs) {
  return [
    { title: "NTE Releases - Pipsi" },
    { name: "description", content: "Download the latest Pipsi Neverness to Everness releases" },
  ];
}

export async function loader() {
  const response = await fetch(
    "https://api.github.com/repos/Z4ee/Pipsi-NTE-Releases/releases?per_page=1",
    {
      headers: {
        Accept: "application/vnd.github.v3+json",
        "User-Agent": "Pipsi-Web",
      },
    }
  );
  
  if (!response.ok) {
    console.error(`GitHub API error: ${response.status} ${response.statusText}`);
    return { latestRelease: null };
  }
  
  const releases: GitHubRelease[] = await response.json();
  return { latestRelease: releases[0] || null };
}

function formatBytes(bytes: number): string {
  if (bytes === 0) return "0 B";
  const k = 1024;
  const sizes = ["B", "KB", "MB", "GB"];
  const i = Math.floor(Math.log(bytes) / Math.log(k));
  return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + " " + sizes[i];
}

function formatDate(dateString: string): string {
  return new Date(dateString).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

export default function NTE({ loaderData }: Route.ComponentProps) {
  const { latestRelease } = loaderData;
  
  const [releases, setReleases] = useState<GitHubRelease[]>(
    latestRelease ? [latestRelease] : []
  );
  const [page, setPage] = useState(2);
  const [isLoading, setIsLoading] = useState(false);
  const [hasMore, setHasMore] = useState(true);

  const loadOlderReleases = async () => {
    setIsLoading(true);
    
    try {
      const response = await fetch(
        `https://api.github.com/repos/Z4ee/Pipsi-NTE-Releases/releases?per_page=5&page=${page}`
      );
      
      if (!response.ok) {
        throw new Error("Failed to fetch older releases");
      }
      
      const olderReleases: GitHubRelease[] = await response.json();
      
      if (olderReleases.length < 5) {
        setHasMore(false);
      }
      
      setReleases((prev) => [...prev, ...olderReleases]);
      setPage((prev) => prev + 1);
    } catch (error) {
      console.error("Error loading older releases:", error);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-nb-blue flex flex-col items-center p-8">
      <div className="max-w-3xl w-full">
        {/* Header */}
        <div className="bg-nb-white border-4 border-nb-black shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] p-6 mb-8">
          <h1 className="text-4xl font-black mb-2">NTE Releases</h1>
          <p className="text-lg font-medium">Pipsi Neverness to Everness Release Archive</p>
        </div>

        {/* Release Cards */}
        {releases.length === 0 ? (
          <div className="bg-nb-white border-4 border-nb-black shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] p-8 mb-8">
            <p className="font-medium text-nb-black/70">No releases found.</p>
          </div>
        ) : (
          <div className="space-y-6 mb-8">
            {releases.map((release, index) => (
              <div
                key={release.id}
                className={`border-4 border-nb-black p-6 ${
                  index === 0
                    ? "bg-nb-white shadow-[8px_8px_0px_0px_rgba(0,0,0,1)]"
                    : "bg-nb-white/90 shadow-[4px_4px_0px_0px_rgba(0,0,0,0.5)]"
                }`}
              >
                <div className="flex items-center gap-3 mb-2 sm:mb-4">
                  <span className="bg-nb-yellow border-3 border-nb-black px-4 py-2 font-bold text-base">
                    {release.tag_name}
                  </span>
                  {index === 0 && (
                    <span className="bg-nb-green border-3 border-nb-black px-4 py-2 font-bold text-base">
                      LATEST
                    </span>
                  )}
                  <span className="hidden sm:inline text-nb-black/60 font-medium">
                    {formatDate(release.published_at)}
                  </span>
                </div>
                <p className="sm:hidden text-nb-black/60 font-medium mb-4 mt-2">
                  {formatDate(release.published_at)}
                </p>

                <h2 className="text-xl font-bold mb-4">{release.name || release.tag_name}</h2>

                {release.assets.length === 0 ? (
                  <p className="font-medium text-nb-black/70 mb-4">No assets available.</p>
                ) : (
                  <div className="space-y-2 mb-4">
                    {release.assets.map((asset) => (
                      <a
                        key={asset.id}
                        href={asset.browser_download_url}
                        className="flex items-center justify-between bg-nb-green border-3 border-nb-black shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] p-3 hover:translate-x-[1px] hover:translate-y-[1px] hover:shadow-[1px_1px_0px_0px_rgba(0,0,0,1)] transition-all"
                      >
                        <div className="flex items-center gap-3">
                          <span className="text-xl">📦</span>
                          <div>
                            <p className="font-bold">{asset.name}</p>
                            <p className="text-sm font-medium text-nb-black/70">
                              {formatBytes(asset.size)}
                            </p>
                          </div>
                        </div>
                        <span className="bg-nb-white border-2 border-nb-black px-3 py-1 font-bold text-sm">
                          <span className="hidden sm:inline">Download </span>↓
                        </span>
                      </a>
                    ))}
                  </div>
                )}

                {/* Release Notes */}
                {release.body && (
                  <div className="bg-nb-pink border-3 border-nb-black p-4">
                    <h4 className="font-bold mb-2">Release Notes</h4>
                    <div className="font-medium text-sm whitespace-pre-wrap">{release.body}</div>
                  </div>
                )}
              </div>
            ))}
          </div>
        )}

        {/* Load Older Versions Button */}
        {hasMore && releases.length > 0 && (
          <div className="mb-8">
            <button
              onClick={loadOlderReleases}
              disabled={isLoading}
              className="w-full bg-nb-purple border-4 border-nb-black px-6 py-4 font-bold text-lg shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] transition-all disabled:opacity-70 disabled:cursor-not-allowed"
            >
              {isLoading ? "Loading..." : "Load Older Versions ↓"}
            </button>
          </div>
        )}

        {/* Back Link */}
        <a
          href="/"
          className="inline-block bg-nb-orange border-4 border-nb-black px-6 py-3 font-bold shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] transition-all"
        >
          ← Back to Home
        </a>
      </div>
    </div>
  );
}
