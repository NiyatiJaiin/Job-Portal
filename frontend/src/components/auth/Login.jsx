{
  /* LOGIN PAGE */
}

import React, { useEffect, useState } from "react";
import Navbar from "../shared/Navbar";
import { Label } from "../ui/label";
import { Input } from "../ui/input";
import { RadioGroup } from "../ui/radio-group";
import { Button } from "../ui/button";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";
import { toast } from "sonner";
import { USER_API_END_POINT } from "@/utils/constant";
import { useDispatch, useSelector } from "react-redux";
import { setLoading, setUser } from "@/redux/authSlice";
import { Loader2 } from "lucide-react";

const Login = () => {
  // state for form input
  const [input, setInput] = useState({
    email: "",
    password: "",
    role: "",
  });

  const { loading, user } = useSelector((store) => store.auth); // getting loading state from redux store
  const navigate = useNavigate();
  const dispatch = useDispatch();

  //handle input changes
  const changeEventHandler = (e) => {
    setInput({ ...input, [e.target.name]: e.target.value });
  };

  //login form submit
  const submitHandler = async (e) => {
    e.preventDefault();

    try {
      dispatch(setLoading(true)); // start loader

      // sending login request to backend
      const res = await axios.post(`${USER_API_END_POINT}/login`, input, {
        headers: {
          "Content-Type": "application/json",
        },
        withCredentials: true,
      });

      // if login successful
      if (res.data.success) {
        dispatch(setUser(res.data.user)); // save logged-in user in redux
        navigate("/"); // redirect to home page
        toast.success(res.data.message); // success message popup
      }
    } catch (error) {
      console.log(error);
      toast.error(error.response.data.message);
    } finally {
      dispatch(setLoading(false)); //stop loader
    }
  };

  useEffect(() => {
    if (user) {
      navigate("/");
    }
  }, []);

  return (
    <div>
      {" "}
      {/* main container of the login page*/}
      <Navbar />
      <div className="flex items-center justify-center max-w-7xl mx-auto">
        {" "}
        {/* brings form to the center of the screen*/}
        <form
          onSubmit={submitHandler}
          className="w-1/2 bg-[#fff3] rounded-md p-4 my-10"
        >
          <h1 className="font-bold text-[3rem] mb-5 text-center text-[#49ff49]">
            Login
          </h1>

          <div className=" grid my-2 gap-[1rem]">
            {" "}
            {/* form fields div*/}
            <div>
              {" "}
              {/* email field*/}
              <Label className="cursor-pointer text-[1.5rem]">E-Mail : </Label>
              <Input
                type="email"
                value={input.email}
                name="email"
                onChange={changeEventHandler}
                placeholder="Enter your Email"
                className="bg-[#fff3] border-none outline-none text-[1.4rem] p-[0.7rem] border-r-[5px] text-white "
              />
            </div>
            <div>
              {" "}
              {/* password field*/}
              <Label className="cursor-pointer text-[1.5rem]">
                {" "}
                Password :{" "}
              </Label>
              <Input
                type="password"
                value={input.password}
                name="password"
                onChange={changeEventHandler}
                placeholder="Enter your password"
                className="bg-[#fff3] border-none outline-none text-[1.4rem] p-[0.7rem] border-r-[5px] text-white "
              />
            </div>
            <div className="flex items-center justify-between">
              {" "}
              {/* role field*/}
              <RadioGroup className="flex items-center gap-4 my-5 w-fit text-xl">
                <div className="flex items-center gap-3">
                  {" "}
                  {/*student role*/}
                  <Input
                    type="radio"
                    name="role"
                    value="student"
                    checked={input.role === "student"}
                    onChange={changeEventHandler}
                    className="cursor-pointer"
                  />
                  <Label htmlFor="r1" className="text-[1.2rem]">
                    Student
                  </Label>
                </div>

                <div className="flex items-center gap-3">
                  {" "}
                  {/* recruiter role*/}
                  <Input
                    type="radio"
                    name="role"
                    value="recruiter"
                    checked={input.role === "recruiter"}
                    onChange={changeEventHandler}
                    className="cursor-pointer"
                  />
                  <Label htmlFor="r2" className="text-[1.2rem]">
                    Recruiter
                  </Label>
                </div>
              </RadioGroup>
            </div>
          </div>

          {/* login button/loader */}
          {loading ? (
            <Button className="w-full my-4 bg-[#49ff49] text-2xl text-black">
              {" "}
              <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              Please Wait
            </Button>
          ) : (
            <Button
              type="submit"
              className="w-full my-4 bg-[#49ff49] text-2xl text-black hover:bg-transparent hover:shadow-[2px_2px_2px_#49ff49,_-2px_2px_2px_#49ff49,_2px_-2px_2px_#49ff49,_-2px_-2px_2px_#49ff49] hover:text-white"
            >
              Login
            </Button>
          )}

          {/* signup redirect link */}
          <span>
            Don't have an account?
            <Link to="/signup" className="text-[#49ff49] text-xl ml-2">
              Sign up
            </Link>
          </span>
        </form>
      </div>
    </div>
  );
};

export default Login;
