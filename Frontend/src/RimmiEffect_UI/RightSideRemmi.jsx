import { useSelector } from "react-redux";

const RightSideRemmi = () => {
  const { theme } = useSelector((store) => store.theme);
  return (
    <>
      <div
        className={`w-full px-2 py-2 rounded-2xl  flex flex-col  h-screen ${theme == "light" ? "bg-slate-950/30" : "light-panel"}`}
      >
        {/* rightside bar */}
        <div className={` p-6 w-full  rounded-full animate-pulse p-2 mb-2 mt-1 ${theme=="light"?"bg-gray-700 border-gray-700":"bg-gray-400 border-gray-400"}`}></div>
        <div className={`  h-40 rounded w-full mt-2 animate-pulse ${theme=="light"?"bg-gray-700":"bg-blue-900/15"}`}></div>
         <div className={`  h-40 rounded w-full mt-4 animate-pulse ${theme=="light"?"bg-gray-700":"bg-blue-900/15"}`}></div>
      </div>
    </>
  );
};
export default RightSideRemmi;
