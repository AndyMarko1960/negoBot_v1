interface PageShellProps {
  title: string;
  statement: string;
  children?: React.ReactNode;
  comingSoon?: boolean;
}

export default function PageShell({ title, statement, children, comingSoon = false }: PageShellProps) {
  return (
    <div className="px-8 py-8 max-w-5xl">
      {/* Page header */}
      <div className="mb-6 pb-4 border-b border-[#E5E7EB]">
        <h1 className="text-[14px] font-semibold text-[#111827]">{title}</h1>
        <p className="text-[11px] text-[#6B7280] mt-1 max-w-2xl">{statement}</p>
      </div>

      {comingSoon ? (
        <div className="border border-dashed border-[#E5E7EB] rounded-lg p-10 text-center">
          <p className="text-[11px] text-[#9CA3AF]">This page will be built in Phase B.</p>
        </div>
      ) : (
        children
      )}
    </div>
  );
}
