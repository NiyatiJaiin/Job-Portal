import React, { useEffect, useState } from "react";
import Navbar from "../shared/Navbar";
import { Button } from "../ui/button";
import { ArrowLeft, Loader2 } from "lucide-react";
import { Label } from "../ui/label";
import { Input } from "../ui/input";
import axios from "axios";
import { COMPANY_API_END_POINT } from "@/utils/constant";
import { useNavigate, useParams } from "react-router-dom";
import { toast } from "sonner";
import { useSelector } from "react-redux";
import useGetCompanyById from "@/hooks/useGetCompanyById";

const SetupCompany = () => {
  // local state for company form inputs
  const [input, setInput] = useState({
    name: "",
    description: "",
    website: "",
    location: "",
    file: null,
  });

  const { singleCompany } = useSelector((store) => store.company);  // getting single company data from redux store
  const [loading, setLoading] = useState(false);   // loading state for update button
  const params = useParams();  // getting company id from URL params
  useGetCompanyById(params.id)  // custom hook to fetch company by id
  const navigate = useNavigate();  // used for page navigation

  // handles text input changes
  const changeEventHandler = (e) => {
    setInput({ ...input, [e.target.name]: e.target.value });
  };

  // handles file input change (logo upload)
  const changeFileHandler = (e) => {
  const file = e.target.files?.[0];
  setInput({ ...input, file });
};

  // form submit handler for updating company
  const submitHandler = async (e) => {
    e.preventDefault();
    const formData = new FormData();  // creating formData for multipart/form-data
    formData.append("name", input.name);
    formData.append("description", input.description);
    formData.append("website", input.website);
    formData.append("location", input.location);

    // only append file if selected
    if (input.file) {
      formData.append("file", input.file);
    }

    try {
      setLoading(true);
  
      // sending update request to backend
      const res = await axios.put(
        `${COMPANY_API_END_POINT}/updatecompany/${params.id}`,
        formData,
        {
          headers: {
            "Content-Type": "multipart/form-data",
          },
          withCredentials: true,
        })

        // if update successful
        if (res.data.success) {
                toast.success(res.data.message);
                navigate("/admin/companies");   // navigate back to companies page
            }
        } catch (error) {
            console.log(error);
            toast.error(error.response.data.message);
        } finally {
            setLoading(false);
        }
    }

  // pre-filling form with already existing company data
  useEffect(() => {
    setInput({
      name: singleCompany.company_name || "",
      description: singleCompany.description || "",
      website: singleCompany.website || "",
      location: singleCompany.location || "",
      file: singleCompany.file || null,
    });
  }, [singleCompany]);

  return (
    <div> {/* main container */}
      <Navbar />

      <div className="max-w-xl mx-auto my-10"> {/* main content */}
        <form
          onSubmit={submitHandler}
          className="bg-[#fff3] rounded-md p-4 my-10"
        >
          <div className="flex items-center gap-14 p-3">  {/* top section with back button + heading */}

            {/* back button */}
            <Button
              onClick={() => navigate("/admin/companies")}
              variant="outline"
              className="flex items-center gap-2 px-5 py-2 rounded-lg border border-gray-500 bg-transparent hover:bg-[#ffffff10] text-white"
            >
              <ArrowLeft />
              <span>Back</span>
            </Button>

            <h1 className="font-bold text-3xl">  {/* page heading */}
              Company <span className="text-[#49ff49]">Setup</span>
            </h1>
          </div>

          <div className="grid grid-cols-2 gap-4 py-5">   {/* form fields section */}
            <div>  {/* company name */}
              <Label className="py-2 text-lg">Company Name</Label>
              <Input
                type="text"
                name="name"
                value={input.name}
                onChange={changeEventHandler}
                className="bg-[#fff3] border-none outline-none"
              />
            </div>
            <div>  {/* company description */}
              <Label className="py-2 text-lg">Description</Label>
              <Input
                type="text"
                name="description"
                value={input.description}
                onChange={changeEventHandler}
                className="bg-[#fff3] border-none outline-none"
              />
            </div>
            <div>   {/* company website */}
              <Label className="py-2 text-lg">Website</Label>
              <Input
                type="text"
                name="website"
                value={input.website}
                onChange={changeEventHandler}
                className="bg-[#fff3] border-none outline-none"
              />
            </div>
            <div>  {/* company location */}
              <Label className="py-2 text-lg">Location</Label>
              <Input
                type="text"
                name="location"
                value={input.location}
                onChange={changeEventHandler}
                className="bg-[#fff3] border-none outline-none"
              />
            </div>
            <div>  {/* company logo upload */}
              <Label className="py-2 text-lg">Logo</Label>
              <Input
                type="file"
                accept="/image/*"
                onChange={changeFileHandler}
                className="bg-[#fff3] border-none outline-none"
              />
            </div>
          </div>

          {/* update button section */}
          {loading ? (
            // loading button while request is processing
            <Button className="w-full my-4 bg-[#49ff49] text-2xl text-black">
              {" "}
              <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              Please Wait
            </Button>
          ) : (
            // normal update button
            <Button
              type="submit"
              className="w-full my-4 bg-[#49ff49] text-2xl text-black hover:bg-transparent hover:shadow-[2px_2px_2px_#49ff49,_-2px_2px_2px_#49ff49,_2px_-2px_2px_#49ff49,_-2px_-2px_2px_#49ff49] hover:text-white"
            >
              Update
            </Button>
          )}
        </form>
      </div>
    </div>
  );
};

export default SetupCompany; 
