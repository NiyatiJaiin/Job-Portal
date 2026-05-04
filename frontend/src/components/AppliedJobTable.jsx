//Applied job table of PROFILE SECTION in view profile of prof. img (client)

import React from "react";
import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "./ui/table";
import { Badge } from "./ui/badge";
import { useSelector } from "react-redux";

const AppliedJobTable = () => {
  const { allAppliedJobs } = useSelector((store) => store.job);

  return (
    <div>
      {" "}
      {/* main container of apllied jobs table */}
      <Table>
        <TableCaption>A list of your Applied Jobs</TableCaption>
        <TableHeader>
          <TableRow className="text-xl">
            <TableHead>Date</TableHead>
            <TableHead>Job Role</TableHead>
            <TableHead>Company</TableHead>
            <TableHead className="text-right">Status</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {/* mapping dummy data (replace with api data later) */}
          {allAppliedJobs.length <= 0 ? (
            <span>You haven't applied to any job yet.</span>
          ) : (
            allAppliedJobs.map((appliedJob) => (
              <TableRow key={appliedJob._id}>
                <TableCell className="text-[1rem]">
                  {appliedJob.createdAt.split("T")[0]}
                </TableCell>
                <TableCell className="text-[1rem]">
                  {appliedJob.job.title}
                </TableCell>
                <TableCell className="text-[1rem]">
                  {appliedJob.job.company.company_name}
                </TableCell>
                <TableCell className="text-right">
                  <Badge
                    className={`${appliedJob?.status == "rejected" ? "bg-[#f57373] text-black rounded-full text-[1rem]" : appliedJob?.status == "pending" ? "bg-[#fff3]  rounded-full text-[1rem]" : "bg-[#49ff49] rounded-full text-[1rem] text-black"}`}
                  >
                    {appliedJob.status}
                  </Badge>
                </TableCell>
              </TableRow>
            ))
          )}
        </TableBody>
      </Table>
    </div>
  );
};

export default AppliedJobTable;
