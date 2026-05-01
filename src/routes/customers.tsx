import { createFileRoute } from "@tanstack/react-router";
import { StubPage } from "@/components/shared/StubPage";
export const Route = createFileRoute("/customers")({
  component: () => <StubPage title="Data Pelanggan" subtitle="Database pelanggan ADA HILAL" />,
});
