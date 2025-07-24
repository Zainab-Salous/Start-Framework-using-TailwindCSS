import './Contact.css'
import React, { useState } from 'react';

export default function Contact() {
const [nameValue, setNameValue] = useState("");
const [ageValue, setAgeValue] = useState("");
const [emailValue, setEmailValue] = useState("");
const [passwordValue, setPasswordValue] = useState("");


    return (
        <div className="contact-container mt-5 p-5">
             <div className='container text-center pt-5'>
                <h2 className='text-uppercase m-4 fs-1 fw-bolder'>portfolio component</h2>

                <div className='d-flex justify-content-center align-items-center  border-0 border-bottom-1'>
                    <div className='first-line line me- border-0 border-bottom-1'></div>
                    <i className="fa-solid fa-star fs-4 mx-2"></i>
                    <div className='second-line line ms- border-0 border-bottom-1'></div>
                </div>

                <form className='contact-form mb-5 col-md-6 col-12 m-auto d-flex text-start row '>
                    <label  htmlFor="username" className={`form-label disappear ${nameValue ? "appear" : "disappear"}`}>UserName:</label>
<input
  value={nameValue}
  type="text"
  onChange={(e) => setNameValue(e.target.value)}
  className="form-control mb-1 border-0 border-bottom shadow-none "
  id="username"
  placeholder="UserName"
/>
                    <label htmlFor='userage' className={`form-label disappear ${ageValue ? "appear" : "disappear"}`}>UserAge:</label>
                    <input value={ageValue} onChange={(e) => setAgeValue(e.target.value)} type="number" className='form-control mb-1 border-0 border-bottom shadow-none' id='userage' placeholder='UserAge' />
                    <label htmlFor='useremail' className={`form-label disappear ${emailValue ? "appear" : "disappear"}`}>UserEmail:</label>
                    <input value={emailValue}  onChange={(e) => setEmailValue(e.target.value)} type="email" className='form-control mb-1 border-0 border-bottom shadow-none' id='useremail' placeholder='UserEmail' />
                    <label htmlFor='userpassword' className={`form-label disappear ${passwordValue ? "appear" : "disappear"}`}>UserPassword:</label>
                    <input value={passwordValue} onChange={(e) => setPasswordValue(e.target.value)} type="password" className='form-control mb-1 border-0 border-bottom shadow-none' id='userpassword' placeholder='UserPassword' />
                    <button type='submit' className='btn  mt-4 col-5 col-md-3'>Send Message:</button>
                    
                </form>
            
             </div>
            
        </div>
    );
}