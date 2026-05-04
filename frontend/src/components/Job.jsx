// Job section of JOBS PAGE (single job) (client)

import React from "react";
import { Button } from "./ui/button";
import { Bookmark } from "lucide-react";
import { Avatar, AvatarImage } from "./ui/avatar";
import { Badge } from "./ui/badge";
import { useNavigate } from "react-router-dom";

const Job = ({job}) => {
  const navigate = useNavigate();
  
  // Function to Calculate how many days ago job was posted
  const daysAgoFunction = (mongodbTime) => {
    const createdAt = new Date(mongodbTime);
    const currentTime = new Date();
    const timeDifference = currentTime - createdAt;
    return Math.floor(timeDifference/(1000*24*60*60)); // Convert milliseconds into days
  }

  return (
    <div className="p-5 rounded-md shadow-xl bg-[#fff3] "> {/* main container of job card */}
      <div className="flex items-center justify-between"> {/* top header row */}
        <p className="text-sm text-gray-300">{daysAgoFunction(job?.createdAt) == 0 ? "Today" :`${daysAgoFunction(job?.createdAt)} days ago`}</p>
        <Button className="rounded-full bg-[#fff3]" size="icon">
          <Bookmark />
        </Button>
      </div>
      <div className="flex items-center gap-2 my-2">  {/* company info container */}
        <Button> {/* company logo */}
          <Avatar className="h-12 w-12 bg-white border-border-gray-300">
            <AvatarImage
              src={job?.company?.logo}
              className="object-contain p-0.5"
            />
          </Avatar>
        </Button>
        <div> {/* company name and country */}
          <h1 className="font-medium text-lg">{job?.company?.company_name}</h1>
          <p className="text-sm text-gray-300">{job?.location}</p>
        </div>
      </div>
      <div>  {/* Job details section */}
        <h1 className="font-bold text-lg my-2">{job?.title}</h1>
        <p className="text-sm text-gray-300">
          {job?.description}
        </p>
      </div>
      <div className="flex items-center gap-2 mt-4">  {/* info badges section */}
        <Badge
          className="text-[#7eff6d] text-[0.9rem] font-bold"
          variant="ghost"
        >
         {job?.position} positions
        </Badge>
        <Badge
          className="text-[#85ec2b] text-[0.9rem] font-bold"
          variant="ghost"
        >
          {job?.jobType}
        </Badge>
        <Badge
          className="text-[#a7ff49] text-[0.9rem] font-bold"
          variant="ghost"
        >
          {job?.salary}
        </Badge>
        <Badge
          className="text-[#bbf679] text-[0.9rem] font-bold"
          variant="ghost"
        >
          {job?.onSiteRemote}
        </Badge>
      </div>
      <div className="flex items-center gap-4 mt-4">  {/* buttons section */}
        <Button
          onClick={() => navigate(`/details/${job?._id}`)}
          variant="outline"
          className="hover:bg-[#ffffff1a]"
        >
          Details
        </Button>
        <Button className="bg-[#fff3] hover:bg-[#ffffff1a] ">
          Save for Later
        </Button>
      </div>
    </div>
  );
};

export default Job;
