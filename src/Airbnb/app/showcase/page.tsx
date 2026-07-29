export default function ShowcasePage() {
  return (
    <main className="min-h-screen bg-background p-4 md:p-6">
      <div className="mx-auto max-w-6xl rounded-2xl border border-zinc-200 bg-white p-3 shadow-sm">
        <h1 className="mb-3 text-2xl text-zinc-900">Airbnb Showcase</h1>
        <p className="mb-4 text-sm text-zinc-600">
          Interactive HTML preview of the completed UI architecture.
        </p>
        <iframe
          src="/airbnb-showcase.html"
          title="Airbnb UI Showcase"
          className="h-[80vh] w-full rounded-xl border border-zinc-200"
        />
      </div>
    </main>
  );
}
