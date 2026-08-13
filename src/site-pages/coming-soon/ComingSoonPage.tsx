type ComingSoonPageProps = {
  page: {
    eyebrow: string;
    title: string;
  };
};

export function ComingSoonPage({ page }: ComingSoonPageProps) {
  return (
    <section className="coming-soon-page section-shell">
      <p className="eyebrow">{page.eyebrow}</p>
      <h1>{page.title}</h1>
    </section>
  );
}
