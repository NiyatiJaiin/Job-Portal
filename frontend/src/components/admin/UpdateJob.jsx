// UPDATE JOB PAGE (admin)

import React, { useEffect, useState } from "react";
import Navbar from "../shared/Navbar";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";
import { JOB_API_END_POINT } from "@/utils/constant";
import { toast } from "sonner";
import { Button } from "../ui/button";
import { Input } from "../ui/input";
import { Label } from "../ui/label";
import { Loader2 } from "lucide-react";

const UpdateJob = () => {
  const params = useParams();
  const jobId = params.id;
  const navigate = useNavigate();

  const [input, setInput] = useState({
    title: "",
    description: "",
    requirements: "",
    salary: "",
    location: "",
    jobType: "",
    onSiteRemote: "",
    experience: "",
    position: 0, // FIXED (number)
  });

  const [loading, setLoading] = useState(false);

  //  FETCH JOB DATA
  useEffect(() => {
    if (!jobId) return;

    const fetchJob = async () => {
      try {
        console.log("Fetching job with id:", jobId);

        const res = await axios.get(`${JOB_API_END_POINT}/get/${jobId}`, {
          withCredentials: true,
        });

        console.log("API RESPONSE:", res.data);

        if (res.data.success && res.data.job) {
          const job = res.data.job;

          setInput({
            title: job.title || "",
            description: job.description || "",
            requirements: job.requirements || "",
            salary: job.salary || "",
            location: job.location || "",
            jobType: job.jobType || "",
            onSiteRemote: job.onSiteRemote || "",
            experience: job.experienceLevel || "", // keep consistent
            position: job.position || 0, // FIXED
          });
        }
      } catch (error) {
        console.log("GET ERROR:", error);
      }
    };

    fetchJob();
  }, [jobId]);

  // INPUT CHANGE HANDLER
  const changeEventHandler = (e) => {
    const { name, value } = e.target;

    setInput((prev) => ({
      ...prev,
      [name]: name === "position" ? Number(value) : value, // ✅ FIXED
    }));
  };

  //  UPDATE HANDLER
  const updateHandler = async (e) => {
    e.preventDefault();

    try {
      setLoading(true);

      const res = await axios.put(
        `${JOB_API_END_POINT}/updatejob/${jobId}`,
        input,
        { withCredentials: true },
      );

      if (res.data.success) {
        toast.success(res.data.message);
        navigate("/admin/jobs");
      }
    } catch (error) {
      console.log("UPDATE ERROR:", error);

      const message =
        error?.response?.data?.message ||
        error?.message ||
        "Something went wrong";

      toast.error(message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <Navbar />

      <div className="flex items-center justify-center w-full my-10 px-4">
        <form
          onSubmit={updateHandler}
          className="w-full max-w-5xl bg-[#fff3] p-10 rounded-2xl shadow-2xl"
        >
          <h1 className="text-4xl font-bold mb-8 text-center">
            Update <span className="text-[#49ff49]">Job</span>
          </h1>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <Label className="text-lg">Title</Label>
              <Input
                type="text"
                name="title"
                placeholder="Enter the job title"
                value={input.title}
                onChange={changeEventHandler}
                className="mt-2 h-11"
              />
            </div>

            <div>
              <Label className="text-lg">Description</Label>
              <Input
                type="text"
                name="description"
                placeholder="Enter job description"
                value={input.description}
                onChange={changeEventHandler}
                className="mt-2 h-11"
              />
            </div>

            <div>
              <Label className="text-lg">Requirements</Label>
              <Input
                type="text"
                name="requirements"
                placeholder="Enter requirements"
                value={input.requirements}
                onChange={changeEventHandler}
                className="mt-2 h-11"
              />
            </div>

            <div>
              <Label className="text-lg">Salary</Label>
              <Input
                type="text"
                name="salary"
                placeholder="Enter salary"
                value={input.salary}
                onChange={changeEventHandler}
                className="mt-2 h-11"
              />
            </div>

            <div>
              <Label className="text-lg">Location</Label>
              <Input
                type="text"
                name="location"
                placeholder="Enter location"
                value={input.location}
                onChange={changeEventHandler}
                className="mt-2 h-11"
              />
            </div>

            <div>
              <Label className="text-lg">Job Type</Label>
              <Input
                type="text"
                name="jobType"
                placeholder="Full time / Part time"
                value={input.jobType}
                onChange={changeEventHandler}
                className="mt-2 h-11"
              />
            </div>

            <div>
              <Label className="text-lg">OnSite/Remote</Label>
              <Input
                type="text"
                name="onSiteRemote"
                placeholder="Remote / Hybrid / Office"
                value={input.onSiteRemote}
                onChange={changeEventHandler}
                className="mt-2 h-11"
              />
            </div>

            <div>
              <Label className="text-lg">Experience Level</Label>
              <Input
                type="text"
                name="experience"
                placeholder="Enter experience"
                value={input.experience}
                onChange={changeEventHandler}
                className="mt-2 h-11"
              />
            </div>

            <div>
              <Label className="text-lg">No. of Positions</Label>
              <Input
                type="number"
                name="position"
                placeholder="Enter experience"
                value={input.position}
                onChange={changeEventHandler}
                className="mt-2 h-11"
              />
            </div>
          </div>

          {/* update job button section */}
          {loading ? (
            // loading button while request is processing
            <Button className="w-full my-4 bg-[#49ff49] text-2xl text-black">
              {" "}
              <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              Please Wait
            </Button>
          ) : (
            // normal update button
            <Button
              type="submit"
              className="w-full my-4 bg-[#49ff49] text-2xl text-black hover:bg-transparent hover:shadow-[2px_2px_2px_#49ff49,_-2px_2px_2px_#49ff49,_2px_-2px_2px_#49ff49,_-2px_-2px_2px_#49ff49] hover:text-white"
            >
              Update Job
            </Button>
          )}
        </form>
      </div>
    </div>
  );
};

export default UpdateJob;
