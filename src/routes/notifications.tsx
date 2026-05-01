import { createFileRoute } from "@tanstack/react-router";
import { StubPage } from "@/components/shared/StubPage";
export const Route = createFileRoute("/notifications")({
  component: () => <StubPage title="Notifikasi" subtitle="Notifikasi sistem & pesanan" />,
});
