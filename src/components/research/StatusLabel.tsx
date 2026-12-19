const styles = {
  ongoing: "bg-lime-soft text-forest-900",
  completed: "bg-mist text-forest-900",
  published: "bg-forest-900 text-lime",
  project: "bg-mist text-forest-900",
} as const;
const dots = { ongoing: "bg-leaf", completed: "bg-forest-900/50", published: "bg-lime", project: "bg-forest-900/50" } as const;

export function StatusLabel({ status, label }: { status: keyof typeof styles; label: string }) {
  return (
    <span className={`inline-flex items-center gap-2 rounded-full px-3 py-1 text-[0.75rem] font-semibold ${styles[status]}`}>
      <span aria-hidden className={`h-1.5 w-1.5 rounded-full ${dots[status]}`} />
      {label}
    </span>
  );
}
