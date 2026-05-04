// POST JOB PAGE (ADMIN SIDE - CREATE JOB FORM)

import React, { useState } from "react";
import Navbar from "../shared/Navbar";
import { Label } from "../ui/label";
import { Input } from "../ui/input";
import { Button } from "../ui/button";
import { useSelector } from "react-redux";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../ui/select";
import axios from "axios";
import { JOB_API_END_POINT } from "@/utils/constant";
import { toast } from "sonner";
import { useNavigate } from "react-router-dom";
import { Loader2 } from "lucide-react";

const companyArray = [];

const PostJob = () => {
  // form state for job inputs
  const [input, setInput] = useState({
    title: "",
    description: "",
    requirements: "",
    salary: "",
    location: "",
    jobType: "",
    onSiteRemote: "",
    experience: "",
    position: 0,
    companyId: "",
  });

  const [loading, setLoading] = useState(false);  // loading state for submit button
  const navigate = useNavigate();

  const { companies } = useSelector((store) => store.company);   // get companies from redux store

  // handles all input field changes
  const changeEventHandler = (e) => {
    setInput({ ...input, [e.target.name]: e.target.value });
  };

  // handles company selection from dropdown
  const changeSelectHandler = (value) => {
    const selectedCompany = companies.find(
      (company) => company.company_name.toLowerCase() == value,
    );
    setInput({ ...input, companyId: selectedCompany._id });
  };

  // handles form submission
  const submitHandler = async (e) => {
    e.preventDefault();
    try {
      setLoading(true);
      const res = await axios.post(`${JOB_API_END_POINT}/postjob`, input, {
        headers: {
          "Content-Type": "application/json",  // redirect after successful post
        },
        withCredentials: true,
      });

      if (res.data.success) {
        toast.success(res.data.message);
        navigate("/admin/jobs");
      }
    } catch (error) {
      toast.error(error.response.data.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div> {/* main container of the post job page */}
      <Navbar />

      {/* main content */}
      <div className="flex items-center justify-center w-full my-10 px-4">
        {/* form container */}
        <form
          onSubmit={submitHandler} 
          className="w-full max-w-5xl bg-[#fff3] p-10 rounded-2xl shadow-2xl"
        >
          {/* heading */}
          <h1 className="text-4xl font-bold mb-8 text-center">
            <span className="text-[#49ff49]">Post</span> a Job
          </h1>

          {/* grid layout */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* title */}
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

            {/* description */}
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

            {/* requirements */}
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

            {/* salary */}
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

            {/* location */}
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

            {/* job type */}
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

            {/* onsite/remote */}
            <div>
              <Label className="text-lg">On Site / Remote</Label>
              <Input
                type="text"
                name="onSiteRemote"
                placeholder="Remote / Hybrid / Office"
                value={input.onSiteRemote}
                onChange={changeEventHandler}
                className="mt-2 h-11"
              />
            </div>

            {/* experience */}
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

            {/* positions */}
            <div className="md:col-span-2">
              <Label className="text-lg">No. of Positions</Label>
              <Input
                type="number"
                name="position"
                placeholder="Enter number of positions"
                value={input.position}
                onChange={changeEventHandler}
                className="mt-2 h-11"
              />
            </div>

            {/* company dropdown section */}
            {companies.length > 0 && (
              <Select onValueChange={changeSelectHandler}>
                {/* dropdown trigger (input-like button) */}
                <SelectTrigger className="border-none bg-[#fff3] text-[1rem] focus:outline-none focus:ring-0 focus:ring-offset-0 focus-visible:ring-0 focus-visible:ring-offset-0">
                  <SelectValue placeholder="Select a Company" />
                </SelectTrigger>
                {/* dropdown content (list of companies) */}
                <SelectContent
                  position="popper"
                  className="bg-[#1e1e1e]/95 text-white rounded-xl shadow-none outline-none ring-0 data-[state=open]:animate-none data-[state=closed]:animate-none w-[170px]"
                >
                  <SelectGroup>
                    {companies.map((company) => {
                      return (
                        <SelectItem
                          value={company?.company_name?.toLowerCase()}
                        >
                          {company.company_name}
                        </SelectItem>
                      );
                    })}
                  </SelectGroup>
                </SelectContent>
              </Select>
            )}
          </div>

          {/* post button section */}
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
              Post
            </Button>
          )}

          {/* warning message if no companies exist */}
          {companies.length == 0 && (
            <p className="text-sm font-bold text-center text-[#f57373] my-3">
              *Please register a company first.
            </p>
          )}
        </form>
      </div>
    </div>
  );
};

export default PostJob;
