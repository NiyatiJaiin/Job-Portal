// custom hook to fetch all jobs and store them in redux

import { setAllJobs } from "@/redux/jobSlice";
import { JOB_API_END_POINT } from "@/utils/constant";
import axios from "axios";
import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";

const useGetAllJobs = () => {
  const dispatch = useDispatch(); // redux dispatch function to update job state

  const { searchedQuery } = useSelector((store) => store.job);

  useEffect(() => {
    // function to fetch all jobs from backend
    const fetchAllJobs = async () => {
      // api call to get all jobs
      try {
        const res = await axios.get(
          `${JOB_API_END_POINT}/getalljobs?keyword=${searchedQuery}`,
          {
            withCredentials: true,
          },
        );

        // update redux store if request is successful
        if (res.data.success) {
          dispatch(setAllJobs(res.data.jobs));
        }
      } catch (error) {
        console.log(error);
      }
    };
    fetchAllJobs();
  }, []); // runs only once on component mount
};

export default useGetAllJobs;
