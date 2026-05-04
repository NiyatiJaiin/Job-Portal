//custom hook to fetch single company by id and store them in redux

import { setSingleCompany } from "@/redux/companySlice";
import { COMPANY_API_END_POINT } from "@/utils/constant";
import axios from "axios";
import { useEffect } from "react";
import { useDispatch } from "react-redux";

const useGetCompanyById = (companyId) => {
  // redux dispatch function to update single company state
  const dispatch = useDispatch();

  // effect runs whenever companyId changes
  useEffect(() => {
    // function to fetch single company data from backend api
    const fetchSingleCompany = async () => {
      try {
        // api call to get company by id
        const res = await axios.get(`${COMPANY_API_END_POINT}/getcompany/${companyId}`,
          {
            withCredentials: true,
          },
        );

        // update redux store if response is successful
        if (res.data.success) {
          dispatch(setSingleCompany(res.data.company));
        }
      } catch (error) {
        console.log(error);
      }
    };
    fetchSingleCompany();  // calling function to execute api request
  }, [companyId, dispatch]);  // re-run when companyId changes
};

export default useGetCompanyById;
