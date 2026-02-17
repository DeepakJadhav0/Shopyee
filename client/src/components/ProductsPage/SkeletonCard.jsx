import Skeleton from "react-loading-skeleton"
import "react-loading-skeleton/dist/skeleton.css";

export default function SkeletonCard({i}) {
  return (
    <div key={i} className="bg-white w-full sm:w-80 md:w-72 lg:w-80 rounded-xl px-4 flex flex-col gap-3 shadow-md">
      <Skeleton className="h-56 w-full rounded-lg" />
      <Skeleton count={3} className="w-full" />
      <Skeleton className="h-10 w-full rounded-lg mt-2" />
    </div>
  )
}
