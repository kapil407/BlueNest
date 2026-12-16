import { Suspense, useEffect, useState, lazy } from "react";
const LeftSideBar = lazy(() => import("./LeftSideBar.jsx"));
const RightSideBar = lazy(() => import("./RightSideBar.jsx"));
import LeftSideRemmi from "../RimmiEffect_UI/LeftSideRemmi.jsx";
import RightSideRemmi from "../RimmiEffect_UI/RightSideRemmi.jsx";
import FeedRemmi from "../RimmiEffect_UI/Temp.jsx";
import { Outlet, useNavigate } from "react-router-dom";
import { useSelector } from "react-redux";
import useOtherUsers from "../hooks/useOtherUsers.js";
import useGetTweets from "../hooks/useGetTweets.js";
import TokenRotation from "./TokenRotation.js";

const Home = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);
  // const navigate = useNavigate();
  const { user, otherUsers } = useSelector((store) => store.user);
  const theme = useSelector((store) => store.theme.theme);

  useOtherUsers();
  useGetTweets();
  useEffect(() => {
    if (!user) {
      navigate("/login");
    }
  }, [user, navigate]);

  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
    }, 1000); // 500ms fallback show karega

    return () => clearTimeout(timer);
  }, []);

  if (!user) {
    return null;
  }

  return (
    <>
      <TokenRotation />
      <div
        className={`h-screen w-full overflow-hidden ${
          theme == "light"
            ? "bg-slate-950 text-slate-100 "
            : "bg-slate-100 text-slate-950"
        }`}
        style={{
          backgroundImage: "url(/BackgroundImageForWholeApp.jpg)",
          backgroundSize: "cover",
          backgroundPosition: "center",
          backgroundRepeat: "no-repeat",
        }}
      >
        <div className="mx-auto grid h-full w-full max-w-[1660px] grid-cols-[minmax(260px,1fr)_760px_minmax(260px,1fr)]">
          <aside
            className={`h-screen border-r px-3 py-4 block ${
              theme == "light"
                ? "border-slate-800 bg-slate-950/90 "
                : "border-slate-200 bg-white/80"
            }`}
          >
            <Suspense fallback={<LeftSideRemmi />}>
              {loading ? <LeftSideRemmi /> : <LeftSideBar />}
            </Suspense>
          </aside>

          <main className="h-screen min-w-0  overflow-y-auto custom-scrollbar">
            <Suspense fallback={<FeedRemmi />}>
              <Outlet />
            </Suspense>
          </main>

          <aside
            className={`h-screen border-l py-4 pl-8 pr-4 block ${
              theme == "light"
                ? "border-slate-800 bg-slate-950/70"
                : " border-slate-200 bg-white/60"
            }`}
          >
            <Suspense fallback={<RightSideRemmi />}>
              {loading ? <RightSideRemmi /> : <RightSideBar otherUsers={otherUsers} />}
            </Suspense>
          </aside>
        </div>
        {/* <ThemeToggle /> */}
      </div>
    </>
  );
};

export default Home;
