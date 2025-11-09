import React, { useState } from "react";
import { FiMail } from "react-icons/fi";
import { AnimatePresence, motion } from "framer-motion";
import { NavLink } from "react-router-dom";

const slide = {
  initial: { opacity: 0, x: 100 },
  animate: { opacity: 1, x: 0 },
  exit:    { opacity: 0, x: 100 },
  transition: { duration: 0.3, ease: "easeOut" },
};

const Navbar = () => {
  const [Menu, setMenu] = useState(false);

  return (
    <>
      <div className="flex items-center justify-end w-[98%] h-[9vh] m-[15px] bg-[#eeeeee29] gap-5 text-xl">
        <AnimatePresence mode="wait">
          {Menu && (
            <motion.div
              key="nav-content"
              {...slide}
              className="flex gap-5 items-center"
            >
              <div className="p-2"><NavLink to={"services"}>Services</NavLink></div>
              <div className="p-2"><NavLink to={"aboutteam"}>Our Story</NavLink></div>
              <div className="p-2"><NavLink to={"portfolio"}>Their Stories</NavLink></div>
              <div className="p-2"><NavLink to={"/"}>Varnan</NavLink></div>
              <div className="p-5 bg-[#F15D2B] text-white py-3 rounded-full flex items-center justify-center gap-2">
                <NavLink to={"contactus"}>Let's Talk</NavLink>
                <FiMail />
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Menu button (NOT animated) */}
        <div className="p-2">
          <button
            onClick={() => setMenu(!Menu)}
            className="flex flex-col justify-center items-center w-10 h-10 relative transition-all duration-300"
          >
            <img
              src="src/Assets/MenuBrush.svg"
              alt="line"
              className={`w-full transition-all duration-300 origin-center ${
                Menu ? "rotate-45 translate-y-1.5" : ""
              }`}
            />
            <img
              src="src/Assets/MenuBrush.svg"
              alt="line"
              className={`w-full transition-all duration-300 origin-center ${
                Menu ? "-rotate-45 -translate-y-1.5" : ""
              }`}
            />
          </button>
        </div>
      </div>
    </>
  );
};

export default Navbar;
