// Update profile of PROFILE SECTION

import React, { useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "./ui/dialog";
import { Label } from "./ui/label";
import { Input } from "./ui/input";
import { Button } from "./ui/button";
import { Loader2 } from "lucide-react";
import { useDispatch, useSelector } from "react-redux";
import { USER_API_END_POINT } from "@/utils/constant";
import { setUser } from "@/redux/authSlice";
import { toast } from "sonner";
import axios from "axios";

const UpdateProfileDialog = ({ open, setOpen }) => {
  const [loading, setLoading] = useState(false);  // loading state for submit button
  const { user } = useSelector((store) => store.auth);  // fetching current user data from redux store

  // form state for profile update
  const [input, setInput] = useState({
    fullname: user?.fullname || "",
    email: user?.email || "",
    phoneNumber: user?.phoneNumber || "",
    bio: user?.profile?.bio || "",
    skills: user?.profile?.skills?.map((skill) => skill) || "",
    file: user?.profile?.resume || "",
  });

  const dispatch = useDispatch();

  // handles text input changes
  const changeEventHandler = (e) => {
    setInput({ ...input, [e.target.name]: e.target.value });
  };

  // handles file upload (resume)
  const changeFileHandler = (e) => {
    const file = e.target.files?.[0];
    setInput({ ...input, file });
  };

  // form submit handler (update profile API call)
  const submitHandler = async (e) => {
    e.preventDefault();
    const formData = new FormData();   // creating form data for multipart request
    formData.append("fullname", input.fullname);
    formData.append("email", input.email);
    formData.append("phoneNumber", input.phoneNumber);
    formData.append("bio", input.bio);
    formData.append("skills", input.skills);
    if (input.file) {
      formData.append("file", input.file);
    }

    try {
      setLoading(true);

      // API call to update user profile
      const res = await axios.post(
        `${USER_API_END_POINT}/profile/update`,
        formData,
        {
          headers: {
            "Content-Type": "multipart/form-data",
          },
          withCredentials: true,
        },
      );
      console.log("response came", res);
      if (res.data.success) {
        dispatch(setUser(res.data.user));  // updating redux store with new user data
        toast.success(res.data.message);
      }
    } catch (error) {
      console.log(error);
      toast.error(error.response.data.message);
    } finally {
      setLoading(false);
    }
    setOpen(false);   // closing dialog after submission
    console.log(input);
  };

  return (
    <div> {/* main container */}
      <Dialog open={open} onOpenChange={setOpen}>  {/* dialog wrapper */}

        {/* dialog main content box */}
        <DialogContent className="sm:max-w-[425px] bg-[#1e1e1e]/95 text-white rounded-xl shadow-none outline-none ring-0 data-[state=open]:animate-none data-[state=closed]:animate-none">
          <DialogHeader>  {/* dialog header section */}
            <DialogTitle className="font-bold text-xl">
              <span className="text-[#49ff49]">Update</span> Profile
            </DialogTitle>
          </DialogHeader>

          {/* form starts */}
          <form onSubmit={submitHandler}>
            <div className="grid gap-4 py-4">  {/* input fields container */}

              {/* fullname field */}
              <div className="grid grid-cols-4 items-center gap-4">
                <Label htmlFor="name" className="text-right">
                  Name :
                </Label>
                <Input
                  id="name"
                  name="fullname"
                  type="text"
                  value={input.fullname}
                  onChange={changeEventHandler}
                  className="col-span-3"
                />
              </div>
              {/* email field */}
              <div className="grid grid-cols-4 items-center gap-4">
                <Label htmlFor="email" className="text-right">
                  Email :
                </Label>
                <Input
                  id="email"
                  name="email"
                  type="email"
                  value={input.email}
                  onChange={changeEventHandler}
                  className="col-span-3"
                />
              </div>
              {/* phone number field */}
              <div className="grid grid-cols-4 items-center gap-4">
                <Label
                  htmlFor="number"
                  className="text-right whitespace-nowrap"
                >
                  Phone Number :
                </Label>
                <Input
                  id="number"
                  name="phoneNumber"
                  type="tel"
                  value={input.phoneNumber}
                  onChange={changeEventHandler}
                  className="col-span-3"
                />
              </div>
              {/* bio field */}
              <div className="grid grid-cols-4 items-center gap-4">
                <Label htmlFor="bio" className="text-right">
                  Bio :
                </Label>
                <Input
                  id="bio"
                  name="bio"
                  value={input.bio}
                  onChange={changeEventHandler}
                  className="col-span-3"
                />
              </div>
              {/* skills field */}
              <div className="grid grid-cols-4 items-center gap-4">
                <Label htmlFor="skills" className="text-right">
                  Skills :
                </Label>
                <Input
                  id="skills"
                  name="skills"
                  value={input.skills}
                  onChange={changeEventHandler}
                  className="col-span-3"
                />
              </div>
              {/* resume upload field */}
              <div className="grid grid-cols-4 items-center gap-4">
                <Label htmlFor="file" className="text-right">
                  Resume :
                </Label>
                <Input
                  id="file"
                  name="file"
                  type="file"
                  accept="application/pdf"
                  onChange={changeFileHandler}
                  className="col-span-3 file:text-white"
                />
              </div>
            </div>

            <DialogFooter>  {/* submit button section */}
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
                  Update
                </Button>
              )}
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default UpdateProfileDialog;
