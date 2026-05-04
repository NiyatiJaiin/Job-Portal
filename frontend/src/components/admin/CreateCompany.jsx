//Create company page in for new company in COMPANIES PAGE

import React, { useState } from "react";
import Navbar from "../shared/Navbar";
import { Label } from "../ui/label";
import { Input } from "../ui/input";
import { Button } from "../ui/button";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { COMPANY_API_END_POINT } from "@/utils/constant";
import { toast } from "sonner";
import { useDispatch } from "react-redux";
import { setSingleCompany } from "@/redux/companySlice";

const CreateCompany = () => {

  const navigate = useNavigate();  // used for page navigation
  const dispatch = useDispatch();  // used to store company data in redux
  const [companyName, setCompanyName] = useState();  // local state for company name input

  // function to register new company
  const registerNewCompany = async () => {
    try {
      // sending company name to backend
      const res = await axios.post(
        `${COMPANY_API_END_POINT}/registercompany`, { companyName }, {
          headers: {
            "Content-Type": "application/json",
          },
          withCredentials: true,
        },
      );

      // if company created successfully
      if (res.data.success) {
        dispatch(setSingleCompany(res.data.company));  // save company data in redux
        toast.success(res.data.message);  // success toast message
        const companyId = res?.data?.company?._id;   // getting created company id
        navigate(`/admin/companies/${companyId}`);  // navigate to company setup page
      }
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div> {/* main container for create company page */}
      <Navbar />

      <div className="max-w-4xl mx-auto "> {/* main content container */}
        <div className="my-10">   {/* heading section */}
          <h1 className="font-bold text-2xl">Your Company Name</h1>
          <p className="text-gray-400">
            What would you like to name your company? You can change it later.
          </p>
        </div>

        <div className="outline-none border-none bg-[#fff3] rounded-md p-4">  {/* input box section */}
          <Label className="text-xl">Company Name</Label>   {/* label for input */}

           {/* input field for company name */}
          <Input
            type="text"
            className="my-2"
            placeholder="Enter your Company Name"
            onChange={(e) => setCompanyName(e.target.value)}
          />
        </div>

        <div className="flex items-center gap-2 my-10">  {/* buttons section */}

           {/* cancel button */}
          <Button
            className="bg-[#fff3] hover:bg-[#ffffff1a] text-xl hover:shadow-[2px_2px_2px_#fff3,_-2px_2px_2px_#fff3,_2px_-2px_2px_#fff3,_-2px_-2px_2px_#fff3]"
            onClick={() => navigate("/admin/companies")}
          >
            Cancel
          </Button>
          {/* continue button */}
          <Button
            onClick={registerNewCompany}
            className="bg-[#49ff49] text-xl text-black hover:bg-transparent hover:shadow-[2px_2px_2px_#49ff49,_-2px_2px_2px_#49ff49,_2px_-2px_2px_#49ff49,_-2px_-2px_2px_#49ff49] hover:text-white"
          >
            Continue
          </Button>
        </div>
      </div>
    </div>
  );
};

export default CreateCompany;
