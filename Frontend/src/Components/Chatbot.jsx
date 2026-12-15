import { useState,useEffect,useRef } from "react";
import { FaLongArrowAltLeft } from "react-icons/fa";
import { FaPlus } from "react-icons/fa6";
import { IoArrowUp } from "react-icons/io5";
import { Link } from "react-router-dom";
import { useSelector, useDispatch } from "react-redux";
import store from "../redux/store.js";
import { TWEET_API_END_POINT } from "../Utils/constant.js";
import axios from "axios";
import { IoClose } from "react-icons/io5";
import { toast } from "react-hot-toast";
import { addMessage } from "../redux/ChatSlice.js";

const ChatBotComponent = () => {

  const chatRef = useRef(null);
  const dispatch = useDispatch();
  const conversation = useSelector((store) => store.chat.conversation);
  const theme = useSelector((store) => store.theme.theme);
  const islight = theme == "light";
  const [prompt, setPrompt] = useState("");

  const [loading, setLoading] = useState(false);

  const [media, setMedia] = useState(null);
  const [response, setResponse] = useState("");

  const { name } = media || {};
  console.log("media", name);
  const handleAIGenerate = async () => {
    const formdata = new FormData();

    if (!prompt.trim() && !media) {
      toast.error("Please enter a prompt or select an image");
      return;
    }
    setLoading(true);

    if (media) {
      formdata.append("media", media);
    }

    formdata.append("prompt", prompt);

    try {
      const res = await axios.post(
        `${TWEET_API_END_POINT}/api/simple-chat`,
        formdata,
        {
          withCredentials: true,
        },
      );

      console.log("res in Gemini", res);
      const aiResponse = res.data.postText;
      console.log("new respones", aiResponse);
      setResponse(aiResponse);
      dispatch(addMessage({ role: "user", content: prompt }));
      dispatch(addMessage({ role: "assistant", content: aiResponse }));
      console.log("Ai");

      if (res.data.success) {
        toast.success("Response generated successfully");
        setPrompt("");
        setMedia(null);
      }
    } catch (error) {
      console.error("error in gemini handler", error);

      toast.error(error.response?.data?.message || "Something went wrong");
      setPrompt("");

      //   console.log("error in AI", error.response.statusText);
    } finally {
      setLoading(false);
    }
  };

  const cancelMediaHandler = () => {
    setMedia(null);
  };

  conversation?.map((msg) => {
    console.log("msg", msg);
  });
  useEffect(() => {
  chatRef.current.scrollTop = chatRef.current.scrollHeight;
}, [prompt]);

  return (
    <>
      <div
        className={`w-[70%] flex flex-col justify-between h-full fixed backdrop-blur z-50 ${islight ? "text-white" : "text-black"}`}
      >
        <div className="flex border-b w-full px-4 border-slate-700 bg-slate-850 h-[6%] items-center">
          <Link to="/">
            <FaLongArrowAltLeft className="mx-4 text-xl my-2 cursor-pointer" />
          </Link>
          <h1 className="mx-4 my-1">ChatBot</h1>
        </div>
        <div className="w-full border-r border-slate-700 py-2 px-4 h-[85%] overflow-auto flex items-center custom-scrollbar justify-center" ref={chatRef}>
          <div className="wrap w-full ml-4 font-black break-words whitespace-normal">
            {conversation?.map((message, index) => {
              console.log("text in side map", message.content);
              return (
                <div key={index} className="flex justify-between w-full">
                  {message.role == "user" ? (
                    <>
                      <div className="text-slate-800 text-xl mx-2 max-w-[50%] mb-4 mt-4 bg-blue-400 rounded-xl px-4 py-2">
                        <p>{message.content}</p>
                      </div>
                    </>
                  ) : (
                    <>
                      <div className="w-[50%] mt-4 mb-2 px-2 text-lg">
                        <p>{message.content}</p>
                      </div>
                    </>
                  )}
                </div>
              );
            })}
            {response}
          </div>
        </div>
        {name && (
          <>
            <IoClose
              className="ml-[20%] cursor-pointer"
              size={20}
              onClick={cancelMediaHandler}
            />
            <span className="border inline w-[20%] px-2 py-1 ml-2 rounded-xl border-slate-700 ">
              {name}
            </span>
          </>
        )}
        <div
          className={`flex px-8 py-6 justify-between border border-slate-700 rounded-4xl w-full mt-2 mb-2 bg-slate-850 ${name ? "h-8" : "h-[10%]"}`}
        >
          <div className={`flex gap-4 items-center w-[80%] `}>
            <input
              type="file"
              id="galleryUpload"
              accept="image/*"
              onChange={(e) => setMedia(e.target.files[0])}
              className="hidden"
            />
            <label htmlFor="galleryUpload">
              <FaPlus size={30} className="cursor-pointer" />
            </label>

            <input
              type="text"
              value={prompt}
              onChange={(e) => setPrompt(e?.target?.value)}
              placeholder="Ask anything"
              className={`text-xl w-full outline-none font-black ${islight ? "text-white placeholder-white" : " text-black placeholder-black"}`}
            />
          </div>
          <div className="mr-[2%] h-10 flex items-center justify-center">
            <IoArrowUp
              className=" font-black text-white rounded-full w-12 h-12 px-1 cursor-pointer bg-blue-500"
              onClick={handleAIGenerate}
            />
          </div>
        </div>
      </div>
    </>
  );
};
export default ChatBotComponent;
