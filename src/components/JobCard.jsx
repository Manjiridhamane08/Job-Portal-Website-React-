import React from "react";
import { assets } from "../assets/assets";
import { useNavigate } from "react-router-dom";

const JobCard = ({ job }) => {
  const navigate = useNavigate();

  return (
    <div className="border p-4 rounded-lg shadow-sm bg-white hover:shadow-md transition">
      {/* Company Icon */}
      <div className="mb-4">
        <img
          src={assets.company_icon}
          alt="Company Icon"
          className="w-12 h-12"
        />
      </div>

      {/* Job Title */}
      <h4 className="font-semibold text-lg mb-2">{job.title}</h4>

      {/* Job Details */}
      <div className="flex flex-wrap gap-3 text-gray-600 text-sm mb-3">
        <span className="bg-blue-50 border border-blue-200 px-4 py-1.5 rounded">
          {job.location}
        </span>
        <span className="bg-red-50 border border-red-200 px-4 py-1.5 rounded">
          {job.level}
        </span>
      </div>

      {/* Description */}
      <p
        className="text-gray-700 text-sm mb-4"
        dangerouslySetInnerHTML={{
          __html: job.description.slice(0, 150) + "...",
        }}
      ></p>

      {/* Action Buttons */}
      <div className="flex gap-3">
        <button
          onClick={() => {
            navigate(`/apply-job/${job._id}`);
            scrollTo(0, 0);
          }}
          className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600"
        >
          Apply now
        </button>
        <button
          onClick={() => {
            navigate(`/apply-job/${job._id}`);
            scrollTo(0, 0);
          }}
          className="border border-gray-300 px-4 py-2 rounded hover:bg-gray-100"
        >
          Learn more
        </button>
      </div>
    </div>
  );
};

export default JobCard;
