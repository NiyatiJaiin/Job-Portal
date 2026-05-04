// Latest job cards section of LATEST JOBS IN HOME PAGE (client)

import React from "react";
import { Badge } from "./ui/badge";
import { useNavigate } from "react-router-dom";

const LatestJobCards = ({ job }) => {
  const navigate = useNavigate();

  return (
    <div
      onClick={() => navigate(`/details/${job._id}`)}
      className="p-5 rounded-lg shadow-xl bg-[#fff3] cursor-pointer border-transparent border-[3px] transition-all duration-300 ease-linear hover:border-[#49ff49] hover:shadow-[5px_5px_5px_#49ff49,_-5px_5px_5px_#49ff49,_5px_-5px_5px_#49ff49,_-5px_-5px_5px_#49ff49] "
    >
      {/* main latestjobs card container */}

      <div>
        {" "}
        {/* Top company details section (co. name & country) */}
        <h1 className="text-[#49ff49] font-medium text-lg">
          {job?.company?.company_name}
        </h1>
        <p className="text-sm text-gray-300">{job?.location}</p>
      </div>

      <div>
        {" "}
        {/* job info section (title & description) */}
        <h1 className="font-bold text-bold my-2">{job?.title}</h1>
        <p className="text-sm text-gray-300">{job?.description}</p>
      </div>

      <div className="flex items-center gap-2 mt-4">
        {" "}
        {/* bottom badges section */}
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
    </div>
  );
};

export default LatestJobCards;
