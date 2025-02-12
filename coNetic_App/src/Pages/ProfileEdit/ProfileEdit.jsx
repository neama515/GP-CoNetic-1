import React, { useEffect, useState } from 'react'
import {useFormik} from 'formik'
import * as Yup from 'yup';
import axios from 'axios';
import '../../CSS/Authentication/SignPages.scss';



export default function ProfileEdit() {

      async function saveChangesHandle (formValues) {
        const res = await axios.post( "https://jsonplaceholder.typicode.com/posts",formValues, { headers: {"Content-Type": "application/json", },})
        .then((res) => {
            console.log("Fake API Response:", res.data);
            alert("Profile updated successfully!");
            localStorage.setItem("editProfile", JSON.stringify(formValues));
        })
        .catch((err) => {
            console.error("Error updating profile:", err);
            alert("An error occurred while updating the profile.");
        })  
        } 
        
     
    const validationSchema = Yup.object({
        firstName: Yup.string()
            .min(2, "First name must be at least 2 characters")
            .max(20, "First name must be less than 20 characters")
            .required("First name is required"),
        lastName: Yup.string()
            .min(2, "Last name must be at least 2 characters")
            .max(20, "Last name must be less than 20 characters")
            .required("Last name is required"),
        jobTitle: Yup.string()
            .required("Job title is required"),
        gender: Yup.string()
            .required("Gender is required"),
        email: Yup.string()
            .email("Invalid email format")
            .required("Email is required"),
        phone: Yup.string()
            .matches(/^01[1250][0-9]{8}$/, "Phone number must be only digits")
            .min(10, "Phone number must be at least 10 digits")
            .required("Phone number is required"),
        changePassword: Yup.string()
            .min(6, "Password must be at least 6 characters"),
        confirmPassword: Yup.string()
            .oneOf([Yup.ref('changePassword'), null], "Passwords must match"),
        aboutMe: Yup.string()
            .max(500, "About me must be less than 500 characters"),
        country: Yup.string().required("Country is required"),
        city: Yup.string().required("City is required"),
        address: Yup.string().required("Address is required"),
        experienceName: Yup.string().required("Experience name is required"),
        experienceTitle: Yup.string().required("Experience title is required"),
        experienceStartDate: Yup.date().required("Start date is required"),
        experienceEndDate: Yup.date()
            .min(Yup.ref('experienceStartDate'), "End date must be after start date")
            .required("End date is required"),
        languages: Yup.string().required("Language is required"),
        linkedinProfile: Yup.string()
            .url("Invalid LinkedIn URL")
            .required("LinkedIn profile is required"),
        github: Yup.string()
            .url("Invalid GitHub URL")
            .required("GitHub profile is required"),
        portfolio: Yup.string()
            .url("Invalid Portfolio URL")
            .required("Portfolio is required"),
        resume: Yup.mixed()
            .required("Resume is required")
    });

    let formik = useFormik({
        initialValues:{
            firstName: "",
            lastName: "",
            jobTitle: "",
            gender: "",
            email: "",
            phone: "",
            changePassword: "",
            confirmPassword: "",
            aboutMe: "",
            country: "",
            city: "",
            address: "",
            experienceName: "",
            experienceTitle: "",
            experienceStartDate: "",
            experienceEndDate: "",
            languages: "",
            linkedinProfile: "",
            github: "",
            portfolio: "",
            profileImage: "",
            resume:"",
        },
        validationSchema,
        onSubmit: saveChangesHandle,
    })
    
    const handleImageUpload = (e) => {
        const file = e.target.files[0];
        if (file) {
            const imageUrl = URL.createObjectURL(file);
            formik.setFieldValue("profileImage", imageUrl);
        }
    };
    const handleCancel = () => {
        formik.resetForm();
    };

  return (
    <div className='md:container mx-auto md:px-20 py-5'>

        <div className='flex flex-row mb-5 justify-between items-center'>
          <div>
             <h2 className='text-center font-bold text-2xl text-[#639eb0]'>Edit Profile</h2>
          </div>
          <div className="flex flex-col items-center mt-5">
             <input type="file" onChange={handleImageUpload} id="profileImageUpload" />
             {formik.values.profileImage && <img src={formik.values.profileImage} alt="Profile" className="bg-gray-100" />}
             <label htmlFor="profileImageUpload" className="text-black underline cursor-pointer hover:text-[#639eb0] my-3"> Upload your photo</label>
          </div>
          </div>

        <div className=''>
            <div className=''>
            <form onSubmit={formik.handleSubmit}>
           <div>
           <span className='px-5 pt-2 font-bold text-center mb-3'>Personal information: </span>   

    <div className='flex gap-10 mx-auto justify-center'>
    <div className="mb-1">
      <label htmlFor="firstName" className="block text-sm font-medium text-black">First Name</label>
      <input  onChange={formik.handleChange} value={formik.values.firstName} onBlur={formik.handleBlur} type="text" id="firstName" name='firstName' className="inputField_pass" placeholder='Enter your firstName' />
      {formik.touched.firstName && formik.errors.firstName && (
                <div className="flex items-center p-4 mb-4 text-sm text-red-800 rounded-lg bg-red-50 my-2" role="alert">
                 <svg className="shrink-0 inline w-4 h-4 me-3" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M10 .5a9.5 9.5 0 1 0 9.5 9.5A9.51 9.51 0 0 0 10 .5ZM9.5 4a1.5 1.5 0 1 1 0 3 1.5 1.5 0 0 1 0-3ZM12 15H8a1 1 0 0 1 0-2h1v-3H8a1 1 0 0 1 0-2h2a1 1 0 0 1 1 1v4h1a1 1 0 0 1 0 2Z"/>
                </svg>
                <span className="sr-only">Info</span>
                <div>
                <span className="font-medium">{formik.errors.firstName}</span> 
                </div>
               </div>
          )}
    </div>
    <div className="mb-1">
      <label htmlFor="lastName" className="block text-sm font-medium text-black">Last Name</label>
      <input onChange={formik.handleChange} value={formik.values.lastName} onBlur={formik.handleBlur} type="text" id="lastName" name='lastName' className="inputField_pass"  placeholder="Enter your lastName" />
      {formik.touched.lastName && formik.errors.lastName && (
                <div className="flex items-center p-4 mb-4 text-sm text-red-800 rounded-lg bg-red-50 my-2" role="alert">
                 <svg className="shrink-0 inline w-4 h-4 me-3" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M10 .5a9.5 9.5 0 1 0 9.5 9.5A9.51 9.51 0 0 0 10 .5ZM9.5 4a1.5 1.5 0 1 1 0 3 1.5 1.5 0 0 1 0-3ZM12 15H8a1 1 0 0 1 0-2h1v-3H8a1 1 0 0 1 0-2h2a1 1 0 0 1 1 1v4h1a1 1 0 0 1 0 2Z"/>
                </svg>
                <span className="sr-only">Info</span>
                <div>
                <span className="font-medium">{formik.errors.lastName}</span> 
                </div>
               </div>
          )}
    </div>
  </div>
  <div className='flex gap-10 mx-auto justify-center'>
    <div className="mb-1">
      <label htmlFor="jobTitle" className="block text-sm font-medium text-black">Job Title</label>
      <input onChange={formik.handleChange} value={formik.values.jobTitle} onBlur={formik.handleBlur} type="text" id="jobTitle" name='jobTitle' className="inputField_pass"  placeholder="Enter your jobTitle" />
      {formik.touched.jobTitle && formik.errors.jobTitle && (
                <div className="flex items-center p-4 mb-4 text-sm text-red-800 rounded-lg bg-red-50 my-2" role="alert">
                 <svg className="shrink-0 inline w-4 h-4 me-3" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M10 .5a9.5 9.5 0 1 0 9.5 9.5A9.51 9.51 0 0 0 10 .5ZM9.5 4a1.5 1.5 0 1 1 0 3 1.5 1.5 0 0 1 0-3ZM12 15H8a1 1 0 0 1 0-2h1v-3H8a1 1 0 0 1 0-2h2a1 1 0 0 1 1 1v4h1a1 1 0 0 1 0 2Z"/>
                </svg>
                <span className="sr-only">Info</span>
                <div>
                <span className="font-medium">{formik.errors.jobTitle}</span> 
                </div>
               </div>
          )}
    </div>
    <div className="flex flex-col">
      <label htmlFor="gender" className="block text-sm font-medium text-black focus:outline-[#639eb0]">Gender</label>
      <select onChange={formik.handleChange} value={formik.values.gender} onBlur={formik.handleBlur} id='gender' name='gender' className="selectField_sign1" >
       <option value="" >Select Gender</option>
       <option value="male" >Male</option>
       <option value="female" >Female</option>
      </select>
      {formik.touched.gender && formik.errors.gender && (
                <div className="flex items-center p-4 mb-4 text-sm text-red-800 rounded-lg bg-red-50 my-2" role="alert">
                 <svg className="shrink-0 inline w-4 h-4 me-3" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M10 .5a9.5 9.5 0 1 0 9.5 9.5A9.51 9.51 0 0 0 10 .5ZM9.5 4a1.5 1.5 0 1 1 0 3 1.5 1.5 0 0 1 0-3ZM12 15H8a1 1 0 0 1 0-2h1v-3H8a1 1 0 0 1 0-2h2a1 1 0 0 1 1 1v4h1a1 1 0 0 1 0 2Z"/>
                </svg>
                <span className="sr-only">Info</span>
                <div>
                <span className="font-medium">{formik.errors.gender}</span> 
                </div>
               </div>
          )}
    </div>
</div>
<div className="flex gap-10 mx-auto justify-center mb-1">
   <div className="mb-1">
     <label htmlFor="email" className="block text-sm font-medium text-black">Email</label>
     <input onChange={formik.handleChange} value={formik.values.email} onBlur={formik.handleBlur} type="email" id="email" name='email' className="inputField_long"  placeholder="Enter your email" />
     {formik.touched.email && formik.errors.email && (
                <div className="flex items-center p-4 mb-4 text-sm text-red-800 rounded-lg bg-red-50 my-2" role="alert">
                 <svg className="shrink-0 inline w-4 h-4 me-3" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M10 .5a9.5 9.5 0 1 0 9.5 9.5A9.51 9.51 0 0 0 10 .5ZM9.5 4a1.5 1.5 0 1 1 0 3 1.5 1.5 0 0 1 0-3ZM12 15H8a1 1 0 0 1 0-2h1v-3H8a1 1 0 0 1 0-2h2a1 1 0 0 1 1 1v4h1a1 1 0 0 1 0 2Z"/>
                </svg>
                <span className="sr-only">Info</span>
                <div>
                <span className="font-medium">{formik.errors.email}</span> 
                </div>
               </div>
          )}
   </div>
</div>
<div className="flex gap-10 mx-auto justify-center mb-1">
    <div className="mb-1">
      <label htmlFor="phone" className="block text-sm font-medium text-black">Phone</label>
      <input onChange={formik.handleChange} value={formik.values.phone} onBlur={formik.handleBlur} type="tel" id="phone" name='phone' className="inputField_long"  placeholder="Enter your phone" />
      {formik.touched.phone && formik.errors.phone && (
                <div className="flex items-center p-4 mb-4 text-sm text-red-800 rounded-lg bg-red-50 my-2" role="alert">
                 <svg className="shrink-0 inline w-4 h-4 me-3" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M10 .5a9.5 9.5 0 1 0 9.5 9.5A9.51 9.51 0 0 0 10 .5ZM9.5 4a1.5 1.5 0 1 1 0 3 1.5 1.5 0 0 1 0-3ZM12 15H8a1 1 0 0 1 0-2h1v-3H8a1 1 0 0 1 0-2h2a1 1 0 0 1 1 1v4h1a1 1 0 0 1 0 2Z"/>
                </svg>
                <span className="sr-only">Info</span>
                <div>
                <span className="font-medium">{formik.errors.phone}</span> 
                </div>
               </div>
          )}
    </div>
</div>
<div className='flex gap-10 mx-auto justify-center'>
    <div className="mb-1">
      <label htmlFor="changePassword" className="block text-sm font-medium text-black">Change Password</label>
      <input onChange={formik.handleChange} value={formik.values.changePassword} onBlur={formik.handleBlur} autoComplete="off" type="password" name='changePassword' id="changePassword" className="inputField_pass"  placeholder='Enter your password' />
      {formik.touched.changePassword && formik.errors.changePassword && (
                <div className="flex items-center p-4 mb-4 text-sm text-red-800 rounded-lg bg-red-50 my-2" role="alert">
                 <svg className="shrink-0 inline w-4 h-4 me-3" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M10 .5a9.5 9.5 0 1 0 9.5 9.5A9.51 9.51 0 0 0 10 .5ZM9.5 4a1.5 1.5 0 1 1 0 3 1.5 1.5 0 0 1 0-3ZM12 15H8a1 1 0 0 1 0-2h1v-3H8a1 1 0 0 1 0-2h2a1 1 0 0 1 1 1v4h1a1 1 0 0 1 0 2Z"/>
                </svg>
                <span className="sr-only">Info</span>
                <div>
                <span className="font-medium">{formik.errors.changePassword}</span> 
                </div>
               </div>
          )}
    </div>
    <div className="mb-1">
      <label htmlFor="confirmPassword" className="block text-sm font-medium text-black">Confirm Password</label>
      <input onChange={formik.handleChange} value={formik.values.confirmPassword} onBlur={formik.handleBlur} type="password" id="confirmPassword" name='confirmPassword' className="inputField_pass"  placeholder='repeat your password' />
      {formik.touched.confirmPassword && formik.errors.confirmPassword && (
                <div className="flex items-center p-4 mb-4 text-sm text-red-800 rounded-lg bg-red-50 my-2" role="alert">
                 <svg className="shrink-0 inline w-4 h-4 me-3" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M10 .5a9.5 9.5 0 1 0 9.5 9.5A9.51 9.51 0 0 0 10 .5ZM9.5 4a1.5 1.5 0 1 1 0 3 1.5 1.5 0 0 1 0-3ZM12 15H8a1 1 0 0 1 0-2h1v-3H8a1 1 0 0 1 0-2h2a1 1 0 0 1 1 1v4h1a1 1 0 0 1 0 2Z"/>
                </svg>
                <span className="sr-only">Info</span>
                <div>
                <span className="font-medium">{formik.errors.confirmPassword}</span> 
                </div>
               </div>
          )}
    </div>
    </div>
           </div>
           <div>
           <span className='px-5 pt-2 font-bold text-center mb-3'>About Me:  </span>   
           <div className='flex gap-10 mx-auto justify-center mb-1'>
               <div className="mb-1">
                 <label htmlFor="aboutMe" className="block text-sm font-medium text-black">Tell us about yourself</label>
                 <textarea onChange={formik.handleChange} value={formik.values.aboutMe} onBlur={formik.handleBlur} id="aboutMe" name='aboutMe' rows="5" className="inputField_long" ></textarea>
                 {formik.touched.aboutMe && formik.errors.aboutMe && (
                <div className="flex items-center p-4 mb-4 text-sm text-red-800 rounded-lg bg-red-50 my-2" role="alert">
                 <svg className="shrink-0 inline w-4 h-4 me-3" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M10 .5a9.5 9.5 0 1 0 9.5 9.5A9.51 9.51 0 0 0 10 .5ZM9.5 4a1.5 1.5 0 1 1 0 3 1.5 1.5 0 0 1 0-3ZM12 15H8a1 1 0 0 1 0-2h1v-3H8a1 1 0 0 1 0-2h2a1 1 0 0 1 1 1v4h1a1 1 0 0 1 0 2Z"/>
                </svg>
                <span className="sr-only">Info</span>
                <div>
                <span className="font-medium">{formik.errors.aboutMe}</span> 
                </div>
               </div>
          )}
               </div>
             </div>
           </div>
           <div>
           <span className='px-5 pt-2 font-bold text-center mb-3'>Location: </span>   

  <div className='flex gap-10 mx-auto justify-center'>
  <div className="mb-1">
    <label htmlFor="country" className="block text-sm font-medium text-black">Country</label>
    <select onChange={formik.handleChange} value={formik.values.country} onBlur={formik.handleBlur} id="country" name='country' className="selectField_sign1" >
     <option value="">Select Country</option>
     <option value="us">United States</option>
     <option value="uk">United Kingdom</option>
     <option value="fr">France</option>
     <option value="de">Germany</option>
     <option value="eg">Egypt</option>
     <option value="sa">Saudi Arabia</option>
     <option value="ae">United Arab Emirates</option>
     <option value="jp">Japan</option>
   </select>
   {formik.touched.country && formik.errors.country && (
                <div className="flex items-center p-4 mb-4 text-sm text-red-800 rounded-lg bg-red-50 my-2" role="alert">
                 <svg className="shrink-0 inline w-4 h-4 me-3" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M10 .5a9.5 9.5 0 1 0 9.5 9.5A9.51 9.51 0 0 0 10 .5ZM9.5 4a1.5 1.5 0 1 1 0 3 1.5 1.5 0 0 1 0-3ZM12 15H8a1 1 0 0 1 0-2h1v-3H8a1 1 0 0 1 0-2h2a1 1 0 0 1 1 1v4h1a1 1 0 0 1 0 2Z"/>
                </svg>
                <span className="sr-only">Info</span>
                <div>
                <span className="font-medium">{formik.errors.country}</span> 
                </div>
               </div>
          )}
    </div>
    <div className="mb-1">
      <label htmlFor="city" className="block text-sm font-medium text-black">City</label>
      <input onChange={formik.handleChange} value={formik.values.city} onBlur={formik.handleBlur} type="text" id="city" name='city' className="inputField_pass" placeholder="Enter your city" />
      {formik.touched.city && formik.errors.city && (
                <div className="flex items-center p-4 mb-4 text-sm text-red-800 rounded-lg bg-red-50 my-2" role="alert">
                 <svg className="shrink-0 inline w-4 h-4 me-3" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M10 .5a9.5 9.5 0 1 0 9.5 9.5A9.51 9.51 0 0 0 10 .5ZM9.5 4a1.5 1.5 0 1 1 0 3 1.5 1.5 0 0 1 0-3ZM12 15H8a1 1 0 0 1 0-2h1v-3H8a1 1 0 0 1 0-2h2a1 1 0 0 1 1 1v4h1a1 1 0 0 1 0 2Z"/>
                </svg>
                <span className="sr-only">Info</span>
                <div>
                <span className="font-medium">{formik.errors.city}</span> 
                </div>
               </div>
          )}
    </div>
  </div>
  <div className='flex gap-10 mx-auto justify-center mb-1'>
  <div className="mb-1">
      <label htmlFor="address" className="block text-sm font-medium text-black">Address</label>
      <input onChange={formik.handleChange} value={formik.values.address} onBlur={formik.handleBlur} type="text" id="address" name='address' className="inputField_long"  placeholder="Enter your address" />
      {formik.touched.address && formik.errors.address && (
                <div className="flex items-center p-4 mb-4 text-sm text-red-800 rounded-lg bg-red-50 my-2" role="alert">
                 <svg className="shrink-0 inline w-4 h-4 me-3" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M10 .5a9.5 9.5 0 1 0 9.5 9.5A9.51 9.51 0 0 0 10 .5ZM9.5 4a1.5 1.5 0 1 1 0 3 1.5 1.5 0 0 1 0-3ZM12 15H8a1 1 0 0 1 0-2h1v-3H8a1 1 0 0 1 0-2h2a1 1 0 0 1 1 1v4h1a1 1 0 0 1 0 2Z"/>
                </svg>
                <span className="sr-only">Info</span>
                <div>
                <span className="font-medium">{formik.errors.address}</span> 
                </div>
               </div>
          )}
    </div>
</div>
           </div>
             
            <div>
            <span className='px-5 pt-2 font-bold text-center mb-3'>Add Experience: </span>   
             <div className='flex gap-10 mx-auto justify-center mb-1'>
             <div className="mb-1">
                  <label htmlFor="experienceName" className="block text-sm font-medium text-black">Experience Name</label>
                  <input onChange={formik.handleChange} value={formik.values.experienceName} onBlur={formik.handleBlur} type="text" id="experienceName" name='experienceName' className="inputField_pass"  placeholder="Enter your experience name" />
                  {formik.touched.experienceName && formik.errors.experienceName && (
                <div className="flex items-center p-4 mb-4 text-sm text-red-800 rounded-lg bg-red-50 my-2" role="alert">
                 <svg className="shrink-0 inline w-4 h-4 me-3" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M10 .5a9.5 9.5 0 1 0 9.5 9.5A9.51 9.51 0 0 0 10 .5ZM9.5 4a1.5 1.5 0 1 1 0 3 1.5 1.5 0 0 1 0-3ZM12 15H8a1 1 0 0 1 0-2h1v-3H8a1 1 0 0 1 0-2h2a1 1 0 0 1 1 1v4h1a1 1 0 0 1 0 2Z"/>
                </svg>
                <span className="sr-only">Info</span>
                <div>
                <span className="font-medium">{formik.errors.experienceName}</span> 
                </div>
               </div>
          )}
                 </div>
                 <div className="mb-1">
                  <label htmlFor="experienceTitle" className="block text-sm font-medium text-black">Experience Title</label>
                  <input onChange={formik.handleChange} value={formik.values.experienceTitle} onBlur={formik.handleBlur} type="text" id="experienceTitle" name='experienceTitle' className="inputField_pass"  placeholder="Enter your experience title" />
                  {formik.touched.experienceTitle && formik.errors.experienceTitle && (
                <div className="flex items-center p-4 mb-4 text-sm text-red-800 rounded-lg bg-red-50 my-2" role="alert">
                 <svg className="shrink-0 inline w-4 h-4 me-3" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M10 .5a9.5 9.5 0 1 0 9.5 9.5A9.51 9.51 0 0 0 10 .5ZM9.5 4a1.5 1.5 0 1 1 0 3 1.5 1.5 0 0 1 0-3ZM12 15H8a1 1 0 0 1 0-2h1v-3H8a1 1 0 0 1 0-2h2a1 1 0 0 1 1 1v4h1a1 1 0 0 1 0 2Z"/>
                </svg>
                <span className="sr-only">Info</span>
                <div>
                <span className="font-medium">{formik.errors.experienceTitle}</span> 
                </div>
               </div>
          )}
                 </div>
             </div>
             <div className='flex gap-10 mx-auto justify-center mb-1'>
                 <div className="mb-1">
                   <label htmlFor="experienceStartDate" className="block text-sm font-medium text-black">Experience Start Date</label>
                   <input onChange={formik.handleChange} value={formik.values.experienceStartDate} onBlur={formik.handleBlur} type="date" id="experienceStartDate" name='experienceStartDate' className="inputField_pass"  placeholder="Enter your experience startDate" />
                   {formik.touched.experienceStartDate && formik.errors.experienceStartDate && (
                <div className="flex items-center p-4 mb-4 text-sm text-red-800 rounded-lg bg-red-50 my-2" role="alert">
                 <svg className="shrink-0 inline w-4 h-4 me-3" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M10 .5a9.5 9.5 0 1 0 9.5 9.5A9.51 9.51 0 0 0 10 .5ZM9.5 4a1.5 1.5 0 1 1 0 3 1.5 1.5 0 0 1 0-3ZM12 15H8a1 1 0 0 1 0-2h1v-3H8a1 1 0 0 1 0-2h2a1 1 0 0 1 1 1v4h1a1 1 0 0 1 0 2Z"/>
                </svg>
                <span className="sr-only">Info</span>
                <div>
                <span className="font-medium">{formik.errors.experienceStartDate}</span> 
                </div>
               </div>
          )}  
                 </div>
                 <div className="mb-1">
                    <label htmlFor="experienceEndDate" className="block text-sm font-medium text-black">Experience End Date</label>
                    <input onChange={formik.handleChange} value={formik.values.experienceEndDate} onBlur={formik.handleBlur} type="date" id="experienceEndDate" name='experienceEndDate' className="inputField_pass"  placeholder="Enter your experience endDate" />
                    {formik.touched.experienceEndDate && formik.errors.experienceEndDate && (
                <div className="flex items-center p-4 mb-4 text-sm text-red-800 rounded-lg bg-red-50 my-2" role="alert">
                 <svg className="shrink-0 inline w-4 h-4 me-3" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M10 .5a9.5 9.5 0 1 0 9.5 9.5A9.51 9.51 0 0 0 10 .5ZM9.5 4a1.5 1.5 0 1 1 0 3 1.5 1.5 0 0 1 0-3ZM12 15H8a1 1 0 0 1 0-2h1v-3H8a1 1 0 0 1 0-2h2a1 1 0 0 1 1 1v4h1a1 1 0 0 1 0 2Z"/>
                </svg>
                <span className="sr-only">Info</span>
                <div>
                <span className="font-medium">{formik.errors.experienceEndDate}</span> 
                </div>
               </div>
          )}
                </div>
             </div>
            </div>
            <div>
            <span className='px-5 pt-2 font-bold text-center mb-3'>Expertise: </span>   
             <div className='flex gap-10 mx-auto justify-center mb-1'>
             <div className="flex flex-col space-y-2 mb-1">
                 <label htmlFor="languages" className="block text-sm font-medium text-black focus:outline-[#639eb0]">Languages</label>
                 <select onChange={formik.handleChange} value={formik.values.languages} onBlur={formik.handleBlur} id="languages" name='languages' className=" selectField_lang" >
                 <option value="">Select a language</option>
                 <option value="en">English</option>
                 <option value="ar">Arabic</option>
                 <option value="fr">French</option>
                 <option value="de">German</option>
                 <option value="es">Spanish</option>
                 <option value="zh">Chinese</option>
                 <option value="ja">Japanese</option>
                 <option value="ru">Russian</option>
                 </select>
                 {formik.touched.languages && formik.errors.languages && (
                <div className="flex items-center p-4 mb-4 text-sm text-red-800 rounded-lg bg-red-50 my-2" role="alert">
                 <svg className="shrink-0 inline w-4 h-4 me-3" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M10 .5a9.5 9.5 0 1 0 9.5 9.5A9.51 9.51 0 0 0 10 .5ZM9.5 4a1.5 1.5 0 1 1 0 3 1.5 1.5 0 0 1 0-3ZM12 15H8a1 1 0 0 1 0-2h1v-3H8a1 1 0 0 1 0-2h2a1 1 0 0 1 1 1v4h1a1 1 0 0 1 0 2Z"/>
                </svg>
                <span className="sr-only">Info</span>
                <div>
                <span className="font-medium">{formik.errors.languages}</span> 
                </div>
               </div>
          )}
               </div>
             </div>

             <div className='flex gap-10 mx-auto justify-center mb-1'>
                <div className="mb-1">
                 <label htmlFor="linkedinProfile" className="block text-sm font-medium text-black">Linkedin Profile</label>
                 <input onChange={formik.handleChange} value={formik.values.linkedinProfile} onBlur={formik.handleBlur} type="text" id="linkedinProfile" name='linkedinProfile' className="inputField_pass"  placeholder="Enter your linkedin profile"  />
                 {formik.touched.linkedinProfile && formik.errors.linkedinProfile && (
                <div className="flex items-center p-4 mb-4 text-sm text-red-800 rounded-lg bg-red-50 my-2" role="alert">
                 <svg className="shrink-0 inline w-4 h-4 me-3" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M10 .5a9.5 9.5 0 1 0 9.5 9.5A9.51 9.51 0 0 0 10 .5ZM9.5 4a1.5 1.5 0 1 1 0 3 1.5 1.5 0 0 1 0-3ZM12 15H8a1 1 0 0 1 0-2h1v-3H8a1 1 0 0 1 0-2h2a1 1 0 0 1 1 1v4h1a1 1 0 0 1 0 2Z"/>
                </svg>
                <span className="sr-only">Info</span>
                <div>
                <span className="font-medium">{formik.errors.linkedinProfile}</span> 
                </div>
               </div>
          )}
               </div>
             <div className="mb-1">
                 <label htmlFor="github" className="block text-sm font-medium text-black">GitHub</label>
                 <input onChange={formik.handleChange} value={formik.values.github} onBlur={formik.handleBlur} type="text" id="github" name='github' className="inputField_pass"  placeholder="Enter your github"  />
                 {formik.touched.github && formik.errors.github && (
                <div className="flex items-center p-4 mb-4 text-sm text-red-800 rounded-lg bg-red-50 my-2" role="alert">
                 <svg className="shrink-0 inline w-4 h-4 me-3" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M10 .5a9.5 9.5 0 1 0 9.5 9.5A9.51 9.51 0 0 0 10 .5ZM9.5 4a1.5 1.5 0 1 1 0 3 1.5 1.5 0 0 1 0-3ZM12 15H8a1 1 0 0 1 0-2h1v-3H8a1 1 0 0 1 0-2h2a1 1 0 0 1 1 1v4h1a1 1 0 0 1 0 2Z"/>
                </svg>
                <span className="sr-only">Info</span>
                <div>
                <span className="font-medium">{formik.errors.github}</span> 
                </div>
               </div>
          )}
               </div>
               </div>
               <div className='flex gap-10 mx-auto justify-center mb-1'>
               <div className="mb-1">
                 <label htmlFor="portfolio" className="block text-sm font-medium text-black">Portfolio</label>
                 <input onChange={formik.handleChange} value={formik.values.portfolio} onBlur={formik.handleBlur} type="text" id="portfolio" name='portfolio' className="inputField_pass" placeholder="Enter your portfolio"  />
                 {formik.touched.portfolio && formik.errors.portfolio && (
                <div className="flex items-center p-4 mb-4 text-sm text-red-800 rounded-lg bg-red-50 my-2" role="alert">
                 <svg className="shrink-0 inline w-4 h-4 me-3" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M10 .5a9.5 9.5 0 1 0 9.5 9.5A9.51 9.51 0 0 0 10 .5ZM9.5 4a1.5 1.5 0 1 1 0 3 1.5 1.5 0 0 1 0-3ZM12 15H8a1 1 0 0 1 0-2h1v-3H8a1 1 0 0 1 0-2h2a1 1 0 0 1 1 1v4h1a1 1 0 0 1 0 2Z"/>
                </svg>
                <span className="sr-only">Info</span>
                <div>
                <span className="font-medium">{formik.errors.portfolio}</span> 
                </div>
               </div>
          )}
               </div>

               <div className="mb-1">
                 <label htmlFor="resume" className="block text-sm font-medium text-black">Resume</label>
                 <input onChange={formik.handleChange} value={formik.values.resume} onBlur={formik.handleBlur} type="file" id="resume" name='resume' className="inputField_pass" placeholder=""  />
                 {formik.touched.resume && formik.errors.resume && (
                <div className="flex items-center p-4 mb-4 text-sm text-red-800 rounded-lg bg-red-50 my-2" role="alert">
                 <svg className="shrink-0 inline w-4 h-4 me-3" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M10 .5a9.5 9.5 0 1 0 9.5 9.5A9.51 9.51 0 0 0 10 .5ZM9.5 4a1.5 1.5 0 1 1 0 3 1.5 1.5 0 0 1 0-3ZM12 15H8a1 1 0 0 1 0-2h1v-3H8a1 1 0 0 1 0-2h2a1 1 0 0 1 1 1v4h1a1 1 0 0 1 0 2Z"/>
                </svg>
                <span className="sr-only">Info</span>
                <div>
                <span className="font-medium">{formik.errors.resume}</span> 
                </div>
               </div>
          )}
               </div>
             </div>
            </div>

            <div className='my-10 text-center'>
            <button type="button" onClick={handleCancel} className="edit-btn mr-4">Cancel</button>
            <button type="submit" className="edit-btn">Save Changes</button>
           </div>
            </form>          
            </div>
        </div>
    </div>
  )
}

