import React from "react";
import styles from  "../CSS/Authentication/SignPages.module.scss";
import { FaFacebook, FaFacebookF, FaGoogle, FaLinkedin, FaLinkedinIn } from "react-icons/fa"; // Import Google icon
import { Link } from "react-router-dom";
export default function SignIn() {
  return (
    <>
      <div className={styles.sign_in_container}>
        <div className="bg-white p-8 rounded-xl shadow-lg max-w-lg">
          <h2 className={`text-2xl font-bold text-black text-center ${styles.primary_text_sign}`}>
            Welcome Back
          </h2>
          <p className={`text-gray-500 text-center mt-1 font-medium ${styles.secondary_text_sign}`}>
            Sign In To Your Account
          </p>
          {/* Input Fields */}
          <form className="space-y-4">
            {/* Email */}
             <div>
                        <label  htmlFor="email" className={styles.label}>Email</label>
                        <input
                          type="email"
                           name="email"
                        id="email"
                          placeholder="m@example.com"
                          className={styles.inputField_pass}
                          required
                    
                        />
                      </div>

            {/* Password */}
            <div className="relative">
                       <label htmlFor="password" className={styles.label}>Password</label>
                       <input
                         type= "password" 
                         name="password"
                       id="password"
                         placeholder="Enter your password"
                         className="inputField_pass" 
                         required
                    
                       />
            </div>

            {/* Submit Button */}
            <button className={styles.sign_btn}>Login</button>
          </form>

          {/* Divider */}
            <div className="relative flex items-center  justify-center">
                 <div className={styles.orLight} >
                                     ━━━━━━━ or ━━━━━━━
                                 </div>
                 
                 </div>
          {/* Google Login Button */}
          <div className="mt-6 flex items-center justify-evenly">
            <button className="flex items-center justify-center  p-4 border rounded-full text-gray-700 hover:bg-gray-100 transition">
              <FaGoogle className="" />
            </button>
            <button className="flex items-center justify-center  p-4 border rounded-full text-gray-700 hover:bg-gray-100 transition">
              <FaFacebookF className="" />
            </button>
            <button className="flex items-center justify-center  p-4 border rounded-full text-gray-700 hover:bg-gray-100 transition">
              <FaLinkedinIn className="" />
            </button>
          </div>
          <p className={`text-gray-600  text-center mt-4 font-medium ${styles.helper_txt_sign}`}>
            <Link to="/privacy-policy" className="underline ">
              Terms of Use
            </Link>{" "}
            |{" "}
            <Link to="/terms-of-service" className="underline ">
              Privacy Policy
            </Link>
            .
          </p>
        </div>
      </div>
    </>
  );
}
