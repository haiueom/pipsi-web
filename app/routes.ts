import { type RouteConfig, index, route } from "@react-router/dev/routes";

export default [
  index("routes/home.tsx"),
  route("hsr", "routes/hsr.tsx"),
  route("nte", "routes/nte.tsx"),
  route("gi", "routes/gi.tsx"),
  route("zzz", "routes/zzz.tsx"),
  route("api/releases", "routes/api.releases.ts"),
] satisfies RouteConfig;
