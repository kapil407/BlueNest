import { useSelector } from "react-redux";

const FeedRemmi = () => {
  const isDark = useSelector((store) => store.theme.theme === "light");

  return (
    <div
      role="status"
      aria-label="Loading feed"
      className={`h-full w-full py-4 ${isDark ? "bg-slate-950/90" : "bg-slate-100/90"}`}
    >
      <div
        aria-hidden="true"
        className={`flex h-full flex-col overflow-hidden rounded-2xl border *:shrink-0 ${
          isDark
            ? "border-slate-700 bg-slate-900/90 text-slate-400/25"
            : "border-slate-200 bg-slate-50/90 text-slate-500/20"
        }`}
      >
        <div className="border-b border-inherit p-4">
          <div className="feed-shimmer my-1 h-6 w-20" />
          <div className="feed-shimmer mt-2 h-3 w-48" />
        </div>

        <div className="grid h-14 grid-cols-2 place-items-center border-b border-inherit">
          <div className="feed-shimmer h-4 w-16" />
          <div className="feed-shimmer h-4 w-20" />
        </div>

        <div className="flex gap-3 border-b border-inherit p-4">
          <div className="feed-shimmer size-14 rounded-full" />
          <div className="flex-1">
            <div className="feed-shimmer mt-5 h-5 w-2/5" />
            <div className="mt-20 flex items-center justify-between">
              <div className="feed-shimmer size-6" />
              <div className="feed-shimmer h-9 w-28 rounded-full" />
              <div className="feed-shimmer h-11 w-24 rounded-full" />
            </div>
          </div>
        </div>

        {[0, 1, 2].map((index) => (
          <div key={index} className="flex gap-3 border-b border-inherit p-4">
            <div className="feed-shimmer size-12 rounded-full" />
            <div className="flex-1 space-y-3 pt-1">
              <div className="feed-shimmer h-4 w-1/3" />
              <div className="feed-shimmer h-3 w-5/6" />
              <div className="feed-shimmer h-3 w-3/5" />
              <div className="feed-shimmer aspect-video rounded-2xl" />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default FeedRemmi;
