// Jobs Table for JOBS PAGE OF ADMIN

import React, { useEffect, useState } from "react";
import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "../ui/table";
import { Popover, PopoverContent, PopoverTrigger } from "../ui/popover";
import { Edit2, Eye, MoreHorizontal, Trash2 } from "lucide-react";
import { useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { JOB_API_END_POINT } from "@/utils/constant";
import { toast } from "sonner";
import axios from "axios";

const AdminJobsTable = () => {
  // getting jobs list and search text from redux store
  const { allAdminJobs = [], searchJobByText } = useSelector(
    (store) => store.job || {},
  );

  // local state for filtered jobs
  const [filterJobs, setFilterJobs] = useState([allAdminJobs]);

  const navigate = useNavigate();

  // filter jobs whenever jobs list or search text changes
  useEffect(() => {
    const filteredJobs = allAdminJobs.filter((job) => {
      // if search box is empty show all jobs
      if (!searchJobByText) {
        return true;
      }
      return (
        job?.title?.toLowerCase().includes(searchJobByText.toLowerCase()) ||
        job?.company?.name.toLowerCase().includes(searchJobByText.toLowerCase())
      );
    });
    setFilterJobs(filteredJobs);
  }, [allAdminJobs, searchJobByText]);

  // handler to delet a job
  const deleteHandler = async (id) => {
    try {
      console.log("Deleting job:", id);

      const res = await axios.delete(`${JOB_API_END_POINT}/deletejob/${id}`, {
        withCredentials: true,
      });

      if (res.data.success) {
        toast.success(res.data.message);

        //  remove from UI instantly (NO reload)
        setFilterJobs((prev) => prev.filter((job) => job._id !== id));
      }
    } catch (error) {
      console.log("DELETE ERROR:", error);
      toast.error(error?.response?.data?.message || "Delete failed");
    }
  };

  return (
    <div>
      <Table>
        <TableCaption>A list of your recently posted jobs.</TableCaption>

        <TableHeader>
          <TableRow>
            <TableHead className="text-[1.1rem]">Company Name</TableHead>
            <TableHead className="text-[1.1rem]">Role</TableHead>
            <TableHead className="text-[1.1rem]">Date</TableHead>
            <TableHead className="text-right text-[1.1rem]">Action</TableHead>
          </TableRow>
        </TableHeader>

        <TableBody>
          {/* if no jobs exist */}
          {filterJobs?.length <= 0 ? (
            <TableRow>
              <TableCell colSpan={4}>You haven't posted any job yet.</TableCell>
            </TableRow>
          ) : (
            // loop through jobs
            filterJobs.map((job) => (
              <TableRow key={job._id}>
                {/* Company Name */}
                <TableCell className="text-[1rem]">
                  {job?.company?.company_name}
                </TableCell>

                {/* Job Role */}
                <TableCell className="text-[1rem]">{job?.title}</TableCell>

                {/* Created Date */}
                <TableCell className="text-[1rem]">
                  {job?.createdAt?.split("T")[0]}
                </TableCell>

                {/* Action Column */}
                <TableCell className="text-right cursor-pointer">
                  <Popover>
                    <PopoverTrigger
                      e
                      borderclassName="outline-non-none focus:outline-none focus:ring-0 focus-visible:ring-0"
                    >
                      <MoreHorizontal />
                    </PopoverTrigger>

                    <PopoverContent className="bg-[#1e1e1e]/95 text-white rounded-xl w-32 shadow-none border-none outline-none ring-0 focus:outline-none focus:ring-0">
                      {/* Edit Button */}
                      <div
                        onClick={() =>
                          navigate(`/admin/jobs/update/${job._id}`)
                        }
                        className="flex items-center gap-2 cursor-pointer"
                      >
                        <Edit2 className="w-4" />
                        <span>Edit</span>
                      </div>

                      {/* Applicants Button */}
                      <div
                        onClick={() =>
                          navigate(`/admin/jobs/${job._id}/applicants`)
                        }
                        className="flex items-center gap-2 cursor-pointer mt-2"
                      >
                        <Eye className="w-4" />
                        <span>Applicants</span>
                      </div>

                      <div
                        onClick={() => deleteHandler(job._id)}
                        className="flex items-center gap-2 cursor-pointer mt-2"
                      >
                        <Trash2 className="w-4" />
                        <span>Delete</span>
                      </div>
                    </PopoverContent>
                  </Popover>
                </TableCell>
              </TableRow>
            ))
          )}
        </TableBody>
      </Table>
    </div>
  );
};

export default AdminJobsTable;
