import React, { useState } from 'react';
import { motion } from 'framer-motion';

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

const SignupPage = ({ onSignup }) => {
  const [formData, setFormData] = useState({
    fullName: '',
    phoneNumber: '',
    email: '',
    password: '',
    companyName: '',
    isAgency: null,
  });

  const handleChange = (e) => {
    const { name, value, type } = e.target;
    const inputValue = type === 'radio' ? value : value;
    setFormData((prevData) => ({
      ...prevData,
      [name]: inputValue,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSignup(formData.fullName, formData.email);
  };

  return (
    <motion.div
      variants={pageVariants}
      initial="initial"
      animate="animate"
      exit="exit"
      className="min-h-screen flex flex-col justify-between items-center bg-gray-50 px-2 py-8"
    >
      <div className="w-96 sm:max-w-md">
        <h2 className="text-4xl text-left font-semibold mb-4">
          Create your <br />
          <h1 className='text-4xl font-semibold'>PopX account</h1>
        </h2>

        <form className="flex flex-col py-7 pb-10" onSubmit={handleSubmit}>
          <div className="flex flex-col relative mb-8">
            <label
              className="absolute bg-white font-semibold text-md text-violet-600 p-1 -top-4 left-3"
              htmlFor="fullName"
            >
              Full Name<span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              required
              id="fullName"
              name="fullName"
              value={formData.fullName}
              onChange={handleChange}
              className="px-3 py-2 outline-none border border-gray-300 rounded-lg transition-all duration-300"
              placeholder="Enter full name"
            />
          </div>

          <div className="flex flex-col relative mb-8">
            <label
              className="absolute bg-white font-semibold text-md text-violet-600 p-1 -top-4 left-3"
              htmlFor="phoneNumber"
            >
              Phone number<span className="text-red-500">*</span>
            </label>
            <input
              required
              type="tel"
              maxLength={10}
              id="phoneNumber"
              name="phoneNumber"
              value={formData.phoneNumber}
              onChange={handleChange}
              className="px-3 py-2 outline-none border border-gray-300 rounded-lg transition-all duration-300"
              placeholder="Enter phone number"
            />
          </div>

          <div className="flex flex-col relative mb-8">
            <label
              className="absolute bg-white font-semibold text-md text-violet-600 p-1 -top-4 left-3"
              htmlFor="email"
            >
              Email address<span className="text-red-500">*</span>
            </label>
            <input
              required
              type="email"
              id="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              className="px-3 py-2 outline-none border border-gray-300 rounded-lg transition-all duration-300"
              placeholder="Enter email address"
            />
          </div>
          
          <div className="flex flex-col relative mb-8">
            <label
              className="absolute bg-white font-semibold text-md text-violet-600 p-1 -top-4 left-3"
              htmlFor="password"
            >
              Password<span className="text-red-500">*</span>
            </label>
            <input
              required
              type="password"
              id="password"
              name="password"
              value={formData.password}
              onChange={handleChange}
              className="px-3 py-2 outline-none border border-gray-300 rounded-lg transition-all duration-300"
              placeholder="Enter password"
            />
          </div>

          <div className="flex flex-col relative mb-8">
            <label
              className="absolute bg-white font-semibold text-sm text-violet-600 p-1 -top-4 left-3"
              htmlFor="companyName"
            >
              Company Name
            </label>
            <input
              required
              type="text"
              id="companyName"
              name="companyName"
              value={formData.companyName}
              onChange={handleChange}
              className="px-3 py-2 outline-none border border-gray-300 rounded-lg transition-all duration-300"
              placeholder="Enter company name"
            />
          </div>

          <div className="mb-4">
            <label className="block text-left text-md font-medium text-black mb-2">
              Are you an Agency?<span className="text-red-500">*</span>
            </label>
            <div className="flex space-x-6">
              <label className="accent-violet-600 inline-flex items-center space-x-3">
                <input
                  type="radio"
                  name="isAgency"
                  value="yes"
                  checked={formData.isAgency === 'yes'}
                  onChange={handleChange}
                  className="h-6 w-6 text-purple-600 focus:ring-purple-500"
                />
                <span className="text-lg">Yes</span>
              </label>
              <label className="accent-violet-600 inline-flex items-center space-x-3">
                <input
                  type="radio"
                  name="isAgency"
                  value="no"
                  checked={formData.isAgency === 'no'}
                  onChange={handleChange}
                  className="h-6 w-6 text-purple-600 focus:ring-purple-500"
                />
                <span className="text-lg">No</span>
              </label>
            </div>
          </div>
          <div className="mt-48">
            <button
              type="submit"
              className="w-full bg-purple-600 hover:bg-purple-700 text-white font-semibold py-3 rounded"
            >
              Create Account
            </button>
          </div>
        </form>
      </div>
    </motion.div>
  );
};

export default SignupPage;