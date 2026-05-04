// custom hook to fetch all companies and store them in redux

import { setCompanies } from "@/redux/companySlice";
import { COMPANY_API_END_POINT } from "@/utils/constant";
import axios from "axios";
import { useEffect } from "react";
import { useDispatch } from "react-redux";

const useGetAllCompanies = (companyId) => {
  const dispatch = useDispatch();  // redux dispatch function to update store

  useEffect(() => {
    // function to fetch all companies from backend
    const fetchCompanies = async () => {
      try {
        // api call to get all companies
        const res = await axios.get(`${COMPANY_API_END_POINT}/getcompany`,
          {
            withCredentials: true,
          },
        );

        // updating redux store if request is successful
        if (res.data.success) {
          dispatch(setCompanies(res.data.companies));
        }
      } catch (error) {
        console.log(error);
      }
    };
    fetchCompanies();
  }, []);  // runs only once on component mount
};

export default useGetAllCompanies;
