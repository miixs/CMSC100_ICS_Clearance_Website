import React from "react";

export default function StudentApplication (){
    const students = [
        { name:"Mickey Mouse", stNumber:"123", status:"pending", adviser:"adviser"},
        { name:"Daisy Duck", stNumber:"123", status:"pending", adviser:"adviser"},
        { name:"Donald Duck", stNumber:"123", status:"pending", adviser:"adviser"},
        { name:"Pluto the Dog", stNumber:"123", status:"pending", adviser:"adviser"}
      ]

    return (
        <div class="application-section">
            {
                students?.map((student) => {
                    return  <div class="application">
                                    <div class="stName">{student.name}</div>
                                    <div class="stNumber">{student.stNumber}</div>
                                    <button class="stStatus">{student.status}</button>
                                    <div class="stAdviser">{student.adviser}</div>
                            </div>
                })
            }
        </div>
    );
}