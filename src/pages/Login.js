import React, { useState } from 'react';
import { motion } from 'framer-motion';

const pageVariants = {
  initial: {
    opacity: 0,
    x: "100vw"
  },
  animate: {
    opacity: 1,
    x: 0,
    transition: {
      type: "spring",
      stiffness: 100
    }
  },
  exit: {
    opacity: 0,
    x: "-100vw",
    transition: {
      duration: 0.5
    }
  }
};

const Login = ({ onLogin }) => {
  const [formData, setFormData] = useState({
    email: '',
    password: '',
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prevData) => ({
      ...prevData,
      [name]: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onLogin(formData.email);
  };

  const isFormValid = formData.email !== '' && formData.password !== '';

  return (
    <motion.div
      variants={pageVariants}
      initial="initial"
      animate="animate"
      exit="exit"
      className="flex items-center justify-center min-h-screen bg-gray-100 p-4"
    >
      <div className="relative w-full max-w-md h-[calc(100vh-2rem)] bg-white rounded-3xl shadow-lg flex flex-col overflow-y-auto">
        <div className="p-8">
          <h1 className="text-4xl font-semibold mb-4 text-left">Signin to your<br/> PopX account</h1>
          <p className="text-gray-500 mb-8 text-left text-2xl">
            Lorem ipsum dolor sit amet,<br/>
            consectetur adipiscing elit,
          </p>
           <form className="flex flex-col space-y-1" onSubmit={handleSubmit}>
          <div className="flex flex-col relative mb-6">
            <label
              className="absolute bg-white font-semibold text-md text-violet-600 p-1 -top-4 left-3 "
              htmlFor="email"
            >
              Email Address
            </label>
            <input
              type="text"
              id="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              className="px-4 py-3 outline-none  border border-gray-300 rounded-lg transition-all duration-300"
              placeholder="Enter email address"
              required
            />
          </div>

          <div className="flex flex-col relative mb-4">
            <label
              className="absolute bg-white font-semibold text-md text-violet-600 p-1 -top-4 left-3 "
              htmlFor="password"
            >
              Password
            </label>
            <input
              type="password"
              id="password"
              name="password"
              value={formData.password}
              onChange={handleChange}
              className="px-4 py-3 outline-none  border border-gray-300 rounded-lg transition-all duration-300"
              placeholder="Enter password"
              required
            />
          </div>

          <div className="mt-8">
              <button
                type="submit"
                className={`w-full py-3 rounded-lg text-center font-semibold text-lg transition-colors duration-200 
                  ${isFormValid ? 'bg-purple-700 text-white cursor-pointer hover:bg-purple-900' : 'bg-gray-300 text-white cursor-not-allowed'}`}
                disabled={!isFormValid}
              >
                Login
              </button>
            </div>
        </form>
        </div>
      </div>
    </motion.div>
  );
};

export default Login;