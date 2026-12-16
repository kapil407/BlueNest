import { useSelector } from "react-redux";
import store from "../redux/store";

const LeftSideRemmi = () => {
  
  const {theme}=useSelector(store=>store.theme);
  return <>
         <div
          className={`w-[70%] px-2 py-2 rounded-2xl border border-slate-600 gap-5 h-full flex flex-col mt-1 gap-3 ${theme == "light" ? "bg-slate-950/30" : "light-panel"}`}
        >
          {/* leftside bar */}
          <div className={`w-15 p-6 rounded-full animate-pulse mb-4 ${theme=="light"?"bg-gray-700":"bg-blue-900/15"}`}>
            {/* Home */}
          </div>
          <div className={`w-45 p-6 rounded-full animate-pulse mt-2 ${theme=="light"?"bg-gray-700":"bg-blue-900/15"}`}>
            {/* Home */}
          </div>
          <div className={`w-45 p-6 rounded-full animate-pulse ${theme=="light"?"bg-gray-700":"bg-blue-900/15"}`}>
            {/* Home */}
          </div>
          <div className={`w-45 p-6 rounded-full animate-pulse ${theme=="light"?"bg-gray-700":"bg-blue-900/15"}`}>
            {/* Home */}
          </div>
            <div className={`w-45 p-6 rounded-full animate-pulse ${theme=="light"?"bg-gray-700":"bg-blue-900/15"}`}>
            {/* Home */}
          </div>
           <div className={`w-45 p-6 rounded-full animate-pulse ${theme=="light"?"bg-gray-700":"bg-blue-900/15"}`}>
            {/* Home */}
          </div>
          <div className={`w-45 p-6 rounded-full animate-pulse ${theme=="light"?"bg-gray-700":"bg-blue-900/15"}`}>
            {/* Home */}
          </div>
            <div className={`w-55 h-30 p-6 mt-4 rounded-xl animate-pulse ${theme=="light"?"bg-gray-700":"bg-blue-900/15"}`}>
            {/* Home */}
          </div>
        </div>

  </>;
};
export default LeftSideRemmi;
