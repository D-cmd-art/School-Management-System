"use client";
import React, { useState } from "react";
import Studentlist from "@/components/studentdetails/Studentlist.jsx";
import AddStudent from "@/components/studentdetails/Addstudent.jsx";

export default function StudentDetails() {
  const [show, setShow] = useState(false);

  return (
    <div className="min-h-screen p-6 bg-gray-100">
      {/* Add button */}
      <div className="mb-4">
        <button
          onClick={() => setShow(true)}
          className="px-4 py-2 bg-green-600 text-white rounded hover:bg-green-700"
        >
          Add Student
        </button>
      </div>

      {/* Student Table */}
      <div className="bg-white p-4 rounded shadow">
        <Studentlist />
      </div>

      {/* MODAL */}
      {show && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60">
          {/* Modal box */}
          <div
            className="relative w-full max-w-md bg-white rounded-lg p-6 shadow-lg"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Close button */}
            <button
              onClick={() => setShow(false)}
              className="absolute top-2 right-2 text-gray-500 hover:text-red-500 text-xl"
            >
              ✕
            </button>

            <AddStudent />
          </div>
        </div>
      )}
    </div>
  );
}
