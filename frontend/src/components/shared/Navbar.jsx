{
  /*whole navbar styling*/
}
import React from "react";
import { Popover, PopoverContent, PopoverTrigger } from "../ui/popover";
import { Avatar, AvatarImage } from "../ui/avatar";
import { Button } from "../ui/button";
import { LogOut, User2 } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { USER_API_END_POINT } from "@/utils/constant";
import { setUser } from "@/redux/authSlice";
import axios from "axios";

const Navbar = () => {
  const { user } = useSelector((store) => store.auth);   // getting logged in user data from redux store
  const dispatch = useDispatch();
  const navigate = useNavigate();

  // logout function
  const logoutHandler = async () => {
    try {
      const res = await axios.get(`${USER_API_END_POINT}/logout`, {
        withCredentials: true,
      });

      if (res.data.success) {
        dispatch(setUser(null));  // remove user data from redux after logout
        navigate("/");   // redirect to home page
        toast.success(res.data.message);
      }
    } catch (error) {
      console.log(error);
      toast.error(error.response.data.message);
    }
  };

  return (
    <div>
      {/* Main container of navbar */}
      <div className="flex items-center justify-between mx-auto max-w-6xl h-16">
        {/* Main bar that holds logo + right side content. */}
        <div>
          {/* left side */}
          <h1 className="text-3xl font-bold">
            Job <span className="text-[#49ff49]">Portal</span>
          </h1>
        </div>
        <div className="flex items-center gap-12"> {/* right side */}

          {/* Navigation links section */}
          <ul className="flex font-medium text-xl items-center gap-5 cursor-pointer">

            {/* If recruiter is logged in → show admin links */}
            {user && user.role == "recruiter" ? (
              <>
                <li className="hover:text-[#49ff49]">
                  <Link to="/admin/companies">Companies</Link>
                </li>
                <li className="hover:text-[#49ff49]">
                  <Link to="/admin/jobs">Jobs</Link>
                </li>
              </>
            ) : (
              <>
                {/* If student or guest → show normal links */}
                <li className="hover:text-[#49ff49]">
                  <Link to="/">Home</Link>
                </li>
                <li className="hover:text-[#49ff49]">
                  <Link to="/jobs">Jobs</Link>
                </li>
                <li className="hover:text-[#49ff49]">
                  <Link to="/browse">Browse</Link>
                </li>
              </>
            )}
          </ul>

          {/* If user is NOT logged in → show Login + Signup buttons */}
          {!user ? (
            <div className="flex items-center gap-2">
              {" "}
              {/* login signup button div (if not logged in) */}
              <Link to="/login">
                <Button className="border-none outline-none hover:text-black hover:bg-[#49ff49] hover:shadow-[2px_2px_2px_#49ff49,_-2px_2px_2px_#49ff49,_2px_-2px_2px_#49ff49,_-2px_-2px_2px_#49ff49] border border-black  text-xl">
                  Login
                </Button>
              </Link>
              <Link to="/signup">
                <Button className="border-none outline-none hover:text-black hover:bg-[#49ff49] hover:shadow-[2px_2px_2px_#49ff49,_-2px_2px_2px_#49ff49,_2px_-2px_2px_#49ff49,_-2px_-2px_2px_#49ff49] border border-black  text-xl">
                  Sign up
                </Button>
              </Link>
            </div>
          ) : (
            /* If user is logged in → show profile avatar + popover */
            <Popover>
              {/* if logged in */}
              <PopoverTrigger asChild>
                <Avatar className="h-10 w-10 cursor-pointer">
                  <AvatarImage
                    src={user?.profile?.profilePhoto}
                    alt="@shadcn"
                  />
                </Avatar>
              </PopoverTrigger>
              <PopoverContent
                align="end"
                side="bottom"
                sideOffset={12}
                className="bg-[#1e1e1e]/95 text-white rounded-xl shadow-none outline-none ring-0 data-[state=open]:animate-none data-[state=closed]:animate-none w-80"
              >
                <div className="flex gap-4 space-y-2">
                  {/* dropdown profile img div */}
                  <Avatar className="cursor-pointer">
                    <AvatarImage
                      src={user?.profile?.profilePhoto}
                      alt="@shadcn"
                    />
                  </Avatar>
                  <div>
                    {/* profile dropdown (name and bio) */}
                    <h4 className="font-medium text-base">{user?.fullname}</h4>
                    <p className="text-sm text-gray-400">
                      {user?.profile?.bio}
                    </p>
                  </div>
                </div>

                <div className="flex flex-col my-2 text-gray-200"> {/* profile dropdown (profile and logout buttons)*/}

                  {/* View Profile button only for student role */}
                  {user && user.role == "student" && (
                    <div className="flex w-fit items-center gap-2 cursor-pointer">
                      {/* popover content text div (profile button)*/}

                      {/* Profile icon + button */}
                      <User2 />
                      <Link to="/profile">
                        <Button variant="link">View Profile</Button>
                      </Link>
                    </div>
                  )}

                  <div className="flex w-fit items-center gap-2 cursor-pointer">
                    {/* popover content text div (logout button)*/}
                    <LogOut />
                    <Button onClick={logoutHandler} variant="link">
                      Log Out
                    </Button>
                  </div>
                </div>
              </PopoverContent>
            </Popover>
          )}
        </div>
      </div>
    </div>
  );
};

export default Navbar;
