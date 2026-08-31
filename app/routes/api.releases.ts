import type { Route } from "./+types/api.releases";
import { fetchReleases } from "~/utils/github";

export async function loader({ request, context }: Route.LoaderArgs) {
	const url = new URL(request.url);
	const owner = url.searchParams.get("owner");
	const repo = url.searchParams.get("repo");
	const perPage = parseInt(url.searchParams.get("perPage") || "5");
	const page = parseInt(url.searchParams.get("page") || "1");

	if (!owner || !repo) {
		return [];
	}

	const releases = await fetchReleases(
		owner,
		repo,
		perPage,
		page,
		context.cloudflare.env.GITHUB_TOKEN
	);

	return releases;
}
