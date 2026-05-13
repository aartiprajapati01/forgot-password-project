import React, { useState } from "react";

import {
  Mail,
  RefreshCcw,
  ShieldCheck,
} from "lucide-react";

import { generatePassword } from "../utils/passwordGenerator";

const ForgotPassword = () => {

  const [input, setInput] = useState("");

  const [generatedPassword, setGeneratedPassword] =
    useState("");

  const [message, setMessage] = useState("");

  const [error, setError] = useState("");

  const handleReset = () => {

    setMessage("");
    setError("");

    // Check empty input
    if (!input.trim()) {

      setError(
        "Please enter email or phone number"
      );

      return;
    }

    // Get today's date
    const today = new Date().toDateString();

    // Check localStorage
    const lastRequest =
      localStorage.getItem(
        "forgotPasswordDate"
      );

    // Allow only once per day
    if (lastRequest === today) {

      setError(
        "You can use this option only one time per day."
      );

      return;
    }

    // Generate random password
    const newPassword =
      generatePassword();

    // Save password
    setGeneratedPassword(
      newPassword
    );

    // Save today's date
    localStorage.setItem(
      "forgotPasswordDate",
      today
    );

    setMessage(
      "Password reset successful."
    );
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-100 via-white to-blue-100 flex justify-center items-center px-4">

      <div className="bg-white w-full max-w-md rounded-3xl shadow-2xl p-8">

        {/* Header */}
        <div className="text-center mb-8">

          <div className="w-20 h-20 rounded-full bg-indigo-100 mx-auto flex items-center justify-center mb-4">

            <ShieldCheck
              className="text-indigo-600"
              size={40}
            />

          </div>

          <h1 className="text-3xl font-bold text-gray-800">

            Forgot Password

          </h1>

          <p className="text-gray-500 mt-2">

            Reset using Email or Phone Number

          </p>

        </div>

        {/* Input */}
        <div className="relative mb-5">

          <input
            type="text"
            placeholder="Enter Email or Phone Number"
            value={input}
            onChange={(e) =>
              setInput(e.target.value)
            }
            className="w-full border rounded-xl py-3 px-12 focus:outline-none focus:ring-2 focus:ring-indigo-500"
          />

          <Mail
            className="absolute left-4 top-3.5 text-gray-400"
            size={20}
          />

        </div>

        {/* Button */}
        <button
          onClick={handleReset}
          className="w-full bg-indigo-600 hover:bg-indigo-700 transition text-white py-3 rounded-xl flex justify-center items-center gap-2 font-semibold shadow-lg"
        >

          <RefreshCcw size={18} />

          Generate Password

        </button>

        {/* Success Message */}
        {message && (

          <div className="mt-5 bg-green-100 text-green-700 p-3 rounded-xl text-sm">

            {message}

          </div>
        )}

        {/* Error Message */}
        {error && (

          <div className="mt-5 bg-red-100 text-red-700 p-3 rounded-xl text-sm">

            {error}

          </div>
        )}

        {/* Generated Password */}
        {generatedPassword && (

          <div className="mt-6 bg-gray-100 rounded-2xl p-5 border border-dashed border-indigo-400">

            <p className="text-sm text-gray-500 mb-2">

              Your New Password

            </p>

            <div className="bg-white border rounded-xl py-3 text-center text-xl font-bold tracking-widest text-indigo-700">

              {generatedPassword}

            </div>

          </div>
        )}

      </div>
    </div>
  );
};

export default ForgotPassword;