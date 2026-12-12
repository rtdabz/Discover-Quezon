export default function LoadingDestination() {
  return (
    <div className="mx-auto max-w-6xl scroll-mt-24 px-4 py-10 sm:px-6 lg:px-8">
      <p role="status" className="font-editorial text-2xl text-primary">Loading destination…</p>
      <div className="mt-6 aspect-[5/4] rounded-2xl bg-secondary-surface motion-safe:animate-pulse sm:aspect-[2/1]" />
    </div>
  );
}
