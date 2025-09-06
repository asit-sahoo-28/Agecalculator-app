import React, { useState } from 'react'
import "./Age.css"

const Age = () => {
    const [birthdate,setBirthdate]=useState("");
    const [result,setResult]=useState("");
    const [error,setError]=useState("");

    const calculateAge=()=>{
        setError("");
        setResult("");

    if(!birthdate){
        setError("Please select the date");
        return;
    }
    const today=new Date();

    const[y,m,d]=birthdate.split("-").map(Number);
    const dob=new Date(y,m-1,d);

    if(dob>today){
        setError("Birthday can not be in future");
        return;
    }

    let years=today.getFullYear()-dob.getFullYear();
    let months=today.getMonth()-dob.getMonth();
    let days=today.getDay()-dob.getDay();

    if(days<0){
        months--;
        const prevMonth=new Date(today.getFullYear(),today.getMonth(),0);
        days +=prevMonth.getDate();
    }
    if(months<0){
        years--;
        months += 12;
    }
    setResult(`${years} years,${months} months ${days} days`);
};

const handelKeyDown=(e)=>{
    if(e.key === "Enter"){
        calculateAge();
    }
};


  return (
   <div className='container'>
    <h1>Age Calculate</h1>
    <label htmlFor="birthday" date-testid="label-birthday">
        Enter/Select a birthdate:
    </label>
    <input type="date"
          id='birthday'
          date-testid="input-birthdate"
          value={birthdate}
          onChange={(e)=>setBirthdate(e.target.value)} 
          onKeyDown={handelKeyDown}
    />
    <button onClick={calculateAge}
    date-testid="btn-calculate"
    >
        Calculate Age
    </button>
    {error && <p className='error' date-testid="error-msg">{error}</p>}
    {result && <p className='error' date-testid="result-msg">{result}</p>}
   </div>


  )
}

export default Age