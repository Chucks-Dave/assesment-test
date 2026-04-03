export function ListingSkeleton() {
  return (
    <section className="w-full animate-pulse space-y-8">
      <div className="rounded-[2rem] border border-black/6 bg-[var(--panel-strong)] px-6 py-8 shadow-[0_35px_80px_-40px_rgba(28,50,43,0.38)]">
        <div className="h-4 w-44 rounded-full bg-[var(--surface-soft)]" />
        <div className="mt-5 h-16 max-w-3xl rounded-[1.5rem] bg-[var(--surface-soft)]" />
        <div className="mt-4 h-6 max-w-2xl rounded-full bg-[var(--surface-soft)]" />
        <div className="mt-8 grid gap-4 sm:grid-cols-3">
          {Array.from({ length: 3 }).map((_, index) => (
            <div
              key={index}
              className="h-28 rounded-[1.5rem] bg-[var(--surface-soft)]"
            />
          ))}
        </div>
      </div>

      <div className="rounded-[2rem] border border-black/6 bg-[var(--panel-strong)] p-6 shadow-[0_25px_65px_-42px_rgba(28,50,43,0.35)]">
        <div className="h-4 w-36 rounded-full bg-[var(--surface-soft)]" />
        <div className="mt-5 grid gap-4 lg:grid-cols-[minmax(0,1.35fr)_minmax(15rem,0.9fr)_auto]">
          <div className="h-12 rounded-[1rem] bg-[var(--surface-soft)]" />
          <div className="h-12 rounded-[1rem] bg-[var(--surface-soft)]" />
          <div className="h-12 rounded-full bg-[var(--surface-soft)]" />
        </div>
      </div>

      <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4">
        {Array.from({ length: 8 }).map((_, index) => (
          <div
            key={index}
            className="rounded-[2rem] border border-black/6 bg-[var(--panel-strong)] p-4 shadow-[0_25px_65px_-42px_rgba(28,50,43,0.35)]"
          >
            <div className="aspect-[4/3] rounded-[1.5rem] bg-[var(--surface-soft)]" />
            <div className="mt-5 h-4 w-20 rounded-full bg-[var(--surface-soft)]" />
            <div className="mt-4 h-8 rounded-full bg-[var(--surface-soft)]" />
            <div className="mt-4 h-4 w-40 rounded-full bg-[var(--surface-soft)]" />
            <div className="mt-6 h-12 rounded-[1rem] bg-[var(--surface-soft)]" />
          </div>
        ))}
      </div>
    </section>
  );
}

export function DetailSkeleton() {
  return (
    <section className="w-full animate-pulse space-y-6">
      <div className="h-16 rounded-[1.75rem] border border-black/6 bg-[var(--panel-strong)] shadow-[0_25px_60px_-38px_rgba(28,50,43,0.32)]" />
      <div className="grid gap-6 lg:grid-cols-[minmax(0,1.05fr)_minmax(22rem,0.95fr)]">
        <div className="rounded-[2rem] border border-black/6 bg-[var(--panel-strong)] p-5 shadow-[0_30px_80px_-44px_rgba(28,50,43,0.4)]">
          <div className="aspect-[4/3] rounded-[1.5rem] bg-[var(--surface-soft)]" />
          <div className="mt-4 grid gap-3 sm:grid-cols-3">
            {Array.from({ length: 3 }).map((_, index) => (
              <div
                key={index}
                className="aspect-[4/3] rounded-[1.2rem] bg-[var(--surface-soft)]"
              />
            ))}
          </div>
        </div>
        <div className="rounded-[2rem] border border-black/6 bg-[var(--panel-strong)] p-8 shadow-[0_30px_80px_-44px_rgba(28,50,43,0.4)]">
          <div className="h-4 w-28 rounded-full bg-[var(--surface-soft)]" />
          <div className="mt-4 h-16 rounded-[1.2rem] bg-[var(--surface-soft)]" />
          <div className="mt-4 h-6 rounded-full bg-[var(--surface-soft)]" />
          <div className="mt-8 grid gap-4 sm:grid-cols-2">
            <div className="h-32 rounded-[1.5rem] bg-[var(--surface-soft)]" />
            <div className="h-32 rounded-[1.5rem] bg-[var(--surface-soft)]" />
          </div>
          <div className="mt-8 grid gap-4 sm:grid-cols-2">
            {Array.from({ length: 6 }).map((_, index) => (
              <div
                key={index}
                className="h-24 rounded-[1.4rem] bg-[var(--surface-soft)]"
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
