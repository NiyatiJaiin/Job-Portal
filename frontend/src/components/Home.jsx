{
  /* HOME PAGE (navbar, hero section, category corousel, latest jobs, footer)*/
}
import React, { useEffect } from "react";
import Navbar from "./shared/Navbar";
import HeroSection from "./HeroSection";
import CategoryCorousel from "./CategoryCorousel";
import LatestJobs from "./LatestJobs";
import Footer from "./shared/Footer";
import useGetAllJobs from "@/hooks/useGetAllJobs";
import { useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";

const Home = () => {
  const { user } = useSelector((store) => store.auth); //access user data from redux store
  const navigate = useNavigate();

  //redirect logic for recruiters
  useEffect(() => {
    // If logged-in user is recruiter, redirect to admin companies page
    if (user?.role == "recruiter") {
      navigate("/admin/companies");
    }
  }, []);

  // CUSTOM HOOK TO FETCH ALL JOBS (global job data for homepage)
  useGetAllJobs();
  return (
    <div>
      <Navbar />
      <HeroSection />
      <CategoryCorousel />
      <LatestJobs />
      <Footer />
    </div>
  );
};

export default Home;
