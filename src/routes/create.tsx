import { createFileRoute, Outlet } from "@tanstack/react-router";

export const Route = createFileRoute("/create")({
  component: CreateLayout,
});

function CreateLayout() {
  return <Outlet />;
}

export function Header({ title, subtitle }: { title: string; subtitle?: string }) {
  return (
    <header className="ag-purple-header rounded-b-[28px] px-6 pb-7 pt-6">
      <h1 className="font-serif text-2xl text-white">{title}</h1>
      {subtitle && <p className="mt-1 text-sm text-white/70">{subtitle}</p>}
    </header>
  );
}