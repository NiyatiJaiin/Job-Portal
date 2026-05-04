// Filter Card section of JOBS PAGE (client)

import React, { useEffect, useState } from "react";
import { RadioGroup, RadioGroupItem } from "./ui/radio-group";
import { Label } from "./ui/label";
import { useDispatch } from "react-redux";
import { setSearchedQuery } from "@/redux/jobSlice";

// FILTER CONFIGURATION DATA
const filterData = [
  {
    filterType: "Location",
    array: [
      "Delhi",
      "Bengaluru",
      "Hyderabad",
      "Pune",
      "Mumbai",
      "Gurgaon",
      "Noida",
    ],
  },
  {
    filterType: "Industry",
    array: [
      "Frontend Developer",
      "Backend Developer",
      "Full-Stack Developer",
      "Web Designer",
      "Software Engineer",
      "Data Analyst",
      "Graphic Designer",
    ],
  },
  {
    filterType: "Salary",
    array: [
      "0-3 Lacs",
      "3-6 Lacs",
      "6-9 Lacs",
      "9-12 Lacs",
      "12-15 Lacs",
      "15-18 Lacs",
      "18-21 Lacs",
      "21+ Lacs",
    ],
  },
  {
    filterType: "Job Type",
    array: ["Full Time", "Part Time", "Internship", "Contract", "Volunteer"],
  },
  {
    filterType: "Onsite/Remote",
    array: ["Remote", "Hybrid", "In Office"],
  },
];

const FilterCard = () => {
  const dispatch = useDispatch();

  // ✅ separate state for each filter
  const [filters, setFilters] = useState({
    location: "",
    industry: "",
    salary: "",
    jobType: "",
    onSiteRemote: "",
  });

  // 🧠 maps UI label → state key
  const keyMap = {
    Location: "location",
    Industry: "industry",
    Salary: "salary",
    "Job Type": "jobType",
    "Onsite/Remote": "onSiteRemote",
  };

  // ✅ handles change per filter type
  const changeHandler = (type, value) => {
    setFilters((prev) => ({
      ...prev,
      [type]: value,
    }));
  };

  // ✅ send filters to redux
  useEffect(() => {
    dispatch(setSearchedQuery(filters));
  }, [filters, dispatch]);

  return (
    <div className="w-full p-4 rounded-xl bg-[#fff3] shadow-lg">
      {/* heading */}
      <h1 className="text-xl font-bold">
        <span className="text-[#49ff49]">Filter</span> Jobs
      </h1>

      <hr className="my-3" />

      {/* 🔁 render all filter sections */}
      {filterData.map((data, index) => {
        const type = keyMap[data.filterType];

        return (
          <div key={index} className="mb-4">
            {/* filter title */}
            <h1 className="font-semibold mb-2 text-[#49ff49]">
              {data.filterType}
            </h1>

            {/* ✅ separate RadioGroup for EACH filter */}
            <RadioGroup
              value={filters[type]}
              onValueChange={(value) => changeHandler(type, value)}
            >
              {data.array.map((item, i) => {
                const itemId = `id-${index}-${i}`;

                return (
                  <div key={i} className="flex items-center gap-2 my-1">
                    <RadioGroupItem value={item} id={itemId} />
                    <Label htmlFor={itemId}>{item}</Label>
                  </div>
                );
              })}
            </RadioGroup>
          </div>
        );
      })}
    </div>
  );
};

export default FilterCard;