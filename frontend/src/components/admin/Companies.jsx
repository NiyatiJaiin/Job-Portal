// COMPANIES PAGE for RECRUITERS

import React, { useEffect, useState } from "react";
import Navbar from "../shared/Navbar";
import { Input } from "../ui/input";
import { Button } from "../ui/button";
import CompaniesTable from "./CompaniesTable";
import { useNavigate } from "react-router-dom";
import useGetAllCompanies from "@/hooks/useGetAllCompanies";
import { useDispatch } from "react-redux";
import { setSearchCompanyByText } from "@/redux/companySlice";

const Companies = () => {
  const navigate = useNavigate(); // used for navigation between pages
  const dispatch = useDispatch(); // used to send data to redux store
  const [input, setInput] = useState(""); // stores text entered in filter input box

  useGetAllCompanies();  // custom hook to fetch all companies from backend

  useEffect(() => {
    dispatch(setSearchCompanyByText(input));  
  }, [input]);    // whenever input changes, update redux store for filtering

  return (
    <div> {/* main container for COMPANIES PAGE */}
      <Navbar />

      <div className="max-w-6xl mx-auto my-10"> {/* container for the main content */}
        <div className="flex items-center justify-between my-5">  {/* Section containing search input + new company button */}

           {/* Input field to filter companies by company name */}
          <Input 
            className="w-fit h-10"
            placeholder="Filter By Name"
            onChange={(e) => setInput(e.target.value)}
          />  

           {/* Button to navigate to company creation page */}
          <Button
            onClick={() => navigate("/admin/companies/create")}
            className="bg-[#49ff49] text-black font-bold hover:bg-transparent hover:border-[#49FF49] hover:text-white hover:shadow-[2px_2px_2px_#49ff49,_-2px_2px_2px_#49ff49,_2px_-2px_2px_#49ff49,_-2px_-2px_2px_#49ff49]"
          >
            New Company
          </Button>
        </div>

        <CompaniesTable />  {/* Table component to display all registered companies */}
      </div>
    </div>
  );
};

export default Companies;
