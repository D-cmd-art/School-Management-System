"use client";
import React, { useState } from "react";

export default function SchoolRegister() {
  const [logo, setLogo] = useState(null);

  const handleLogoChange = (e) => {
    setLogo(e.target.files[0]);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Here you can send form data to API
    const formData = new FormData(e.target);
    console.log("Form submitted:", {
      schoolLogo: logo,
      schoolName: formData.get("schoolName"),
      address: formData.get("address"),
      phoneNumber: formData.get("phoneNumber"),
      email: formData.get("email"),
      password: formData.get("password"),
    });
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 p-4">
      <form
        onSubmit={handleSubmit}
        className="bg-white p-8 rounded-lg shadow-md w-full max-w-md space-y-4"
      >
        <h2 className="text-2xl font-semibold text-center mb-4">
          School Registration
        </h2>

        {/* School Logo */}
        <div>
          <label className="block mb-1 font-medium">School Logo</label>
          <input
            type="file"
            name="schoolLogo"
            accept="image/*"
            onChange={handleLogoChange}
            className="w-full border px-3 py-2 rounded focus:outline-none focus:ring-2 focus:ring-green-500"
          />
          {logo && <p className="mt-1 text-sm text-gray-500">{logo.name}</p>}
        </div>

        {/* School Name */}
        <input
          type="text"
          name="schoolName"
          placeholder="School Name"
          required
          className="w-full border px-3 py-2 rounded focus:outline-none focus:ring-2 focus:ring-green-500"
        />

        {/* Address */}
        <input
          type="text"
          name="address"
          placeholder="Address"
          required
          className="w-full border px-3 py-2 rounded focus:outline-none focus:ring-2 focus:ring-green-500"
        />

        {/* Phone Number */}
        <input
          type="tel"
          name="phoneNumber"
          placeholder="Phone Number"
          required
          className="w-full border px-3 py-2 rounded focus:outline-none focus:ring-2 focus:ring-green-500"
        />

        {/* Email */}
        <input
          type="email"
          name="email"
          placeholder="Email"
          required
          className="w-full border px-3 py-2 rounded focus:outline-none focus:ring-2 focus:ring-green-500"
        />

        {/* Password */}
        <input
          type="password"
          name="password"
          placeholder="Password"
          required
          className="w-full border px-3 py-2 rounded focus:outline-none focus:ring-2 focus:ring-green-500"
        />

        {/* Submit Button */}
        <button
          type="submit"
          className="w-full bg-green-600 text-white py-2 rounded hover:bg-green-700 transition-colors"
        >
          Register
        </button>
      </form>
    </div>
  );
}
