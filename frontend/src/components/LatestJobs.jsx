// Latest jobs section of HOME PAGE (client)

import React from "react";
import LatestJobCards from "./LatestJobCards";
import { useSelector } from "react-redux";

const LatestJobs = () => {
  const { allJobs } = useSelector((store) => store.job); // fetching all jobs from redux store (job slice)

  return (
    <div className="max-w-7xl mx-auto my-20 px-10">
      {" "}
      {/* main latestjobs container */}
      <h1 className="text-4xl font-bold">
        <span className="text-[#49ff49]">Latest & Top</span> Job Openings
      </h1>
      {/* multiple job card will come here (from latestjobcards) */}
      <div className="grid grid-cols-3 gap-4 my-5">
        {allJobs.length <= 0 ? (
          <span>No Job Available</span>
        ) : (
          allJobs
            ?.slice(0, 6)
            .map((job) => <LatestJobCards key={job._id} job={job} />)
        )}
      </div>
    </div>
  );
};

export default LatestJobs;
