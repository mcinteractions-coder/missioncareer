import { createFileRoute, redirect } from "@tanstack/react-router";

export const Route = createFileRoute("/diwali-games")({
  beforeLoad: () => {
    throw redirect({ to: "/", statusCode: 301, replace: true });
  },
});