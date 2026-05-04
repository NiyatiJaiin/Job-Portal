// ADMIN JOBS PAGE for reccruiter

import React, { useEffect, useState } from "react";
import Navbar from "../shared/Navbar";
import { Input } from "../ui/input";
import { Button } from "../ui/button";
import { useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";
import AdminJobsTable from "./AdminJobsTable";
import useGetAllAdminJobs from "@/hooks/useGetAllAdminJobs";
import { setSearchJobByText } from "@/redux/jobSlice";

const AdminJobs = () => {
  useGetAllAdminJobs();
  const navigate = useNavigate(); // used for navigation between pages
  const dispatch = useDispatch(); // used to send data to redux store
  const [input, setInput] = useState(""); // stores text entered in filter input box

    // custom hook to fetch all admin jobs from backend

  useEffect(() => {
    dispatch(setSearchJobByText(input));  
  }, [input]);    // whenever input changes, update redux store for filtering

  return (
    <div> {/* main container for JOBS PAGE */}
      <Navbar />

      <div className="max-w-6xl mx-auto my-10"> {/* container for the main content */}
        <div className="flex items-center justify-between my-5">  {/* Section containing search input + new company button */}

           {/* Input field to filter jobs by name */}
          <Input 
            className="w-fit h-10"
            placeholder="Filter By Name, Role"
            onChange={(e) => setInput(e.target.value)}
          />  

           {/* Button to navigate to job creation page */}
          <Button
            onClick={() => navigate("/admin/jobs/create")}
            className="bg-[#49ff49] text-black font-bold hover:bg-transparent hover:border-[#49FF49] hover:text-white hover:shadow-[2px_2px_2px_#49ff49,_-2px_2px_2px_#49ff49,_2px_-2px_2px_#49ff49,_-2px_-2px_2px_#49ff49]"
          >
            New Job
          </Button>
        </div>

        <AdminJobsTable />  {/* Table component to display all posted jobs */}
      </div>
    </div>
  );
};

export default AdminJobs;
