// Companies Table for COMPANIES PAGE OF ADMIN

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
import { Avatar, AvatarImage } from "../ui/avatar";
import { Popover, PopoverContent, PopoverTrigger } from "../ui/popover";
import { Edit2, MoreHorizontal, Trash2 } from "lucide-react";
import { useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { toast } from "sonner";
import { COMPANY_API_END_POINT } from "@/utils/constant";
import axios from "axios";

// getting companies list and search text from redux store
const CompaniesTable = () => {
  const { companies, searchCompanyByText } = useSelector(
    (store) => store.company || {},
  );
  const [filterCompany, setFilterCompany] = useState(companies || []); // local state for filtered companies after search
  const navigate = useNavigate(); // used for navigation to company setup page

  // filter companies whenever companies list or search text changes
  useEffect(() => {
    const filteredCompany =
      companies.length >= 0 &&
      companies.filter((company) => {
        // if search box is empty show all companies
        if (!searchCompanyByText) {
          return true;
        }

        // filter by company name
        return company?.company_name
          ?.toLowerCase()
          .includes(searchCompanyByText.toLowerCase());
      });
    setFilterCompany(filteredCompany);
  }, [companies, searchCompanyByText]);

  const deleteCompanyHandler = async (id) => {
    try {
      console.log("Deleting company:", id);

      const res = await axios.delete(
        `${COMPANY_API_END_POINT}/deletecompany/${id}`,
        {
          withCredentials: true,
        },
      );

      if (res.data.success) {
        toast.success(res.data.message);

        // update UI
        setFilterCompany((prev) => prev.filter((c) => c._id !== id));
      }
    } catch (error) {
      console.log(error);
      toast.error(error?.response?.data?.message || "Delete failed");
    }
  };

  return (
    <div>
      {" "}
      {/* main container of the table */}
      <Table>
        {/* table wrapper */}
        <TableCaption>
          {/* small text shown below table */}A list of your recently Registered
          Companies.
        </TableCaption>
        <TableHeader>
          {/* table heading section */}
          <TableRow>
            <TableHead className="text-[1.1rem]">Logo</TableHead>
            <TableHead className="text-[1.1rem]">Name</TableHead>
            <TableHead className="text-[1.1rem]">Date</TableHead>
            <TableHead className="text-right text-[1.1rem]">Action</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {/* table body section */}
          {/* if no company exists */}
          {filterCompany.length <= 0 ? (
            <TableRow>
              <TableCell colSpan={4}>
                You haven't registered any company yet.
              </TableCell>
            </TableRow>
          ) : (
            // loop through all filtered companies
            filterCompany.map((company) => (
              <TableRow key={company._id}>
                <TableCell>
                  {" "}
                  {/* company logo */}
                  <Avatar className="h-12 w-12 bg-white border-border-gray-300">
                    <AvatarImage
                      src={company.logo}
                      className="object-contain p-0.5"
                    />
                  </Avatar>
                </TableCell>

                <TableCell className="text-[1rem]">
                  {/* company name */}
                  {company.company_name}
                </TableCell>

                <TableCell className="text-[1rem]">
                  {/* company creation date */}
                  {company.createdAt.split("T")[0]}
                </TableCell>
                <TableCell className="text-right cursor-pointer">                  
                  {/* action column with edit option */}
                  <Popover>
                    <PopoverTrigger className="outline-none border-none focus:outline-none focus:ring-0 focus-visible:ring-0">
                      {/* three dots icon */}
                      <MoreHorizontal />
                    </PopoverTrigger>

                    <PopoverContent className="bg-[#1e1e1e]/95 text-white rounded-xl w-32 shadow-none border-none outline-none ring-0 focus:outline-none focus:ring-0">
                      {/* popup content shown after clicking dots */}
                      {/* edit button inside popup */}
                      <div
                        onClick={() =>
                          navigate(`/admin/companies/${company._id}`)
                        }
                        className="flex items-center gap-2 cursor-pointer"
                      >
                        <Edit2 className="w-4" />
                        <span>Edit</span>
                      </div>
                      <div
                        onClick={() => deleteCompanyHandler(company._id)}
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

export default CompaniesTable;
