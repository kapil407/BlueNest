import { useState, useEffect, useRef } from "react";
import { FaLongArrowAltLeft } from "react-icons/fa";
import { FaPlus } from "react-icons/fa6";
import { IoArrowUp, IoClose } from "react-icons/io5";
import { Link } from "react-router-dom";
import { useSelector, useDispatch } from "react-redux";
import PagePanel from "./PagePanel.jsx";
import { TWEET_API_END_POINT } from "../Utils/constant.js";
import axios from "axios";
import { toast } from "react-hot-toast";
import { addMessage } from "../redux/ChatSlice.js";

const ChatBotComponent = () => {

  const chatRef = useRef(null);
  const dispatch = useDispatch();
  const conversation = useSelector((store) => store.chat.conversation);
  const theme = useSelector((store) => store.theme.theme);
  const isDark = theme === "light";
  const [prompt, setPrompt] = useState("");

  const [loading, setLoading] = useState(false);

  const [media, setMedia] = useState(null);

  const { name } = media || {};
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

      const aiResponse = res.data.postText;
      dispatch(addMessage({ role: "user", content: prompt.trim() || name }));
      dispatch(addMessage({ role: "assistant", content: aiResponse }));

      if (res.data.success) {
        toast.success("Response generated successfully");
        setPrompt("");
        setMedia(null);
      }
    } catch (error) {
      console.error("error in gemini handler", error);

      toast.error(error.response?.data?.message || "Something went wrong");
      setPrompt("");

    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    chatRef.current.scrollTop = chatRef.current.scrollHeight;
  }, [conversation, loading]);

  return (
    <PagePanel>
      <div className="flex h-[calc(100vh-2rem-2px)] flex-col border-inherit">
        <header className="flex shrink-0 items-center gap-3 border-b border-inherit p-4">
          <Link to="/" aria-label="Back to home" className="rounded-full p-2 hover:bg-sky-500/10">
            <FaLongArrowAltLeft size={20} />
          </Link>
          <h1 className="text-xl font-bold">ChatBot</h1>
        </header>

        <div
          ref={chatRef}
          role="log"
          aria-label="Conversation"
          className="custom-scrollbar min-h-0 flex-1 space-y-4 overflow-y-auto p-5"
        >
          {!conversation.length && !loading && (
            <div className="grid h-full place-items-center text-center">
              <h2 className="text-2xl font-bold">How can I help you?</h2>
            </div>
          )}
          {conversation.map((message, index) => (
            <p
              key={index}
              className={`w-fit max-w-[85%] rounded-2xl px-4 py-3 whitespace-pre-wrap wrap-anywhere ${
                message.role === "user"
                  ? "ml-auto rounded-br-sm bg-blue-600 text-white"
                  : isDark
                    ? "rounded-bl-sm bg-slate-800"
                    : "rounded-bl-sm bg-slate-100"
              }`}
            >
              {message.content}
            </p>
          ))}
          {loading && <p className="text-sm opacity-70 motion-safe:animate-pulse">Thinking...</p>}
        </div>

        <form
          className="shrink-0 border-t border-inherit p-4"
          onSubmit={(event) => {
            event.preventDefault();
            if (!loading) handleAIGenerate();
          }}
        >
          {name && (
            <div className="mb-3 flex w-fit max-w-full items-center gap-2 rounded-xl bg-sky-500/10 px-3 py-2 text-sm">
              <span className="truncate">{name}</span>
              <button type="button" aria-label="Remove image" disabled={loading} onClick={() => setMedia(null)} className="cursor-pointer">
                <IoClose size={18} />
              </button>
            </div>
          )}
          <div className={`flex items-center gap-3 rounded-full border p-2 focus-within:border-sky-500 ${
            isDark ? "border-slate-700 bg-slate-800" : "border-slate-200 bg-slate-50"
          }`}>
            <label className="cursor-pointer rounded-full p-3 hover:bg-sky-500/10 focus-within:ring-2 focus-within:ring-sky-500">
              <input
                type="file"
                aria-label="Attach image"
                accept="image/*"
                disabled={loading}
                onChange={(event) => {
                  setMedia(event.target.files[0]);
                  event.target.value = "";
                }}
                className="sr-only"
              />
              <FaPlus size={18} />
            </label>
            <input
              type="text"
              value={prompt}
              disabled={loading}
              onChange={(event) => setPrompt(event.target.value)}
              aria-label="Message"
              placeholder="Ask anything"
              className="min-w-0 flex-1 bg-transparent outline-none"
            />
            <button
              type="submit"
              aria-label="Send message"
              disabled={loading || (!prompt.trim() && !media)}
              className="cursor-pointer rounded-full bg-blue-600 p-2.5 text-white hover:bg-blue-700 disabled:cursor-default disabled:opacity-50"
            >
              <IoArrowUp size={20} />
            </button>
          </div>
        </form>
      </div>
    </PagePanel>
  );
};
export default ChatBotComponent;
