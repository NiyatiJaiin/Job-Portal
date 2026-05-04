// APPLICANTS PAGE (admin side - shows all applicants for a job)

import React, { useEffect } from "react";
import Navbar from "../shared/Navbar";
import ApplicantsTable from "./ApplicantsTable";
import axios from "axios";
import { APPLICATION_API_END_POINT } from "@/utils/constant";
import { useParams } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { setAllApplicants } from "@/redux/applicantionSlice";

const Applicants = () => {
  const params = useParams();  // gets job id from url params
  const dispatch = useDispatch();

  const { applicants } = useSelector((store) => store.application);  // fetch applicants data from redux store

  useEffect(() => {
    // function to fetch all applicants for a specific job
    const fetchAllApplicants = async () => {
      try {
        const res = await axios.get(
          `${APPLICATION_API_END_POINT}/${params.id}/getapplicant`,
          { withCredentials: true }, // include cookies for auth
        );

        if (res.data.success) {
          dispatch(setAllApplicants(res.data.job));  // store applicants data in redux
        }
      } catch (error) {
        console.log(error);
      }
    };
    fetchAllApplicants();  // call function on component mount
  }, []);  // empty dependency array = runs once

  return (
    <div>  {/* main container of applicants page */}
      <Navbar />

      <div className="max-w-7xl mx-auto px-16">  {/* content wrapper with width + padding */}
        
        {/* heading with total applicants count */}
        <h1 className="font-bold text-xl my-5">
          Applicants <span className="text-[#49ff49]">({applicants?.applications?.length})</span>
        </h1>

        <ApplicantsTable />
      </div>
    </div>
  );
};

export default Applicants;
