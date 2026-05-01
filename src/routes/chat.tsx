import { createFileRoute } from "@tanstack/react-router";
import { StubPage } from "@/components/shared/StubPage";
export const Route = createFileRoute("/chat")({
  component: () => <StubPage title="Chat Pelanggan" subtitle="Balas pesan dari pelanggan" />,
});
