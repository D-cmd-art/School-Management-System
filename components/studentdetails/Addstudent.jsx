

"use client";
import React from "react";

import "@/components/studentdetails/addstudent.css";
export default function AddStudent() {
  return (
    <div className="add-form-wrapper">
      <form className="add-form">
        <h2>Add Student</h2>

        <input type="text" placeholder="Student ID" />
        <input type="text" placeholder="Student Name" />
        <input type="text" placeholder="Class" />
        <input type="text" placeholder="Roll No" />
        <input type="text" placeholder="Address" />
        <input type="text" placeholder="Parent Phone Number" />

        <button type="submit">Add Student</button>
      </form>
    </div>
  );
}
