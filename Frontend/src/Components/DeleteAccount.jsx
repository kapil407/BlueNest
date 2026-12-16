import axios from "axios";
import { USER_API_END_POINT } from "../Utils/constant";
import { FaLongArrowAltLeft } from "react-icons/fa";
import { useDispatch } from "react-redux";
import PagePanel from "./PagePanel";
import { Link, useNavigate } from "react-router-dom";
import { getUser } from "../redux/userSlice";
import { toast } from "react-hot-toast";
import { getMyTweets } from "../redux/tweetSlice";

const DeleteAccountComponent = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const deleteHandler = async () => {
    try {
      const res = await axios.delete(`${USER_API_END_POINT}/delete-account`, {
        withCredentials: true,
      });
      console.log("delete res", res);
      if (res?.data?.success) {
        toast.success(res?.data?.message);
        dispatch(getUser(null));
        dispatch(getMyTweets(null));
        navigate("/login");
      }
    } catch (error) {
      console.log("error in delete accouunt api  call", error);
    }
  };
  return (
    <PagePanel>
      <div className="relative grid min-h-[calc(100vh-2rem-2px)] place-items-center px-6 py-20">
        <Link
          to="/"
          className="absolute top-5 left-5 flex items-center gap-2 font-semibold hover:text-sky-500"
        >
          <FaLongArrowAltLeft aria-hidden="true" size={20} />
          Back
        </Link>

        <div className="flex max-w-md flex-col items-center text-center">
          <img src="/danger.png" alt="" className="mb-5 size-24 object-contain" />
          <h1 className="text-2xl font-bold tracking-tight">
            Permanently delete your account?
          </h1>
          <p className="mt-3 max-w-sm leading-6 opacity-80">
            All your data will be permanently deleted. You cannot undo this action.
          </p>
          <button
            type="button"
            onClick={deleteHandler}
            className="mt-7 cursor-pointer rounded-xl bg-red-600 px-6 py-3 font-semibold text-white transition-colors hover:bg-red-700"
          >
            Delete Account
          </button>
        </div>
      </div>
    </PagePanel>
  );
};
export default DeleteAccountComponent;
