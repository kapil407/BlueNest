import PagePanel from "./PagePanel.jsx";
import { useState } from "react";
import { FiEye } from "react-icons/fi";
import { FiEyeOff } from "react-icons/fi";
import axios from "axios";
import { USER_API_END_POINT } from "../Utils/constant.js";
import { toast } from "react-hot-toast";
import { useNavigate } from "react-router-dom";

const ChangeEmailAndPasswordComponent = () => {
  const navigate = useNavigate();
  const [newEmail, setEmail] = useState("");
  const [newPassword, setPassword] = useState("");

  const [seen, setSeen] = useState("password");
  const seenHandler = () => {
    if (seen === "password") {
      setSeen("text");
    } else {
      setSeen("password");
    }
  };

  const changeEmailHandler = async () => {
    try {
      const res = await axios.patch(
        `${USER_API_END_POINT}/changeEmailAndPassword`,
        { newEmail, newPassword },
        { withCredentials: true },
      );
      console.log("changeEmailAndPassword", res);
      if (res?.data?.success) {
        toast.success(res?.data?.message);
        navigate("/");
      } else {
        toast.error(res?.data?.message);
      }
    } catch (error) {
      console.log(error);
      //   toast.error(res?.data?.message);
    }
  };

  return (
    <PagePanel>
      <div className="grid min-h-[calc(100vh-2rem-2px)] place-items-center px-6 py-8">
        <div className="flex w-full max-w-md flex-col gap-5 rounded-2xl border border-slate-400/40 p-8">
          <h1 className="text-center text-xl font-bold">
            Manage your email and password
          </h1>
          <input
            type="email"
            placeholder="Enter your new email"
            value={newEmail}
            onChange={(event) => setEmail(event.target.value)}
            className="w-full rounded-xl border border-slate-400/50 bg-transparent px-4 py-3 outline-none focus:border-sky-500"
          />

          <div className="flex w-full items-center gap-2 rounded-xl border border-slate-400/50 px-4 focus-within:border-sky-500">
            <input
              type={seen}
              placeholder="Enter your new password"
              value={newPassword}
              onChange={(event) => setPassword(event.target.value)}
              className="min-w-0 flex-1 bg-transparent py-3 outline-none"
            />
            <button
              type="button"
              aria-label={seen === "password" ? "Show password" : "Hide password"}
              onClick={seenHandler}
              className="shrink-0 cursor-pointer text-xl hover:text-sky-500"
            >
              {seen === "password" ? <FiEyeOff /> : <FiEye />}
            </button>
          </div>
          <button
            className="w-full cursor-pointer rounded-full bg-blue-600 py-3 font-semibold text-white hover:bg-blue-700"
            onClick={changeEmailHandler}
          >
            Update Settings
          </button>
        </div>
      </div>
    </PagePanel>
  );
};
export default ChangeEmailAndPasswordComponent;
