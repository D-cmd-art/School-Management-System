"use client";
import React from "react";
import Image from "next/image";
import "@/app/admincard/admincard.css";
import Schoollogo from "@/assets/schoollogo.jpeg";
import Student from "@/assets/student.jpeg";
export default function Admincard() {
  const school = {
    schoolname: "Siddhartha Sisu Sadan",
    address: "Gauradaha-02, Jhapa",
    
  };
  const exam={
    examname:"SECOND TERMINAL EXAMINATION-2081"
  }

  const studentdetails = [
    {
      studentid: 1,
      studentname: "Shreya Khatri",
      class: "1",
      rollno: "7",
      date: "2025-01-05",
    },
    {
      studentid: 2,
      studentname: "hari dangal",
      class: "2",
      rollno: "5",
      date: "2025-01-10",
    },
     {
      studentid: 3,
      studentname:"Sonam subba",
      class: "2",
      rollno: "5",
      date: "2025-01-10",
    },
     {
      studentid: 4,
      studentname: "Upadesh tamang",
      class: "2",
      rollno: "5",
      date: "2025-01-10",
    },
     {
      studentid: 5,
      studentname: "subham Sharma",
      class: "2",
      rollno: "5",
      date: "2025-01-10",
    },
     {
      studentid: 6,
      studentname: "Aarav Sharma",
      class: "2",
      rollno: "5",
      date: "2025-01-10",
    },
     {
      studentid: 7,
      studentname: "atit Siwakoti",
      class: "2",
      rollno: "5",
      date: "2025-01-10",
    },
    {
      studentid: 8,
      studentname: "atit Siwakoti",
      class: "2",
      rollno: "5",
      date: "2025-01-10",
    },
    {
      studentid: 9,
      studentname: "atit Siwakoti",
      class: "2",
      rollno: "5",
      date: "2025-01-10",
    },
  ];


const handleprint=()=>{  
  window.print();
};
  return (
  <div className="printarea">
    <button className="print" onClick={handleprint}>Print </button>
      <div className="stdet">
        {studentdetails.map((list) => (
          <div className="student-card" key={list.studentid}>
            
            {/* Card Header */}
            <div className="card-header">
              <Image src={Schoollogo} alt="School Logo" width={50} height={40} />
              <div>
                <p className="schoolname">{school.schoolname}</p>
                <p className="address">{school.address}</p>
              </div>
            </div>
            <div className="examt">
                <p className="exam">{exam.examname}</p>
                <p className="ad">ADMIN CARD</p>
            </div>

            <hr />
          <div className="detail">
            {/* Card Body */}
            <div className="card-body">
              <p><strong>Name:</strong> {list.studentname}</p>
              <p><strong>Class:</strong> {list.class}</p>
              <p><strong>Roll No:</strong> {list.rollno}</p>
              <p><strong>Date:</strong> {list.date}</p>
               </div>
          
              <div className="detimg">
                 <Image src={Student} alt="School Logo" width={112} height={100} />
                 </div>
                
            </div>
            <div className="footer">
                <p>Class Teacher</p>
                <p>Principal</p>
            </div>
          </div>
        ))}
        </div>
      </div>

  );
}
