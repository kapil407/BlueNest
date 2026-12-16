import axios from "axios";
import { useDispatch, useSelector } from "react-redux";
import { Link, useNavigate } from "react-router-dom";
import { useState } from "react";
import { getRefresh } from "../redux/tweetSlice";
import { USER_API_END_POINT } from "../Utils/constant.js";
import toast from "react-hot-toast";
import { FaImage } from "react-icons/fa";
import { FaLongArrowAltLeft } from "react-icons/fa";
import { getMyProfile, getUser } from "../redux/userSlice.js";
import Typewriter from "./TypeWriter.jsx";
import { ClipLoader } from "react-spinners";
const EditeProfile = () => {
  const navigate=useNavigate();
 
  const { tweet } = useSelector((store) => store?.tweet);
  const theme = useSelector((store) => store.theme.theme);
  const [loading, setLoading] = useState(false);

  const dispatch = useDispatch();
  const { profile, user } = useSelector((store) => store.user);

  const [firstName, setFirstName] = useState("");
  const [image, setImage] = useState(null);

  const [lastName, setLastName] = useState("");

  const [userName, setUserName] = useState("");

  const [bio, setBio] = useState("");
  const EditeHandler = async () => {
    try {
      const formdata = new FormData();
      if (image) {
        formdata.append("image", image);
      }
      formdata.append("firstName", firstName);
      formdata.append("lastName", lastName);
      formdata.append("userName", userName);
      formdata.append("bio", bio);
      setLoading(true);
      const res = await axios.patch(
        `${USER_API_END_POINT}/updateProfile`,
        formdata,
        { 
         
          withCredentials: true,
        },
      );
          
      console.log(res);

      if (res?.data?.success) {
        toast.success(res.data.message);
        dispatch(getMyProfile(res?.data?.updated));
        dispatch(getUser(res?.data?.updated));
        dispatch(getRefresh());
         navigate('/');
        
      }

      
    } catch (error) {
      console.error(error);
    }
    finally{
      setLoading(false);
     
    }
  };

  return (
    
    <div className="w-screen fixed gap-8 justify-center gap-4 h-screen backdrop-blur-sm flex-col items-center z-50 inset-0 bg-transparent ">
         <Link to={`/profile/${user?._id}`} className="flex items-center ">
          <FaLongArrowAltLeft className="m-4 text-2xl cursor-pointer"/>
          <p className="ml-2"> Back</p>
         </Link>
        <h1 className="text-center mb-8 z-50  font-bold text-2xl ">
         
          <Typewriter word="Edite your profile" speedText={250}/>
        </h1>
       
      <div
        className={`flex-1 ${theme === "light" ? "text-white" : "light-panel"} h-[60%] border justify-center bg-center bg-cover ml-[30%] mt-[5%] items-center fixed rounded-2xl w-[40%] `}
        style={theme === "light" ? { backgroundImage: "url(/edite3.jpg)" } : undefined}
      
      > 
        <div className="m-8 w-[80%] p-2 text-xl font-bold">
          <input
            type="text"
            placeholder="Enter firstName"
            value={firstName}
            onChange={(e) => setFirstName(e.target.value)}
            className="border border-gray-600 outline-blue-400 w-full inset-0 z-50 backdrop-blur-xs p-2 rounded-xl my-2"
          />
          <input
            type="text"
            placeholder="Enter lastName"
            value={lastName}
            onChange={(e) => setLastName(e.target.value)}
            className="border border-gray-600 outline-blue-400 w-full p-2 inset-0 z-50 backdrop-blur-xs rounded-xl my-2"
          />

          <input
            type="text"
            placeholder="Enter userName"
            value={userName}
            onChange={(e) => setUserName(e.target.value)}
            className="border border-gray-600 outline-blue-400 w-full p-2 inset-0 z-50 backdrop-blur-xs  rounded-xl my-2"
          />
          <input
            type="text"
            placeholder="Enter Bio"
            value={bio}
            onChange={(e) => setBio(e.target.value)}
            className="border border-gray-600 outline-blue-400 inset-0 z-50 backdrop-blur-xs w-full p-2 rounded-xl my-2"
          />
          <input
            type="file"
            accept="image/*"
            id="gallaryUpload"
            onChange={(e) => setImage(e.target.files[0])}
            className="border-2 cursor-pointer p-1 rounded-xl mt-2 w-[15%]"
            style={{ display: "none" }}
          />
          <label
            htmlFor="gallaryUpload"
            className="cursor-pointer text-3xl text-blue-500 hover:text-blue-700"
          >
            <FaImage />
          </label>
        </div>

        <div className="w-[100%] flex justify-center items-center">
         
           
              <button
                  onClick={EditeHandler}
                  disabled={(!firstName.trim() && !lastName?.trim() && !userName && !image && !bio) || loading}
                  className={`flex min-w-24 items-center justify-center gap-2 rounded-full px-5 py-2.5 font-bold text-white transition disabled:opacity-60 ${
                    (!firstName.trim() && !lastName?.trim() && !userName && !image && !bio) || loading
                      ? "cursor-not-allowed bg-slate-400"
                      : "cursor-pointer bg-[#1D9BF0] shadow-lg shadow-sky-500/20 hover:bg-sky-500"
                  }`}
                >
                  {loading ? (
                    <>
                      <ClipLoader size={18} color="#fff" />
                      Updating...
                    </>
                  ) : (
                    "Update"
                  )}
                </button>
       
        </div>
      </div>
    </div>
  );
};

export default EditeProfile;
