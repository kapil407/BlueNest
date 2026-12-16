import { useSelector } from "react-redux";

const FeedRemmi = () => {
  const { theme } = useSelector((store) => store.theme);
  return (
    <>
      <div
        className={`flex justify-center  h-screen w-screen ${theme == "light" ? "bg-slate-900/30" : "bg-slate-900/30"}`}
      >
        {/* Feed Container */}
        <div className="flex flex-col w-[55%] h-screen  bg-slate-900/30">
          <div
            className={` 
                        shadow-[0_8px_30px_rgba(0,0,0,0.08)] 
                        border border-gray-200 
                         transition duration-300  h-[40%] 
                       ${theme == "light" ? "bg-black" : "bg-white"}`}
          >
            {/* Upper Box */}
            <div
              className={`mb-4 border-b border-gray-200 py-6 animate-pulse  ${theme == "light" ? "bg-gray-700" : "bg-gray-400"}`}
            ></div>

            {/* Create Post Box */}
            <div className="mx-2 p-4">
              {/* Photo + Input */}
              <div className="flex  items-start  ">
                {/* Image */}
                <div
                  className={`w-[83px] h-[75px] animate-pulse rounded-full    ${theme == "light" ? "bg-gray-700" : "bg-gray-400"}`}
                ></div>

                {/* Input */}
                <div
                  className={`flex-1  animate-pulse ml-4 mt-2  ${theme == "light" ? "bg-gray-700" : "bg-gray-400"}`}
                >
                  <input
                    type="text"
                    placeholder=""
                    className="w-full outline-none text-lg"
                  />
                </div>
              </div>

              {/* Media + Button */}
              <div className="flex justify-between items-center p-8 h-[8%]">
                {/* Media Button */}
                <div
                  className={` animate-pulse h-8 w-8 border  mb-6 rounded   ${theme == "light" ? "bg-gray-700" : "bg-gray-400"}`}
                ></div>

                {/* Post Button */}
                <button
                  className={` animate-pulse text-white mb-3  p-5 w-20 rounded-full mb-6 transition   ${theme == "light" ? "bg-gray-700" : "bg-gray-400"} `}
                ></button>
              </div>
            </div>
          </div>
          <div className="border-b border-l border-r border-gray-400 w-[100%]">
            <div className="m-2 ">
              <div className="flex mb-2 mt-2">
                {/* profile image and name  */}
                <div
                  className={`h-10 w-10 ml-2 rounded-full animate-pulse bg-gray-400   ${theme == "light" ? "bg-gray-700" : "bg-gray-400"}`}
                ></div>
                <div
                  className={`ml-6  w-20 animate-pulse px-2 py-1    ${theme == "light" ? "bg-gray-700" : "bg-gray-400"}`}
                ></div>
              </div>
              <div className="flex flex-col ml-12">
                {/* text and post */}
                <div
                  className={`w-10 ml-2 p-1 animate-pulse mb-5   ${theme == "light" ? "bg-gray-700" : "bg-gray-400"}`}
                ></div>
                <div
                  className={`h-110 w-186 animate-pulse   ${theme == "light" ? "bg-gray-700" : "bg-gray-400"}`}
                ></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default FeedRemmi;
