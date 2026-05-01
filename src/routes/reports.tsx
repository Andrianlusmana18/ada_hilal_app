import { createFileRoute } from "@tanstack/react-router";
import { StubPage } from "@/components/shared/StubPage";
export const Route = createFileRoute("/reports")({
  component: () => <StubPage title="Laporan & Pendapatan" subtitle="Analitik dan ekspor laporan" />,
});
