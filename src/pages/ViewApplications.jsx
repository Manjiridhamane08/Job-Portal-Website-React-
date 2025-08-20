import React from "react";
import { assets, viewApplicationsPageData } from "../assets/assets";

const ViewApplications = () => {
  return (
    <div className="container mx-auto p-4">
      <div className="overflow-x-auto">
        <table className="min-w-[720px] w-full bg-white border border-gray-200 border-collapse text-sm sm:text-base">
          <thead className="bg-gray-50">
            <tr className="border-b">
              <th className="py-2 px-4 text-left">#</th>
              <th className="py-2 px-4 text-left">User Name</th>
              <th className="py-2 px-4 text-left">Job Title</th>
              <th className="py-2 px-4 text-left">Location</th>
              <th className="py-2 px-4 text-left">Resume</th>
              <th className="py-2 px-4 text-left">Action</th>
            </tr>
          </thead>

          <tbody>
            {viewApplicationsPageData.map((applicant, index) => {
              return (
                <tr key={applicant.id ?? index} className="text-gray-700 border-b">
                  <td className="py-2 px-4">{index + 1}</td>
                  <td className="py-2 px-4">{applicant.name}</td>
                  <td className="py-2 px-4">{applicant.jobTitle}</td>
                  <td className="py-2 px-4">{applicant.location}</td>
                  <td className="py-2 px-4">
                    <a
                      href={applicant.resume}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded px-3 py-1 bg-blue-50 text-blue-600 hover:bg-blue-100 whitespace-nowrap"
                    >
                      Resume
                      <img
                        src={assets.resume_download_icon}
                        alt="Download Resume"
                        className="w-4 h-4"
                      />
                    </a>
                  </td>

                  <td className="py-2 px-4">
                    <div className="relative inline-block group">
                      <button className="px-2 text-gray-600">⋮</button>
                      {/* Dropdown */}
                      <div className="hidden group-hover:block absolute right-0 top-full mt-2 w-36 rounded border bg-white shadow z-50">
                        <button className="block w-full text-left px-4 py-2 hover:bg-gray-100 text-green-600">
                          Accept
                        </button>
                        <button className="block w-full text-left px-4 py-2 hover:bg-gray-100 text-red-600">
                          Reject
                        </button>
                      </div>
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default ViewApplications;
