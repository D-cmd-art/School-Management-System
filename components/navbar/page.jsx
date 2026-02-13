
import React from "react";
import "@/components/navbar/navbar.css"
import Link from "next/link";
export default function  Navbar(){


    return(
        <div className="navbar">
           <ul className="ntext">
              <li 
>
                <Link href="/"
              
                >
                Dashboard</Link>
                </li>

           <li> <Link href="/studentdetails">
                Student Details</Link></li>
                <li>
            <Link href="/studentbilling">
                Student Billing</Link></li>
                <li>
          <Link href="/admincard">
                Admin card </Link></li>
                <li>
            <Link href="/reportcard">
                Routine</Link></li>
            </ul>
        </div>
    )
}