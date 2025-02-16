import React, { useState } from 'react';
import axios from 'axios';
import style from "../../CSS/PasswordHandle/ForgetPassword.module.scss";

export default function ForgetPassword() {
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const response = await axios.post('http://localhost:5017/api/Account/ForgetPassword', {
        email: email,
      });
      setMessage(response.data.message);
      setError('');
    } catch (err) {
      setError('Error!!!');
      setMessage('');
    }
  };

  return (
    <>
     <div className={`${style.forget_password_container}`}>
      <div className= {`${style.forget_password_box}`}>
        <div className={`${style.key_icon_container} mt-2 mb-4`}>
           <i class="fa-solid fa-key text-2xl text-[#2f5966]"></i>
        </div>
        <h2 className='font-bold mb-2 text-2xl'>Forgot password?</h2>
        <p className='text-sm mb-5 text-gray-500 text-center '>No worries, enter the email associated with your account.</p>
        <form onSubmit={handleSubmit}>
          <div className= {`${style.form_group}`}>
            <label htmlFor="email" className={`${style.label}`}>Email</label>
            <input
              type="email"
              id="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              className={`${style.inputField_pass}`}
              placeholder='Enter your Email'
            />
          </div>
          <button type="submit" className= {`${style.send_button}`}>Send</button>
        </form>
        {message && <p className= 'mt-2'>{message}</p>}
        {error && <p className= 'text-red-600 mt-1'>{error}</p>}
        <a href="/SignIn" className=" text-center text-sm"><i className="fa-solid fa-arrow-left"></i> <span className='text-gray-500 '>Back to log in</span></a>
      </div>
    </div>
    </>
  );
};







