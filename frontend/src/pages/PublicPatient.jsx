import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import API from "../services/api";

function PublicPatient(){

 const {qrToken}=useParams();

 const [patient,setPatient]=useState(null);


 useEffect(()=>{

   const loadPatient=async()=>{

    try{

      const res = await API.get(
        `/qr/public/${qrToken}`
      );

      setPatient(res.data.data);

    }catch(error){
      console.log(error);
    }

   };

   loadPatient();

 },[qrToken]);


 if(!patient)
 return <h2>Loading...</h2>


 return(
  <div>

   <h1>🚑 Emergency Medical Profile</h1>

   <h2>{patient.gender}</h2>

   <h3>
   Blood Group: {patient.bloodGroup}
   </h3>


   <h3>Allergies</h3>

   {
    patient.allergies.map((a,index)=>(
      <p key={index}>{a}</p>
    ))
   }


   <h3>Emergency Contacts</h3>

   {
    patient.emergencyContacts.map((c,index)=>(
      <div key={index}>
        <p>{c.name}</p>
        <p>{c.relationship}</p>
        <p>{c.phone}</p>
      </div>
    ))
   }


  </div>
 )

}

export default PublicPatient;