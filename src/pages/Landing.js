import React from "react";
import { motion } from "framer-motion";

const pageVariants = {
  initial: {
    opacity: 0,
    x: "100vw",
  },
  animate: {
    opacity: 1,
    x: 0,
    transition: {
      type: "spring",
      stiffness: 100,
    },
  },
  exit: {
    opacity: 0,
    x: "-100vw",
    transition: {
      duration: 0.5,
    },
  },
};

const LandingPage = ({ onLogin, onCreateAccount }) => {
  return (
    <motion.div
      variants={pageVariants}
      initial="initial"
      animate="animate"
      exit="exit"
      className="flex items-center justify-center min-h-screen bg-gray-100 p-4"
    >
      <div className="relative w-full max-w-md h-[calc(100vh-2rem)] bg-white rounded-3xl shadow-lg flex flex-col overflow-hidden">
        <div className="flex-grow flex items-start justify-center pt-8"></div>
        <div className="p-8 flex flex-col items-center">
          <div className="w-full text-left mb-8">
            <h1 className="text-4xl font-semibold mb-2">Welcome to PopX</h1>
            <p className="text-gray-500 text-2xl">
              Lorem ipsum dolor sit amet,
              <br />
              consectetur adipiscing elit,
            </p>
          </div>
          <button
            onClick={onCreateAccount}
            className="w-full bg-purple-700 text-white py-3 rounded-lg mb-4 text-center font-semibold text-lg hover:bg-purple-900 transition-colors duration-200"
          >
            Create Account
          </button>
          <button
            onClick={onLogin}
            className="w-full bg-violet-300 text-black py-3 rounded-lg text-center font-semibold text-lg hover:bg-violet-500 hover:text-white transition-colors duration-200"
          >
            Already Registered? Login
          </button>
        </div>
      </div>
    </motion.div>
  );
};

export default LandingPage;