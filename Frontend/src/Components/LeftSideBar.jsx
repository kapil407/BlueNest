import React, { useEffect, useState } from "react";
import { CgProfile } from "react-icons/cg";
import { IoMdHome, IoMdLogOut } from "react-icons/io";
import { PiBookmarkSimple } from "react-icons/pi";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import axios from "axios";
import { USER_API_END_POINT } from "../Utils/constant.js";
import { toast } from "react-hot-toast";
import { clearUser, getMyProfile, getOtherUsers, getUser } from "../redux/userSlice.js";
import { clearTweet, getMyTweets } from "../redux/tweetSlice.js";
import { IoMdSettings } from "react-icons/io";
import { MdKeyboardArrowRight, MdNotificationsActive } from "react-icons/md";
import NotificationComponent from "./Notification.jsx";
import Typewriter from "./TypeWriter.jsx";
import { RiRobot2Line } from "react-icons/ri";
import ThemeToggle from "./Theme.jsx";
import { IoSettingsOutline } from "react-icons/io5";

const LeftSideBar = () => {
  const dispatch = useDispatch();
  const location = useLocation();
  const navigate = useNavigate();
  const { user } = useSelector((store) => store.user);
  const userId = user?._id;
  const theme = useSelector((store) => store.theme.theme);
  console.log("user->", user);

  const isLight = theme == "light";
  const navItems = [
    { label: "Home", icon: IoMdHome, to: "/" },
    { label: "Profile", icon: CgProfile, to: `/profile/${user?._id}` },
    { label: "Saved", icon: PiBookmarkSimple, to: `/bookmarks/${user?._id}` },

    {
      label: "Notifications",
      icon: MdNotificationsActive,
      to: `/notifications/${user?._id}`,
    },
    { label: "let's chat with AI", icon: RiRobot2Line, to: `/Chat-Bot` },
  ];

  const logoutHandler = async () => {
    try {
      const res = await axios.post(
        `${USER_API_END_POINT}/logout`,
        {},
        { withCredentials: true },
      );

      console.log("logout controller called", USER_API_END_POINT);

      dispatch(getMyTweets(null));
      dispatch(getUser(null));
      dispatch(getMyProfile(null));
      dispatch(getOtherUsers(null));

      if (res?.data?.success) {
        toast.success(res?.data?.message);
        navigate("/login");
      }
    } catch (error) {
      console.log(error);
    }
  };
  const [flag,setFlag]=useState(false);
  useEffect(()=>{
    console.log('log-out from all devices ');
  },[flag])

  const LogoutFromAllDevicesHandler = async () => {
    try {
      const res = await axios.post(
        `${USER_API_END_POINT}/logout-all-devices`,
        {},
        {
          withCredentials: true,
        },
      );
      console.log("res in logout all", res.data.message);
      if (res?.data?.success) {
        setFlag(true);
         dispatch(getMyTweets(null));
      dispatch(getUser(null));
      dispatch(getMyProfile(null));
      dispatch(getOtherUsers(null));
        toast.success(res?.data?.message);
      } else {
        toast.error(res?.data?.message);
      }
    } catch (error) {
      console.log("error in logout from all devices", error);
    }
  };

  const isActive = (to) => {
    if (to === "/") return location.pathname === "/";
    return location.pathname.startsWith(to);
  };

  const activeIndex = Math.max(
    navItems.findIndex((item) => isActive(item.to)),
    0,
  );

  return (
    <div
      className={`flex h-full w-[70%] px-2 py-2 rounded-2xl flex-col justify-between
    ${isLight ? " bg-white/5 text-white border border-slate-700" : "light-panel border"}`}
    >
      <div>
        <Link
          to="/"
          className="mb-2 flex w-full items-center gap-3 rounded-2xl px-2 py-4 transition hover:bg-sky-500/10"
        >
          <img
            className=" w-14 h-10 rounded-full object-cover shadow-md"
            src={isLight ? "/logo.png" : "/logo_Dark.png"}
            alt="BlueNest logo"
          />
          <div className="w-full  h-full">
            <h1 className=" font-black">
              <Typewriter word="BlueNest" speedText={500} className="text-xl" />
            </h1>
            <p
              className={`text-xs  mb-2 fixed ${isLight ? "text-slate-500" : "text-slate-600"}`}
            >
              Social space
            </p>
          </div>
        </Link>

        <nav className="relative w-full space-y-2">
          <span
            className="pointer-events-none absolute left-0 top-0 h-14 w-full rounded-2xl bg-white/5 backdrop-blur-sm shadow-lg shadow-sky-500/20 transition-transform duration-300 ease-out"
            style={{ transform: `translateY(${activeIndex * 4}rem)` }}
          />

          {navItems.map((item) => {
            const Icon = item.icon;
            const active = isActive(item.to);

            return (
              <Link
                key={item.label}
                to={item.to}
                className={`group relative z-10 w-full flex h-14 items-center gap-4 rounded-2xl px-4 text-lg font-bold transition-all duration-300 ease-out hover:translate-x-1 active:scale-[0.98] ${
                  active
                    ? (isLight ? "text-white" : "bg-blue-600 text-white")
                    : isLight
                      ? "text-slate-300 hover:bg-slate-100/80 hover:text-slate-950"
                      : "text-slate-700 hover:bg-mist hover:text-blue-800"
                }`}
              >
                <Icon
                  size={26}
                  className={`transition-transform duration-300 ease-out ${
                    active ? "scale-110" : "group-hover:scale-110"
                  }`}
                />
                <span>{item.label}</span>
              </Link>
            );
          })}

         
          <div className="relative group">
            {/* Settings Button */}
            <div className="flex items-center gap-4 px-4 py-3 rounded-lg cursor-pointer hover:bg-sky-500/10">
              <IoSettingsOutline size={22} />

              <span className="text-lg font-bold">Settings</span>

              <MdKeyboardArrowRight className="ml-auto" />
            </div>

            {/* Hover Popup */}
            <div className="absolute left-full bottom-0 pl-2 z-50 invisible opacity-0 group-hover:visible group-hover:opacity-100 group-focus-within:visible group-focus-within:opacity-100 transition-all duration-200">
              <div className={`w-52 shadow-xl border flex flex-col justify-center rounded-xl p-2 gap-3 ${isLight ? "bg-slate-900 border-slate-800" : "light-panel"}`}>
                <Link
                  to={`/settings/${userId}`}
                  className="block py-2 px-2 backdrop-blur-sm border border-slate-800 rounded-3xl hover:bg-sky-500/10"
                >
                   Update email password
                </Link>

                <button
                  className="border w-full border-slate-800 py-2 bg-transparent hover:bg-sky-500/10 backdrop-blur-sm cursor-pointer rounded-3xl "
                  onClick={LogoutFromAllDevicesHandler}
                >
                  Logout from all devices
                </button>

                <Link to="/setting/deleteAccount">
                  <button className="border w-full border-slate-800 px-2 py-2 bg-transparent hover:bg-sky-500/10 backdrop-blur-sm  cursor-pointer rounded-3xl ">
                    Delete your account
                  </button>
                </Link>
              </div>
            </div>
          </div>
           <div
            className={`group relative z-10 mb-1 w-full flex h-14 items-center gap-4 rounded-2xl px-4 text-lg font-bold transition-all duration-300 ease-out hover:translate-x-1 active:scale-[0.98] ${
              isLight
                ? " hover:bg-slate-100/80 hover:text-slate-950"
                : " hover:bg-mist hover:text-blue-800"
            }`}
          >
            <ThemeToggle />
            <p
              className={`${
                isLight
                  ? "text-slate-300 hover:text-slate-950"
                  : "text-slate-700 group-hover:text-blue-800 "
              }`}
            >
              Change theme
            </p>
          </div>

        </nav>
      </div>

      <div
        className={`rounded-3xl w-full p-3 ${
          isLight ? " bg-slate-800 " : "bg-mist"
        }`}
      >
        <div className="mb-4  flex  items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-full bg-[#1D9BF0] text-sm font-black text-white">
            <Link to={`/profile/${user?._id}`}>
              <img
                src={user?.profilePic?.url}
                alt="profileImage"
                className="rounded-full h-11 object-cover w-12"
              />
            </Link>
          </div>
          <div className="min-w-0">
            <h2 className="truncate font-bold">
              {user?.firstName || "BlueNest"}
            </h2>
            <p
              className={`truncate text-sm ${isLight ? "text-slate-500" : "text-slate-600"}`}
            >
              @{user?.userName || "user"}
            </p>
          </div>
        </div>

        <button
          onClick={logoutHandler}
          className={`flex w-full items-center cursor-pointer justify-center gap-2 rounded-2xl px-4 py-2.5 font-bold transition ${
            isLight
              ? "bg-slate-950 text-white hover:bg-slate-700"
              : "bg-white text-slate-950 hover:bg-slate-200"
          }`}
        >
          <IoMdLogOut size={22} />
          Logout
        </button>
      </div>
    </div>
  );
};

export default LeftSideBar;
