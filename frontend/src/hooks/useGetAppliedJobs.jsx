// cutom hook to fetch all applied jobs by a student and store them in redux

import { setAllAppliedJobs } from "@/redux/jobSlice";
import { APPLICATION_API_END_POINT } from "@/utils/constant";
import axios from "axios";
import { useEffect } from "react";
import { useDispatch } from "react-redux";

const useGetAppliedJobs = () => {
  const dispatch = useDispatch();

  useEffect(() => {
    // function to fetch all jobs applied by current user
    const fetchApppliedJobs = async () => {
      try {
        const res = await axios.get(
          `${APPLICATION_API_END_POINT}/getappliedjobs`,
          { withCredentials: true },  // include cookies for authentication
        );

        if (res.data.success) {
          dispatch(setAllAppliedJobs(res.data.application));
        }
      } catch (error) {
        console.log(error);
      }
    };
    fetchApppliedJobs();
  }, []);  // runs only once on mount
};

export default useGetAppliedJobs;
