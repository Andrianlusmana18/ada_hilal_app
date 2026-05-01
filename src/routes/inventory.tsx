import { createFileRoute } from "@tanstack/react-router";
import { StubPage } from "@/components/shared/StubPage";
export const Route = createFileRoute("/inventory")({
  component: () => <StubPage title="Stok & Inventori" subtitle="Kelola pergerakan stok produk" />,
});
