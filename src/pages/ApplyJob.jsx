import React, { useContext, useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import { AppContext } from "../context/AppContext";
import Navbar from "../components/Navbar";
import { assets, jobsData } from "../assets/assets";
import Loading from "../components/Loading";
import kconvert from "k-convert";
import moment from "moment";
import Footer from "../components/Footer";
const ApplyJob = () => {
  const { id } = useParams();        // 👈 get id from route
  const { jobs } = useContext(AppContext); // 👈 jobsData from context
  const [jobData, setJobData] = useState(null);

  useEffect(() => {
    if (jobs && jobs.length > 0) {
      const foundJob = jobs.find((job) => job._id === id); // 👈 match by _id
      if (foundJob) {
        setJobData(foundJob);
        console.log("✅ Found Job:", foundJob);
      } else {
        console.log("⚠️ No job found for id:", id);
      }
    } else {
      console.log("⚠️ Jobs array is empty or undefined");
    }
  }, [id, jobs]);

  if (!jobData) return <p>Loading job...</p>;

  return jobsData ? (
   <>
   <Navbar />
    <div className="min-h-screen flex flex-col py-10 container px-4 2xl:px-20 mx-auto ">
      <div className="bg-white text-black rounded-lg w-ful">
        <div className="flex justify-center md:justify-between flex-wrap gap-4 px-14 py-20 mb-4 bg-sky-50 border border-sky-800 rounded-xl">
          <div className=" flex flex-col md:flex-row items-center">
            <img className="h-24 bg-white rounded-lg p-4 mr-8 max-md:mb-4" src={jobData.companyId.image} alt="" />
            <div className="text-center md:text-left text-neutral-700">
              <h1 className="text-2xl sm:text-4xl font-medium">{jobData.title}</h1>
              <div className="flex flex-row flex-wrap max-md:justify-center gap-y-2 gap-6 items-center text-gray-600 mt-8 scroll-mt-20">
                <span className="flex items-center gap-1">
                  <img src={assets.suitcase_icon} alt="" />
                  {jobData.companyId.name}
                </span>
                <span className="flex items-center gap-1">
                  <img src={assets.location_icon} alt="" />
                  {jobData.location}
                </span>
                <span className="flex items-center gap-1">
                  <img src={assets.person_icon} alt="" />
                  {jobData.level}
                </span>
                <span className="flex items-center gap-1">
                  <img src={assets.money_icon} alt="" />
                  CTC:{kconvert.convertTo(jobData.salary)}
                </span>
              </div>
            </div>
          </div>

          <div className="flex flex-col justify-center text-end text-sm max-md:mx-auto max-md:text-center ">
            <button className="bg-blue-600 p-2.5 px-10 text-white rounded hover:shadow-lg hover:bg-blue-700 transition-all duration-300">Apply Now</button>
            <p className="mt-1 text-gray-600">Posted {moment(jobData.date).fromNow()}</p>
          </div>
        </div>
        <div className="flex flex-col lg:flex-row justify-between items-start">
          <div className="w-full lg:w-2/3">
            <h2 className="font-bold text-2xl mb-4">Job description</h2>
            <div className="rich-text" dangerouslySetInnerHTML={{__html: jobData.description}}></div>
            <button className="bg-blue-600 p-2.5 px-10 text-white rounded hover:shadow-lg hover:bg-blue-700 transition-all duration-300 mt-10">Apply Now</button>
          </div>
        </div>
      </div>
     
    </div>
    <Footer />
    </>
  ):(
    <div>
    <Loading />
    </div>
  );
};

export default ApplyJob;
