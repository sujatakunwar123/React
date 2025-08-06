import React, { useState } from 'react';


const Form = () => {
  const [date, setDate] = useState('');

  return (
    <div className="form" style={{ padding: '20px', fontFamily: 'Arial' }}>
      <h1>Registration</h1>

      <input type="text" placeholder="First Name" />
      <input type="text" placeholder="Last Name" />
      <input type="email" placeholder="Email" />
      <input type="tel" placeholder="Phone" />

      <div>
        <label>
          <input type="radio" name="gender" value="Male" /> Male
        </label>
        <label>
          <input type="radio" name="gender" value="Female" /> Female
        </label>
      </div>

      <input type="text" placeholder="Address" />

      
      <label htmlFor='date'>Date (BS)</label>
      <input type="date" placeholder='dd/mm/yy' />
      <br/>
      <input password="text" placeholder="password" />
      <input type="text" placeholder="Country"/>
     
     
    
     <button type="submit">Submit</button>
    </div>
  );
};

export default Form;
