// PROFILE SECTION in view profile of prof. img (client)

import React, { useState } from "react";
import Navbar from "./shared/Navbar";
import { Avatar, AvatarImage } from "./ui/avatar";
import { Button } from "./ui/button";
import { Contact, Mail, Pen } from "lucide-react";
import { Badge } from "./ui/badge";
import { Label } from "./ui/label";
import AppliedJobTable from "./AppliedJobTable";
import UpdateProfileDialog from "./UpdateProfileDialog";
import { useSelector } from "react-redux";
import useGetAppliedJobs from "@/hooks/useGetAppliedJobs";

// const skills = ["HTML", "CSS", "JavaScript", "Project Management", "English"];
const isResume = true;

const Profile = () => {
  useGetAppliedJobs();

  const [open, setOpen] = useState(false);  // state for controlling profile update dialog
  const { user } = useSelector((store) => store.auth);  // fetching user data from redux store

  return (
    <div>
      {" "}
      {/* main container of profile page */}
      <Navbar />
      <div className="px-4 sm:px-6 lg:px-8">
        {" "}
        {/* adds left-right padding */}
        <div className="max-w-4xl mx-auto bg-[#fff3] rounded-2xl my-5 p-8">
          {" "}
          {/* main profile box */}
          <div className="flex justify-between">
            {" "}
            {/* Keeps left profile info and right edit button in one row*/}
            <div className="flex items-center gap-4">
              {" "}
              {/* holds avatar & name-bio side by side */}
              <Avatar className="h-24 w-24">
                <AvatarImage
                  src="https://t4.ftcdn.net/jpg/17/90/41/77/360_F_1790417784_uEl0SsVl2ZoZpc6lwpUFxNe3fdi7pmnW.jpg"
                  alt="profile"
                />
              </Avatar>
              <div>
                {" "}
                {/* Name & bio container */}
                <h1 className="font-medium text-2xl">{user?.fullname}</h1>
                <p>{user?.profile?.bio}</p>
              </div>
            </div>
            <Button
              onClick={() => setOpen(true)}
              className="text-right rounded-full hover:bg-[#fff3]"
              variant="outline"
            >
              <Pen />
            </Button>
          </div>
          <div className="my-5">
            {" "}
            {/* Contact details section */}
            <div className="flex items-center gap-3 my-2">
              {" "}
              {/* email icon and email */}
              <Mail />
              <span>{user?.email}</span>
            </div>
            <div className="flex items-center gap-3 my-2">
              {" "}
              {/* contact icon and number */}
              <Contact />
              <span>{user?.phoneNumber}</span>
            </div>
          </div>
          <div className="my-5">
            {" "}
            {/* skills container */}
            <h1 className="text-xl font-bold">Skills</h1>
            <div className="flex flex-wrap items-center gap-2 text-[#49ff49] my-2">
              {" "}
              {/* Displays all skill badges in a row with gap. */}
              {user?.profile?.skills.length != 0 ? (
                user?.profile?.skills.map((item, index) => (
                  <Badge
                    className="bg-[#fff3] rounded-full text-md"
                    key={index}
                  >
                    {item}
                  </Badge>
                ))
              ) : (
                <span>NA</span>
              )}
            </div>
          </div>
          <div className="grid w-full max-w-sm items-center gap-1.5">
            {" "}
            {/* resume container with its link */}
            <Label className="text-xl font-bold">Resume</Label>
            {isResume ? (
              <a
                href={`https://docs.google.com/gview?embedded=1&url=${encodeURIComponent(user?.profile?.resume)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#49ff49] hover:underline cursor-pointer"
              >
                {user?.profile?.resumeOriginalName}
              </a>
            ) : (
              <span>NA</span>
            )}
          </div>
        </div>
        <div className="max-w-4xl mx-auto bg-[#fff3] rounded-2xl px-5 py-5">
          {" "}
          {/* applied jobs container */}
          <h1 className="text-2xl font-bold my-5">
            <span className="text-[#49ff49]">Applied</span> Jobs
          </h1>
          {/* Application table */}
          <AppliedJobTable />
        </div>
      </div>
      <UpdateProfileDialog open={open} setOpen={setOpen} />
    </div>
  );
};
 
export default Profile;
