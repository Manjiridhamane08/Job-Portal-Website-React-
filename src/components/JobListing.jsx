// src/components/JobListing.jsx
import React, { useContext, useState, useEffect } from "react";
import { AppContext } from "../context/AppContext";
import { assets, JobCategories, JobLocations, jobsData } from "../assets/assets";
import JobCard from "./JobCard";

const JobListing = () => {
  const { searchFilter, setSearchFilter, setIsSearched } = useContext(AppContext);

  const [showFilter, setShowFilter] = useState(true);
  const [currentPage, setCurrentPage] = useState(1);
  const [selectedCategories, setSelectedCategories] = useState([]);
  const [selectedLocations, setSelectedLocations] = useState([]);
  const [filteredJobs, setFilteredJobs] = useState(jobsData);

  // Filter jobs whenever searchFilter or checkboxes change
  useEffect(() => {
    let tempJobs = [...jobsData];

    // Filter by Navbar search
    if (searchFilter.title?.trim() !== "") {
      tempJobs = tempJobs.filter(job =>
        job.title.toLowerCase().includes(searchFilter.title.toLowerCase())
      );
    }
    if (searchFilter.location?.trim() !== "") {
      tempJobs = tempJobs.filter(job =>
        job.location.toLowerCase().includes(searchFilter.location.toLowerCase())
      );
    }

    // Filter by category checkboxes
    if (selectedCategories.length > 0) {
      tempJobs = tempJobs.filter(job => selectedCategories.includes(job.category));
    }

    // Filter by location checkboxes
    if (selectedLocations.length > 0) {
      tempJobs = tempJobs.filter(job => selectedLocations.includes(job.location));
    }

    setFilteredJobs(tempJobs);
    setCurrentPage(1); // reset pagination when filters change
  }, [searchFilter, selectedCategories, selectedLocations]);

  const handleCategoryChange = category => {
    setSelectedCategories(prev =>
      prev.includes(category) ? prev.filter(c => c !== category) : [...prev, category]
    );
  };

  const handleLocationChange = location => {
    setSelectedLocations(prev =>
      prev.includes(location) ? prev.filter(l => l !== location) : [...prev, location]
    );
  };

  // Clear Navbar search
  const handleClearSearch = () => {
    setSearchFilter({ title: "", location: "" });
    setIsSearched(false);
  };

  // Pagination
  const jobsPerPage = 6;
  const totalPages = Math.ceil(filteredJobs.length / jobsPerPage);
  const paginatedJobs = filteredJobs.slice(
    (currentPage - 1) * jobsPerPage,
    currentPage * jobsPerPage
  );

  return (
    <div className="container 2xl:pr-32 px-7 mx-auto flex lg:flex-row max-lg:space-y-8 py-8 flex-col gap-5">
      {/* Sidebar */}
      <div className="w-full lg:w-1/4 bg-white px-4">
        {/* Clear Search Button */}
        {(searchFilter.title || searchFilter.location) && (
          <button
            onClick={handleClearSearch}
            className="px-4 py-2 mb-4 bg-red-500 text-white rounded"
          >
            Clear Search
          </button>
        )}

        <button
          onClick={() => setShowFilter(prev => !prev)}
          className="px-6 py-1.5 rounded border border-gray-400 lg:hidden mb-4"
        >
          {showFilter ? "Close Filters" : "Filters"}
        </button>

        {/* Category Filter */}
        <div className={showFilter ? "" : "max-lg:hidden"}>
          <h4 className="font-medium text-lg py-4">Filter by Categories</h4>
          <ul className="space-y-2 text-gray-600">
            {JobCategories.map((category, idx) => (
              <li key={idx} className="flex gap-2 items-center">
                <input
                  type="checkbox"
                  className="scale-125"
                  checked={selectedCategories.includes(category)}
                  onChange={() => handleCategoryChange(category)}
                />
                {category}
              </li>
            ))}
          </ul>
        </div>

        {/* Location Filter */}
        <div className={showFilter ? "" : "max-lg:hidden mt-4"}>
          <h4 className="font-medium text-lg py-4">Filter by Location</h4>
          <ul className="space-y-2 text-gray-600">
            {JobLocations.map((location, idx) => (
              <li key={idx} className="flex gap-2 items-center">
                <input
                  type="checkbox"
                  className="scale-125"
                  checked={selectedLocations.includes(location)}
                  onChange={() => handleLocationChange(location)}
                />
                {location}
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Job Listing */}
      <section className="w-full lg:w-3/4 text-gray-800 max-lg:px-4">
        <h3 className="font-medium text-3xl py-2" id="job-list">
          Latest Jobs For You 
        </h3>
        <p className="mb-8">Get your desired job from top companies</p>
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4">
          {paginatedJobs.length > 0 ? (
            paginatedJobs.map(job => <JobCard key={job._id || job.id} job={job} />)
          ) : (
            <p>No jobs found for selected filters.</p>
          )}
        </div>

        {/* Pagination */}
        {totalPages > 1 && (
          <div className="flex justify-center items-center space-x-2 mt-6">
            <button
              onClick={() => setCurrentPage(Math.max(currentPage - 1, 1))}
              className="px-3 py-1 border rounded"
            >
              Prev
            </button>
            {Array.from({ length: totalPages }).map((_, i) => (
              <button
                key={i}
                onClick={() => setCurrentPage(i + 1)}
                className={`px-3 py-1 border rounded ${currentPage === i + 1 ? "bg-gray-300" : ""}`}
              >
                {i + 1}
              </button>
            ))}
            <button
              onClick={() => setCurrentPage(Math.min(currentPage + 1, totalPages))}
              className="px-3 py-1 border rounded"
            >
              Next
            </button>
          </div>
        )}
      </section>
    </div>
  );
};

export default JobListing;
