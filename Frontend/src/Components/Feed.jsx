import PagePanel from "./PagePanel.jsx";
import CreatePost from "./CreatePost";
import Tweets from "./Tweets";
import { useDispatch, useSelector } from "react-redux";
import { getIsActive } from "../redux/tweetSlice.js";
import Typewriter from "./TypeWriter.jsx";

const Feed = () => {
  const { tweet, isActive } = useSelector((store) => store?.tweet);
  const theme = useSelector((store) => store.theme.theme);
  const isLight = theme == "light";
  const dispatch = useDispatch();

  return (
    <PagePanel fixedHeight>
      <div className="flex flex-col border-b border-inherit p-4">
        <h1 className="text-2xl font-black">Home</h1>
        <p
          className={`text-sm ${isLight ? "text-slate-400" : "text-slate-500"}`}
        >
          <Typewriter
            word="Fresh posts from your circle"
            className="text-sm"
          />
        </p>
      </div>

      <div
        className={`grid grid-cols-2 border-b border-inherit ${
          isLight ? "bg-slate-900/90" : "bg-cloud/95"
        }`}
      >
        <button
          type="button"
          onClick={() => dispatch(getIsActive(true))}
          className={`group flex cursor-pointer justify-center text-center transition hover:bg-sky-500/10 ${
            isActive
              ? "text-sky-500"
              : isLight
                ? "text-slate-400"
                : "text-slate-500"
          }`}
        >
          <span className="relative px-4 py-4 text-base font-black">
            For you
            {isActive && (
              <span className="absolute bottom-0 left-1/2 h-1 w-12 -translate-x-1/2 rounded-full bg-[#1D9BF0]" />
            )}
          </span>
        </button>

        <button
          type="button"
          onClick={() => dispatch(getIsActive(false))}
          className={`group flex cursor-pointer justify-center text-center transition hover:bg-sky-500/10 ${
            !isActive
              ? "text-sky-500"
              : isLight
                ? "text-slate-400"
                : "text-slate-500"
          }`}
        >
          <span className="relative px-4 py-4 text-base font-black">
            Following
            {!isActive && (
              <span className="absolute bottom-0 left-1/2 h-1 w-12 -translate-x-1/2 rounded-full bg-[#1D9BF0]" />
            )}
          </span>
        </button>
      </div>

      <section
        aria-label="Posts"
        className="custom-scrollbar min-h-0 flex-1 overflow-y-auto overscroll-contain rounded-b-2xl"
      >
        <CreatePost />
        {tweet?.map((tweet) => (
          <Tweets key={tweet?._id} tweet={tweet} />
        ))}
      </section>
    </PagePanel>
  );
};

export default Feed;
