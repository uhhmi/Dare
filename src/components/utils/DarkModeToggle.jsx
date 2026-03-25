import { useDarkMode } from "../../context/DarkModeContext.jsx";

import { CloudsIcon, SunIcon, StarsIcon, MoonIcon } from "./icons/UxIcons.jsx";

const DarkModeToggle = () => {
  const { darkMode, toggleDarkMode } = useDarkMode();

  return <button
    onClick={toggleDarkMode}
    className={`flex gap-2 m-2 h-fit shadow-inner rounded-full hover:cursor-pointer
      ${darkMode ? "bg-[#213166] shadow-blue-950" : "bg-sky-200 shadow-sky-500"} 
      transition-colors duration-1000 ease-in-out`}
  >    
    <span className={`absolute p-1 rounded-full scale-110 
      ${darkMode ? "bg-sky-300 border-4 border-indigo-950" : "translate-x-12 bg-sky-500 border-sky-500" } 
      transition-transform ease-in-out duration-700`}
    >
      { darkMode ? <CloudsIcon /> : <StarsIcon />}
    </span>
    <span className={`p-1`}><SunIcon /></span>
    <span className={`p-1`}><MoonIcon /></span>
    
  </button>
};

export default DarkModeToggle;
