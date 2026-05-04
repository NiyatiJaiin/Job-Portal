// custom hook to fetch all admin jobs and store them in redux

import { setAllAdminJobs } from "@/redux/jobSlice";
import { JOB_API_END_POINT } from "@/utils/constant";
import axios from "axios";
import { useEffect } from "react";
import { useDispatch } from "react-redux";

const useGetAllAdminJobs = () => {
  const dispatch = useDispatch();  // redux dispatch function to update job state

  useEffect(() => {
    // function to fetch all admin jobs from backend
    const fetchAllAdminJobs = async () => {
      // api call to get all admin jobs
      try {
        const res = await axios.get(`${JOB_API_END_POINT}/getadminjobs`, {
          withCredentials: true,
        });

        // update redux store if request is successful
        if (res.data.success) {
          dispatch(setAllAdminJobs(res.data.jobs));
        }
      } catch (error) {
        console.log(error);
      }
    };
    fetchAllAdminJobs();
  }, []);  // runs only once on component mount
};

export default useGetAllAdminJobs;
