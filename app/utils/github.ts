import { Octokit } from "octokit";

declare global {
	interface CloudflareEnv {
		GITHUB_TOKEN?: string;
	}
}

export interface GitHubRelease {
	id: number;
	tag_name: string;
	name: string | null;
	published_at: string;
	assets: {
		id: number;
		name: string;
		browser_download_url: string;
		size: number;
		content_type: string;
	}[];
	body: string | null;
}

export async function fetchReleases(
	owner: string,
	repo: string,
	perPage: number = 1,
	page: number = 1,
	token?: string
): Promise<GitHubRelease[]> {
	const octokit = new Octokit(token ? { auth: token } : {});

	try {
		const response = await octokit.request("GET /repos/{owner}/{repo}/releases", {
			owner,
			repo,
			per_page: perPage,
			page,
			headers: {
				"X-GitHub-Api-Version": "2022-11-28",
			},
		});

		return response.data as GitHubRelease[];
	} catch (error) {
		console.error(`GitHub API error for ${owner}/${repo}:`, error);
		return [];
	}
}
