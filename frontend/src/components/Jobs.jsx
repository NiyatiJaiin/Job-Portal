// JOBS PAGE (client)

import React, { useEffect, useState } from "react";
import Navbar from "./shared/Navbar";
import FilterCard from "./FilterCard";
import Job from "./Job";
import { useSelector } from "react-redux";
import { motion } from "framer-motion";

const Jobs = () => {
  const { allJobs, searchedQuery } = useSelector((store) => store.job);

  const [filterJobs, setFilterJobs] = useState([]);

  useEffect(() => {
    if (!allJobs) return;

    let filtered = allJobs;

    // 📍 Location filter
    if (searchedQuery?.location) {
      filtered = filtered.filter((job) =>
        job.location
          ?.toLowerCase()
          .includes(searchedQuery.location.toLowerCase()),
      );
    }

    // 💼 Industry filter
    if (searchedQuery?.industry) {
      filtered = filtered.filter((job) =>
        job.title?.toLowerCase().includes(searchedQuery.industry.toLowerCase()),
      );
    }

    // 💰 Salary filter (basic logic)
    if (searchedQuery?.salary) {
      const minSalary = searchedQuery.salary.split("-")[0]; // "3-6 Lacs" → "3"

      filtered = filtered.filter((job) =>
        job.salary?.toString().includes(minSalary),
      );
    }

    // 🧾 Job Type
    if (searchedQuery?.jobType) {
      filtered = filtered.filter(
        (job) =>
          job.jobType?.toLowerCase() === searchedQuery.jobType.toLowerCase(),
      );
    }

    // 🏠 Remote / Onsite
    if (searchedQuery?.onSiteRemote) {
      filtered = filtered.filter(
        (job) =>
          job.onSiteRemote?.toLowerCase() ===
          searchedQuery.onSiteRemote.toLowerCase(),
      );
    }

    setFilterJobs(filtered);
  }, [allJobs, searchedQuery]);

  return (
    <div>
      {" "}
      {/* main container of the jobs page */}
      <Navbar />
      <div className="max-w-7xl mx-auto mt-5">
        {" "}
        {/* centers the content */}
        <div className="flex gap-5">
          {" "}
          {/* creates left and right layout */}
          <div
            className=" h-[75vh] overflow-y-auto pb-5 pr-1 [&::-webkit-scrollbar]:w-[5px]
              [&::-webkit-scrollbar-track]:bg-transparent [&::-webkit-scrollbar-thumb]:bg-[#49ff49] [&::-webkit-scrollbar-thumb]:rounded-full [&::-webkit-scrollbar-thumb]:border-r-[10px] [&::-webkit-scrollbar]:ml-4"
          >
            {" "}
            {/* scrollable filte panel */}
            <FilterCard />
          </div>
          {filterJobs.length <= 0 ? (
            <span>Job Not Found</span>
          ) : (
            <div
              className="flex-1 h-[88vh] overflow-y-auto pb-5 pr-3 [&::-webkit-scrollbar]:w-[5px]
              [&::-webkit-scrollbar-track]:bg-transparent [&::-webkit-scrollbar-thumb]:bg-[#49ff49] [&::-webkit-scrollbar-thumb]:rounded-full [&::-webkit-scrollbar-thumb]:border-r-[10px] [&::-webkit-scrollbar]:ml-4"
            >
              {" "}
              {/* right side main jobs content area (if job exists) */}
              <div className="grid grid-cols-3 gap-4">
                {" "}
                {/* display jobs in grid */}
                {filterJobs.map((job) => (
                  <motion.div
                    initial={{ opacity: 0, x: 100 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -100 }}
                    transition={{ duration: 0.3 }}
                    key={job?._id}
                  >
                    {" "}
                    {/* each job wrapper */}
                    <Job job={job} />
                  </motion.div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Jobs;
