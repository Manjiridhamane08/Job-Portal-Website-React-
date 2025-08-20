// src/context/AppContext.jsx
import { createContext, useState } from "react";
import { jobsData } from "../assets/assets";

export const AppContext = createContext();

export const AppContextProvider = ({ children }) => {
    const [showRecruiterLogin, setShowRecruiterLogin] = useState(false);

  // Add jobs from assets
  const [jobs, setJobs] = useState(jobsData);


  const [searchFilter, setSearchFilter] = useState({
    title: "",
    location: "",
  });

  const [isSearched, setIsSearched] = useState(false);

  const value = {
    showRecruiterLogin,
    setShowRecruiterLogin,
    searchFilter,
    setSearchFilter,
    isSearched,
    setIsSearched, jobs,          // ✅ now jobs are available
    setJobs,
  };

  console.log("Jobs in context:", jobs); // ✅ verify in console

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
};
