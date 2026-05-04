// Category Carousel section of HOME PAGE (client)

import React from "react";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "./ui/carousel";
import { Button } from "./ui/button";
import { useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import { setSearchedQuery } from "@/redux/jobSlice";

const category = [
  "Frontend Developer",
  "Backend Developer",
  "Software Engineer",
  "Graphic Designer",
  "Full-Stack Developer",
  "Data Analyst",
  "Web Designer",
];

const CategoryCorousel = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const searchJobHandler = (query) => {
    dispatch(setSearchedQuery(query));
    navigate("/browse");
  };

  return (
    <div>
      {" "}
      {/* main container of category carousel */}
      <Carousel className="w-full max-w-xl mx-auto my-auto">
        <CarouselContent>
          {category.map((cat, index) => (
            <CarouselItem className="md:basis-1/2 lg:basis-1/3">
              <Button onClick={() => searchJobHandler(cat)} variant="outline">
                {cat}
              </Button>
            </CarouselItem>
          ))}
        </CarouselContent>
        <CarouselPrevious className="outline-none border-none bg-[#fff3]" />
        <CarouselNext className="outline-none border-none bg-[#fff3]" />
      </Carousel>
    </div>
  );
};

export default CategoryCorousel;
