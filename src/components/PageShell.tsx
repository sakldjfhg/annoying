import type { ReactNode } from "react";

type PageShellProps = {
  title: string;
  subtitle?: string;
  children: ReactNode;
};

function PageShell({ title, subtitle, children }: PageShellProps) {
  return (
    <main className="page-shell">
      <section className="page-card">
        <header className="page-header">
          <p className="page-eyebrow">annoying secure portal</p>
          <h1>{title}</h1>
          {subtitle ? <p className="page-subtitle">{subtitle}</p> : null}
        </header>

        <div className="page-content">{children}</div>
      </section>
    </main>
  );
}

export default PageShell;
