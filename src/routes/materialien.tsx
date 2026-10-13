import { createFileRoute, Outlet } from "@tanstack/react-router";

/** Layout route for /materialien – renders the overview (index) or a single material group. */
export const Route = createFileRoute("/materialien")({
  component: () => <Outlet />,
});
