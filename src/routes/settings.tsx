import { createFileRoute } from "@tanstack/react-router";
import { StubPage } from "@/components/shared/StubPage";
export const Route = createFileRoute("/settings")({
  component: () => <StubPage title="Pengaturan Toko" subtitle="Profil toko, pembayaran & pengiriman" />,
});
