import { ListingSkeleton } from "@/components/skeletons";

export default function Loading() {
  return (
    <main className="mx-auto flex w-full max-w-7xl flex-1 px-5 pb-18 pt-8 sm:px-8 lg:px-12">
      <ListingSkeleton />
    </main>
  );
}
