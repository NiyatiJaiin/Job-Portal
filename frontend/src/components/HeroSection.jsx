// Hero section of HOME PAGE (main heading,search button,and para)

import React, { useState } from "react";
import { Button } from "./ui/button";
import { Search } from "lucide-react";
import { useDispatch } from "react-redux";
import { setSearchedQuery } from "@/redux/jobSlice";
import { useNavigate } from "react-router-dom";

const HeroSection = () => {
  const [query, setQuery] = useState("");
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const searchJobHandler = () => {
    dispatch(setSearchedQuery(query));
    navigate("/browse")
  };

  return (
    <div className="text-center">
      {" "}
      {/* main container of hero section */}
      <div className="flex flex-col gap-5 my-10">
        {" "}
        {/* main content stack */}
        <span className="mx-auto px-4 py-2  rounded-full bg-[#323946] text-[#49ff49] font-medium">
          No. 1 Job Hunt Website
        </span>
        <h1 className="font-bold text-5xl ">
          Search, Apply & <br />
          Get Your <span className="text-[#49ff49]">Dream Jobs</span>
        </h1>
        <p>
          Find top jobs, connect with recruiters, and build your dream career
          with confidence today.
        </p>
        <div className="flex w-[40%] border border-[#323946] bg-[#fff3] shadow-lg pl-3 rounded-full items-center gap-4 mx-auto overflow-hidden outline-none border-none">
          {/* search bar container */}
          <input
            type="text"
            placeholder="Find your dream jobs"
            onChange={(e) => setQuery(e.target.value)}
            className="outline-none border-none w-full bg-transparent"
          />

          <Button onClick={searchJobHandler}>
            <Search className="h-5 w-5" />
          </Button>
        </div>
      </div>
    </div>
  );
};

export default HeroSection;
