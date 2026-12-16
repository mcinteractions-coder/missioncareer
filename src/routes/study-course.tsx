import { createFileRoute, redirect } from "@tanstack/react-router";

export const Route = createFileRoute("/study-course")({
  beforeLoad: () => {
    throw redirect({ to: "/", hash: "destinations", statusCode: 301, replace: true });
  },
});