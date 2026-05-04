// APPLICANTS TABLE COMPONENT (displays list of applicants with actions)

import React from "react";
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
import { MoreHorizontal } from "lucide-react";
import { useSelector } from "react-redux";
import { toast } from "sonner";
import axios from "axios";
import { APPLICATION_API_END_POINT } from "@/utils/constant";

const shortListingStatus = ["Accepted", "Rejected"];  // options for shortlisting applicants

const ApplicantsTable = () => {  
  const { applicants } = useSelector((store) => store.application);  // get applicants data from redux

  // handles status update (accept/reject)
  const statusHandler = async (status, id) => {
    try {
      const res = await axios.post(
        `${APPLICATION_API_END_POINT}/status/${id}/update`,
        { status },
        { withCredentials: true }, // send cookies for authentication
      );

      if (res.data.success) {
        toast.success(res.data.message);
      }
    } catch (error) {
      toast.error(error.response.data.message);
    }
  };

  return ( 
    <div>  {/* main container for table */}
      <Table>  {/* table wrapper */}
        <TableCaption>A list of recent applicants</TableCaption>
        <TableHeader>
          <TableRow>
            <TableHead className="text-[1.1rem]">Full Name</TableHead>
            <TableHead className="text-[1.1rem]">Email</TableHead>
            <TableHead className="text-[1.1rem]">Contact</TableHead>
            <TableHead className="text-[1.1rem]">Resume</TableHead>
            <TableHead className="text-[1.1rem]">Date</TableHead>
            <TableHead className="text-right text-[1.1rem]">Action</TableHead>
          </TableRow>
        </TableHeader>

        <TableBody>  {/* table body where data is mapped */}
          {applicants &&
            applicants?.applications?.map((item) => (
              <tr key={item._id}>  {/* each applicant row */}
                <TableCell className="text-[1rem]">  {/* applicant full name */}
                  {item?.applicant?.fullname}
                </TableCell>
                <TableCell className="text-[1rem]">  {/* applicant email */}
                  {item?.applicant?.email}
                </TableCell>
                <TableCell className="text-[1rem]">  {/* applicant contact number */}
                  {item?.applicant?.phoneNumber}
                </TableCell>
                <TableCell className="text-[1rem] text-[#6bed6b]">  {/* resume link or NA */}
                  {item?.applicant?.profile?.resume ? (
                    <a
                      href={item?.applicant?.profile?.resume}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      {item?.applicant?.profile?.resumeOriginalName}
                    </a>
                  ) : (
                    <span>NA</span>
                  )}
                </TableCell>
                <TableCell className="text-[1rem]">  {/* application date */}
                  {item?.createdAt.split("T")[0]}
                </TableCell>
                <TableCell className="float-right cursor-pointer">  {/* action column (accept/reject) */}
                  <Popover>
                    <PopoverTrigger>
                      <MoreHorizontal />
                    </PopoverTrigger>

                    {/* dropdown content for actions */}
                    <PopoverContent className="bg-[#1e1e1e]/95 text-white rounded-xl w-32 shadow-none border-none outline-none ring-0 focus:outline-none focus:ring-0">
                     {/* mapping status options */}
                      {shortListingStatus.map((status, index) => {
                        return (
                          <div
                            onClick={()=> statusHandler(status,item?._id)}  // update status on click
                            key={index}
                            className="flex w-fit items-center cursor-pointer"
                          >
                            <span>{status}</span>
                          </div>
                        );
                      })}
                    </PopoverContent>
                  </Popover>
                </TableCell>
              </tr>
            ))}
        </TableBody>
      </Table>
    </div>
  );
};

export default ApplicantsTable;
