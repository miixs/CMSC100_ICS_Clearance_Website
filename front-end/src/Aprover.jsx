import React from "react";

export default function Approver(){
    const approvers = [
        { name:"Mickey Mouse", id:"123" },
        { name:"Daisy Duck", id:"123" },
        { name:"Donald Duck", id:"123" },
        { name:"Pluto the Dog", id:"123" }
      ]

    return (
        <div class="approver-section">
            {
                approvers?.map((approver) => {
                    return  <div class="approver-info">
                                    <div class="stName">{approver.name}</div>
                                    <div class="stNumber">{approver.stNumber}</div>
                                    <button class="stStatus">Edit</button>
                            </div>
                })
            }
        </div>
    );
}