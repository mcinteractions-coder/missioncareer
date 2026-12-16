import { createFileRoute, redirect } from "@tanstack/react-router";

export const Route = createFileRoute("/steps-to-study-abroad")({
  beforeLoad: () => {
    throw redirect({ to: "/", hash: "process", statusCode: 301, replace: true });
  },
});