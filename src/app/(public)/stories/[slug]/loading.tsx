export default function LoadingStory() {
  return (
    <div className="mx-auto max-w-3xl scroll-mt-24 px-4 py-10 sm:px-6 lg:px-8">
      <p role="status" className="font-editorial text-2xl text-primary">Loading story…</p>
      <div className="mt-6 aspect-video rounded-md bg-secondary-surface motion-safe:animate-pulse" />
    </div>
  );
}
