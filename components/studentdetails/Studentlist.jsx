import React from "react";
import "@/components/studentdetails/studentlist.css"
export default function Studentlist(){
const data=[
    {id:1, studentname:"gita dahal", class:"4", rollno:"7",address:"Damak-05,Jhapa", parentphoneno:"+977 9801123123", },
    {id:2, studentname:"gita dahal", class:"4", rollno:"7",address:"Damak-05,Jhapa", parentphoneno:"+977 9801123123", },
    {id:3, studentname:"gita dahal", class:"4", rollno:"7",address:"Damak-05,Jhapa", parentphoneno:"+977 9801123123", },

]

    return(
        <div className="maintable">
              <p > Student details List</p>
            <table className="table">
              
                <thead >
                    <tr>
                        <th>id</th>
                        <th>Student Name</th>
                         <th>Class</th>
                          <th>Roll Number</th>
                           <th>Address</th>
                            <th>Parent Phone Number</th>
                    </tr>
                </thead>
                <tbody className="tbody">
                    {data.map((user)=>(
                        <tr key={user.id}>
                            <td>{user.id}</td>
                            <td>{user.studentname}</td>
                            <td>{user.class}</td>
                            <td>{user.rollno}</td>
                            <td>{user.address}</td>
                            <td>{user.parentphoneno}</td>
                         
                        </tr>
                    ))}
                </tbody>
                
            </table>
        </div>
    );
}