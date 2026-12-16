import { createFileRoute, redirect } from "@tanstack/react-router";

export const Route = createFileRoute("/why-study-abroad")({
  beforeLoad: () => {
    throw redirect({ to: "/", hash: "about", statusCode: 301, replace: true });
  },
});