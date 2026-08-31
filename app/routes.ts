import { type RouteConfig, index, route } from "@react-router/dev/routes";

export default [
  index("routes/home.tsx"),
  route("hsr", "routes/hsr.tsx"),
  route("nte", "routes/nte.tsx"),
  route("gi", "routes/gi.tsx"),
  route("zzz", "routes/zzz.tsx"),
] satisfies RouteConfig;
