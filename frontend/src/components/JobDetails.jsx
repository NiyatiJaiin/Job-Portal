// DETAILS SECTION OF JOB CARD IN JOBS PAGE

import React, { useEffect, useState } from "react";
import { Badge } from "./ui/badge";
import { Button } from "./ui/button";
import { useParams } from "react-router-dom";
import axios from "axios";
import { APPLICATION_API_END_POINT, JOB_API_END_POINT } from "@/utils/constant";
import { setSingleJob } from "@/redux/jobSlice";
import { useDispatch, useSelector } from "react-redux";
import { toast } from "sonner";

const JobDetails = () => {
  // get jobid from url parameters
  const params = useParams();  
  const jobId = params.id;
  //get job + user data from redux store
  const { singleJob } = useSelector((store) => store.job);
  const { user } = useSelector((store) => store.auth);

  //check if user have already applied
  const isInitiallyApplied =
    singleJob?.applications?.some(
      (application) => application.applicant == user?._id,
    ) || false;
  
  // logic state to control apply button ui  
  const [isApplied, setIsApplied] = useState(isInitiallyApplied);
  const dispatch = useDispatch();

  //apply for job handler function
  const applyJobHandler = async () => {
    try {
      //api call to apply for jobs
      const res = await axios.get(
        `${APPLICATION_API_END_POINT}/applyjob/${jobId}`,
        { withCredentials: true },
      );

      console.log(res.data);

      if (res.data.success) {
        setIsApplied(true); //update the local state

        //update the redux store for real-time ui sync
        const updatedSingleJob = {
          ...singleJob,
          applications: [...singleJob.applications, { applicant: user?._id }],
        };
        dispatch(setSingleJob(updatedSingleJob)); //helps in real time UI update
        toast.success(res.data.message);
      }
    } catch (error) {
      console.log(error);
      toast.error(error.response.data.message);
    }
  };

  //fetch single job data on page load or id change
  useEffect(() => {
    const fetchSingleJob = async () => {
      try {
        //api call to get job details
        const res = await axios.get(`${JOB_API_END_POINT}/get/${jobId}`, {
          withCredentials: true,
        });

        if (res.data.success) {
          dispatch(setSingleJob(res.data.job));  //store job data in redux

          //sync application status with backend data
          setIsApplied(
            res.data.job.applications.some(
              (application) => application.applicant == user?._id,
            ),
          ); //ensure the state is in sync with fetched data
        }
      } catch (error) {
        console.log(error);
      }
    };
    fetchSingleJob();
  }, [jobId, dispatch, user?._id]);

  return (
    <div className="max-w-7xl mx-auto my-10 px-24">
      {" "}
      {/* main job details container */}
      <div className="flex items-center justify-between bg-[#fff3] rounded-2xl p-6 md:p-8">
        {" "}
        {/* top job info card (title, button, badges) */}
        <div>
          {" "}
          {/* left content of top card (title & badges) */}
          <h1 className="font-bold text-xl">{singleJob?.title}</h1>
          <div className="flex items-center gap-2 mt-4">
            {" "}
            {/* info badges section */}
            <Badge
              className="text-[#7eff6d] text-[0.9rem] font-bold"
              variant="ghost"
            >
              {singleJob?.position} positions
            </Badge>
            <Badge
              className="text-[#85ec2b] text-[0.9rem] font-bold"
              variant="ghost"
            >
              {singleJob?.jobType}
            </Badge>
            <Badge
              className="text-[#a7ff49] text-[0.9rem] font-bold"
              variant="ghost"
            >
              {singleJob?.salary} 
            </Badge>
            <Badge
              className="text-[#bbf679] text-[0.9rem] font-bold"
              variant="ghost"
            >
              {singleJob?.onSiteRemote}
            </Badge>
          </div>
        </div>
        <Button
          onClick={isApplied ? null : applyJobHandler}
          disabled={isApplied}
          className={`rounded-lg ${isApplied ? "bg-[#49ff49] text-black font-bold cursor-not-allowed" : "bg-[#fff3] hover:bg-[#ffffff1a] cursor-pointer"}`}
        >
          {isApplied ? "Already Applied" : "Apply Now"}
        </Button>
      </div>
      <div className="bg-[#fff3] rounded-2xl py-6 px-6 mt-5">
        {" "}
        {/* job description container */}
        <h1 className="border-b-2 border-b-[#fff3] text-xl font-bold my-4">
          Job <span className="text-[#49ff49] ">Description</span>
        </h1>
        <div className="space-y-3">
          {" "}
          {/* details content container */}
          <h1 className="font-bold my-1 text-white/80">
            Role :{" "}
            <span className="font-normal pl-4 text-[#7CFC8A]">
              {singleJob?.title}
            </span>
          </h1>
          <h1 className="font-bold my-1 text-white/80">
            Location :{" "}
            <span className="font-normal pl-4 text-[#7CFC8A]">
              {singleJob?.location}
            </span>
          </h1>
          <h1 className="font-bold my-1 text-white/80">
            Description :{" "}
            <span className="font-normal pl-4 text-[#7CFC8A]">
              {singleJob?.description}
            </span>
          </h1>
          <h1 className="font-bold my-1 text-white/80">
            Experience :{" "}
            <span className="font-normal pl-4 text-[#7CFC8A]">
              {singleJob?.experienceLevel}
            </span>
          </h1>
          <h1 className="font-bold my-1 text-white/80">
            Salary :{" "}
            <span className="font-normal pl-4 text-[#7CFC8A]">
              {singleJob?.salary} 
            </span>
          </h1>
          <h1 className="font-bold my-1 text-white/80">
            Total Applicants :{" "}
            <span className="font-normal pl-4 text-[#7CFC8A]">
              {singleJob?.applications?.length}
            </span>
          </h1>
          <h1 className="font-bold my-1 text-white/80">
            Posted Date :{" "}
            <span className="font-normal pl-4 text-[#7CFC8A]">
              {singleJob?.createdAt.split("T")[0]}
            </span>
          </h1>
        </div>
      </div>
    </div>
  );
};

export default JobDetails;
