import React, { useEffect ,useContext} from 'react'
import {useFormik} from 'formik'
import * as Yup from 'yup';
import axios from 'axios';
import style from '../../CSS/ProfileEdit/ProfileEdit.module.scss';
import { toast } from 'react-toastify';
import {userContext} from "../../Components/UserContext/UserContext";

// import { WithContext as ReactTagInput } from 'react-tag-input';

export default function ProfileEdit() {
    let {token,setToken} = useContext(userContext);
    
        
  const saveChangesHandle = (formValues) => {
    const formData = new FormData();

    Object.keys(formValues).forEach(key => {
        if (key === "Skills") {
            formValues.Skills.forEach((skill, index) => {
                formData.append(`Skills[${index}]`, skill);
            });
        } else if (key === "Experiences") {
            formValues.Experiences.forEach((experience, index) => {
                Object.keys(experience).forEach(expKey => {
                    formData.append(`Experiences[${index}][${expKey}]`, experience[expKey]);
                });
            });
        } else if (key === "Image" || key === "CVFile") {
            if (formValues[key]) {
                formData.append(key, formValues[key]);
            }
        } else {
            formData.append(key, formValues[key]);
        }
    });

    axios.post(`http://localhost:5017/api/Profile/EditProfile`, formData, {
      headers: {
          'Content-Type': 'multipart/form-data',
          'Authorization': `Bearer ${localStorage.getItem("token")}` 
      }
  })
    .then((res) => {
        console.log(res);
        toast.success("Profile updated successfully!");
    })
    .catch((err) => {
      console.log(err);
        toast.error("An error occurred while updating the profile.");
    });
};
    const validationSchema = Yup.object({
        FullName: Yup.string()
            .min(2, "First name must be at least 2 characters")
            .max(50, "First name must be less than 20 characters")
            .required("First name is required"),
        JobRole: Yup.string()
            .required("Job title is required"),
        Gender: Yup.string()
            .required("Gender is required"),
        BirthDate: Yup.string()
        .required("Birth date is required"),
        PhoneNumber: Yup.string()
            .matches(/^01[1250][0-9]{8}$/, "Phone number must be only digits")
            .min(10, "Phone number must be at least 10 digits"),
        changePassword: Yup.string()
            .min(6, "Password must be at least 6 characters"),
        confirmPassword: Yup.string()
            .oneOf([Yup.ref('changePassword'), null], "Passwords must match"),
        AboutMe: Yup.string()
            .max(500, "About me must be less than 500 characters"),
        Country: Yup.string().required("Country is required"),
        City: Yup.string().required("City is required"),
        Skills: Yup.array().of(Yup.string()),
        Experiences: Yup.array().of(
          Yup.object({
              experienceName: Yup.string(),
              experienceTitle: Yup.string(),
              ExperiencestartDate: Yup.date(),
              experienceEndDate: Yup.date()
                  .min(Yup.ref('ExperiencestartDate'), "End date must be after start date")
          })
      ),
        Language: Yup.string(),
        linkedIn: Yup.string()
            .url("Invalid LinkedIn URL"),       
        Github: Yup.string()
            .url("Invalid Github URL"),
        Protofilo: Yup.string()
            .url("Invalid Protofilo URL"),
            CVFile: Yup.mixed()
    });

    let formik = useFormik({
        initialValues:{
            FullName: "",
            JobRole: "",
            Gender: "",
            BirthDate: "",
            PhoneNumber: "",
            changePassword: "",
            confirmPassword: "",
            AboutMe: "",
            Country: "",
            City: "",
            Skills: [],
            Experiences: [],
            Language: "",
            linkedIn: "",
            Github: "",
            Protofilo: "",
            Image: "",
            CVFile:"",
        },
        validationSchema,
        onSubmit: saveChangesHandle,
    })
    const addExperience = () => {
      const newExperience = {
          experienceName: "",
          experienceTitle: "",
          ExperiencestartDate: "",
          experienceEndDate: "",
      };
      formik.setFieldValue("Experiences", [...formik.values.Experiences, newExperience]);
  };
  const addSkill = () => {
    const newSkill = ""; 
    formik.setFieldValue("Skills", [...formik.values.Skills, newSkill]);
};
    
    const handleImageUpload = (e) => {
        const file = e.target.files[0];
        if (file) {
            const imageUrl = URL.createObjectURL(file);
            formik.setFieldValue("Image", imageUrl);
        }
    };
    const handleCancel = () => {
        formik.resetForm();
    };
 
    // useEffect(() => {
      
  //     axios.get('')
  //         .then((res) => {
  //             const userData = res.data;
  //             formik.setValues(userData); 
  //         })
  //         .catch((err) => {
  //             console.error("Error fetching profile data:", err);
  //         });
  // }, []);

  return (
    <div className='container mx-auto px-10 py-5'>

        <div className='flex flex-row mb-5 justify-between items-center sm:px-4 md:px-0'>
          <div className="flex flex-col items-center mt-5">
             <input type="file" onChange={handleImageUpload} id="ImageUpload" hidden />
             {formik.values.Image && <img src={formik.values.Image} alt="Profile" className={`${style.profileImg} bg-gray-100`} />}
             <label htmlFor="ImageUpload" className="text-black underline cursor-pointer hover:text-[#639eb0] my-3"> Upload your photo</label>
          </div>
          </div>

        <div className=''>
            <div className=''>
            <form onSubmit={formik.handleSubmit}>
           <div>
           <span className='px-5 pt-2 font-bold text-center mb-3'>Personal information: </span>   

    <div className='flex md:gap-10 mx-auto justify-center'>
    <div className="flex md:gap-10 mx-auto justify-center mb-1">
   <div className="mb-1">
     <label htmlFor="FullName" className={`${style.label}`}>FullName</label>
     <input onChange={formik.handleChange} value={formik.values.FullName} onBlur={formik.handleBlur} type="text" id="FullName" name='FullName' className={`${style.inputField_long}`}  placeholder="Enter your FullName" />
     {formik.touched.FullName && formik.errors.FullName && (
                <div className="flex items-center p-4 mb-4 text-sm text-red-800 rounded-lg bg-red-50 my-2" role="alert">
                 <svg className="shrink-0 inline w-4 h-4 me-3" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M10 .5a9.5 9.5 0 1 0 9.5 9.5A9.51 9.51 0 0 0 10 .5ZM9.5 4a1.5 1.5 0 1 1 0 3 1.5 1.5 0 0 1 0-3ZM12 15H8a1 1 0 0 1 0-2h1v-3H8a1 1 0 0 1 0-2h2a1 1 0 0 1 1 1v4h1a1 1 0 0 1 0 2Z"/>
                </svg>
                <span className="sr-only">Info</span>
                <div>
                <span className="font-medium">{formik.errors.FullName}</span> 
                </div>
               </div>
          )}
   </div>
</div>
   
  </div>
  <div className='flex sm:flex-col md:flex-row md:gap-10 mx-auto justify-center items-center'>
    <div className="">
      <label htmlFor="JobRole" className={`${style.label}`}>Job Title</label>
      <input onChange={formik.handleChange} value={formik.values.JobRole} onBlur={formik.handleBlur} type="text" id="JobRole" name='JobRole' className={`${style.inputField_pass}`}  placeholder="Enter your JobRole" />
      {formik.touched.JobRole && formik.errors.JobRole && (
                <div className="flex items-center p-4 mb-4 text-sm text-red-800 rounded-lg bg-red-50 my-2" role="alert">
                 <svg className="shrink-0 inline w-4 h-4 me-3" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M10 .5a9.5 9.5 0 1 0 9.5 9.5A9.51 9.51 0 0 0 10 .5ZM9.5 4a1.5 1.5 0 1 1 0 3 1.5 1.5 0 0 1 0-3ZM12 15H8a1 1 0 0 1 0-2h1v-3H8a1 1 0 0 1 0-2h2a1 1 0 0 1 1 1v4h1a1 1 0 0 1 0 2Z"/>
                </svg>
                <span className="sr-only">Info</span>
                <div>
                <span className="font-medium">{formik.errors.JobRole}</span> 
                </div>
               </div>
          )}
    </div>
    <div className="">
      <label htmlFor="Gender" className={`${style.label}`}>Gender</label>
      <select onChange={formik.handleChange} value={formik.values.Gender} onBlur={formik.handleBlur} id='Gender' name='Gender' className={`${style.selectField_sign1}`} >
       <option value="" >Select Gender</option>
       <option value="male" >Male</option>
       <option value="female" >Female</option>
      </select>
      {formik.touched.Gender && formik.errors.Gender && (
                <div className="flex items-center p-4 mb-4 text-sm text-red-800 rounded-lg bg-red-50 my-2" role="alert">
                 <svg className="shrink-0 inline w-4 h-4 me-3" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M10 .5a9.5 9.5 0 1 0 9.5 9.5A9.51 9.51 0 0 0 10 .5ZM9.5 4a1.5 1.5 0 1 1 0 3 1.5 1.5 0 0 1 0-3ZM12 15H8a1 1 0 0 1 0-2h1v-3H8a1 1 0 0 1 0-2h2a1 1 0 0 1 1 1v4h1a1 1 0 0 1 0 2Z"/>
                </svg>
                <span className="sr-only">Info</span>
                <div>
                <span className="font-medium">{formik.errors.Gender}</span> 
                </div>
               </div>
          )}
    </div>
</div>
<div className="flex gap-10 mx-auto justify-center mb-1">
   <div className="mb-1">
     <label htmlFor="BirthDate" className={`${style.label}`}>BirthDate</label>
     <input onChange={formik.handleChange} value={formik.values.BirthDate} onBlur={formik.handleBlur} type="date" id="BirthDate" name='BirthDate' className={`${style.inputField_long}`}  placeholder="Enter your BirthDate" />
     {formik.touched.BirthDate && formik.errors.BirthDate && (
                <div className="flex items-center p-4 mb-4 text-sm text-red-800 rounded-lg bg-red-50 my-2" role="alert">
                 <svg className="shrink-0 inline w-4 h-4 me-3" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M10 .5a9.5 9.5 0 1 0 9.5 9.5A9.51 9.51 0 0 0 10 .5ZM9.5 4a1.5 1.5 0 1 1 0 3 1.5 1.5 0 0 1 0-3ZM12 15H8a1 1 0 0 1 0-2h1v-3H8a1 1 0 0 1 0-2h2a1 1 0 0 1 1 1v4h1a1 1 0 0 1 0 2Z"/>
                </svg>
                <span className="sr-only">Info</span>
                <div>
                <span className="font-medium">{formik.errors.BirthDate}</span> 
                </div>
               </div>
          )}
   </div>
</div>
<div className="flex gap-10 mx-auto justify-center mb-1">
    <div className="mb-1">
      <label htmlFor="PhoneNumber" className={`${style.label}`}>PhoneNumber</label>
      <input onChange={formik.handleChange} value={formik.values.PhoneNumber} onBlur={formik.handleBlur} type="tel" id="PhoneNumber" name='PhoneNumber' className={`${style.inputField_long}`}   placeholder="Enter your PhoneNumber" />
      {formik.touched.PhoneNumber && formik.errors.PhoneNumber && (
                <div className="flex items-center p-4 mb-4 text-sm text-red-800 rounded-lg bg-red-50 my-2" role="alert">
                 <svg className="shrink-0 inline w-4 h-4 me-3" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M10 .5a9.5 9.5 0 1 0 9.5 9.5A9.51 9.51 0 0 0 10 .5ZM9.5 4a1.5 1.5 0 1 1 0 3 1.5 1.5 0 0 1 0-3ZM12 15H8a1 1 0 0 1 0-2h1v-3H8a1 1 0 0 1 0-2h2a1 1 0 0 1 1 1v4h1a1 1 0 0 1 0 2Z"/>
                </svg>
                <span className="sr-only">Info</span>
                <div>
                <span className="font-medium">{formik.errors.PhoneNumber}</span> 
                </div>
               </div>
          )}
    </div>
</div>
<div className='flex sm:flex-col md:flex-row md:gap-10 mx-auto justify-center items-center'>
    <div className="mb-1">
      <label htmlFor="changePassword" className={`${style.label}`}>Change Password</label>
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
      <label htmlFor="confirmPassword" className={`${style.label}`}>Confirm Password</label>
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
                 <label htmlFor="AboutMe" className={`${style.label}`}>Tell us about yourself</label>
                 <textarea onChange={formik.handleChange} value={formik.values.AboutMe} onBlur={formik.handleBlur} id="AboutMe" name='AboutMe' rows="5" className={`${style.inputField_long}`}  ></textarea>
                 {formik.touched.AboutMe && formik.errors.AboutMe && (
                <div className="flex items-center p-4 mb-4 text-sm text-red-800 rounded-lg bg-red-50 my-2" role="alert">
                 <svg className="shrink-0 inline w-4 h-4 me-3" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M10 .5a9.5 9.5 0 1 0 9.5 9.5A9.51 9.51 0 0 0 10 .5ZM9.5 4a1.5 1.5 0 1 1 0 3 1.5 1.5 0 0 1 0-3ZM12 15H8a1 1 0 0 1 0-2h1v-3H8a1 1 0 0 1 0-2h2a1 1 0 0 1 1 1v4h1a1 1 0 0 1 0 2Z"/>
                </svg>
                <span className="sr-only">Info</span>
                <div>
                <span className="font-medium">{formik.errors.AboutMe}</span> 
                </div>
               </div>
          )}
               </div>
             </div>
           </div>
           <div>
           <span className='px-5 pt-2 font-bold text-center mb-3'>Location: </span>   

  <div className='flex sm:flex-col md:flex-row md:gap-10 mx-auto justify-center items-center'>
  <div className="mb-1">
    <label htmlFor="Country" className={`${style.label}`}>Country</label>
    <select onChange={formik.handleChange} value={formik.values.Country} onBlur={formik.handleBlur} id="Country" name='Country' className={`${style.selectField_sign1}`} >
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
   {formik.touched.Country && formik.errors.Country && (
                <div className="flex items-center p-4 mb-4 text-sm text-red-800 rounded-lg bg-red-50 my-2" role="alert">
                 <svg className="shrink-0 inline w-4 h-4 me-3" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M10 .5a9.5 9.5 0 1 0 9.5 9.5A9.51 9.51 0 0 0 10 .5ZM9.5 4a1.5 1.5 0 1 1 0 3 1.5 1.5 0 0 1 0-3ZM12 15H8a1 1 0 0 1 0-2h1v-3H8a1 1 0 0 1 0-2h2a1 1 0 0 1 1 1v4h1a1 1 0 0 1 0 2Z"/>
                </svg>
                <span className="sr-only">Info</span>
                <div>
                <span className="font-medium">{formik.errors.Country}</span> 
                </div>
               </div>
          )}
    </div>
    <div className="mb-1">
      <label htmlFor="City" className={`${style.label}`}>City</label>
      <input onChange={formik.handleChange} value={formik.values.City} onBlur={formik.handleBlur} type="text" id="City" name='City' className={`${style.inputField_pass}`} placeholder="Enter your City" />
      {formik.touched.City && formik.errors.City && (
                <div className="flex items-center p-4 mb-4 text-sm text-red-800 rounded-lg bg-red-50 my-2" role="alert">
                 <svg className="shrink-0 inline w-4 h-4 me-3" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M10 .5a9.5 9.5 0 1 0 9.5 9.5A9.51 9.51 0 0 0 10 .5ZM9.5 4a1.5 1.5 0 1 1 0 3 1.5 1.5 0 0 1 0-3ZM12 15H8a1 1 0 0 1 0-2h1v-3H8a1 1 0 0 1 0-2h2a1 1 0 0 1 1 1v4h1a1 1 0 0 1 0 2Z"/>
                </svg>
                <span className="sr-only">Info</span>
                <div>
                <span className="font-medium">{formik.errors.City}</span> 
                </div>
               </div>
          )}
    </div>
  </div>
  
           </div>
             
            {/* <div>
            <span className='px-5 pt-2 font-bold text-center mb-3'>Add Experience: </span>   
             <div className='flex sm:flex-col md:flex-row md:gap-10 mx-auto justify-center items-center mb-1'>
             <div className="mb-1">
                  <label htmlFor="experienceName" className={`${style.label}`}>Experience Name</label>
                  <input onChange={formik.handleChange} value={formik.values.experienceName} onBlur={formik.handleBlur} type="text" id="experienceName" name='experienceName' className={`${style.inputField_pass}`}  placeholder="Enter your experience name" />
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
                  <label htmlFor="experienceTitle" className={`${style.label}`}>Experience Title</label>
                  <input onChange={formik.handleChange} value={formik.values.experienceTitle} onBlur={formik.handleBlur} type="text" id="experienceTitle" name='experienceTitle' className={`${style.inputField_pass}`}   placeholder="Enter your experience title" />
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
             <div className='flex sm:flex-col md:flex-row md:gap-10 mx-auto justify-center items-center mb-1'>
                 <div className="mb-1">
                   <label htmlFor="ExperiencestartDate" className={`${style.label}`}>Experience Start Date</label>
                   <input onChange={formik.handleChange} value={formik.values.ExperiencestartDate} onBlur={formik.handleBlur} type="date" id="ExperiencestartDate" name='ExperiencestartDate' className={`${style.inputField_pass}`}   placeholder="Enter your experience startDate" />
                   {formik.touched.ExperiencestartDate && formik.errors.ExperiencestartDate && (
                <div className="flex items-center p-4 mb-4 text-sm text-red-800 rounded-lg bg-red-50 my-2" role="alert">
                 <svg className="shrink-0 inline w-4 h-4 me-3" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M10 .5a9.5 9.5 0 1 0 9.5 9.5A9.51 9.51 0 0 0 10 .5ZM9.5 4a1.5 1.5 0 1 1 0 3 1.5 1.5 0 0 1 0-3ZM12 15H8a1 1 0 0 1 0-2h1v-3H8a1 1 0 0 1 0-2h2a1 1 0 0 1 1 1v4h1a1 1 0 0 1 0 2Z"/>
                </svg>
                <span className="sr-only">Info</span>
                <div>
                <span className="font-medium">{formik.errors.ExperiencestartDate}</span> 
                </div>
               </div>
          )}  
                 </div>
                 <div className="mb-1">
                    <label htmlFor="experienceEndDate" className={`${style.label}`}>Experience End Date</label>
                    <input onChange={formik.handleChange} value={formik.values.experienceEndDate} onBlur={formik.handleBlur} type="date" id="experienceEndDate" name='experienceEndDate' className={`${style.inputField_pass}`}  placeholder="Enter your experience endDate" />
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
            </div> */}
            <div>
    <span className='px-5 pt-2 font-bold text-center mb-3'>Add Experience: </span>
    {formik.values.Experiences.map((experience, index) => (
        <div key={index} className="mb-5">
            <div className='flex sm:flex-col md:flex-row md:gap-10 mx-auto justify-center items-center mb-1'>
                <div className="mb-1">
                    <label htmlFor={`experienceName-${index}`} className={`${style.label}`}>Experience Name</label>
                    <input
                        onChange={formik.handleChange}
                        value={experience.experienceName}
                        onBlur={formik.handleBlur}
                        type="text"
                        id={`experienceName-${index}`}
                        name={`Experiences[${index}].experienceName`}
                        className={`${style.inputField_pass}`}
                        placeholder="Enter your experience name"
                    />
                    {formik.touched.Experiences?.[index]?.experienceName && formik.errors.Experiences?.[index]?.experienceName && (
                        <div className="flex items-center p-4 mb-4 text-sm text-red-800 rounded-lg bg-red-50 my-2" role="alert">
                            <svg className="shrink-0 inline w-4 h-4 me-3" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="currentColor" viewBox="0 0 20 20">
                                <path d="M10 .5a9.5 9.5 0 1 0 9.5 9.5A9.51 9.51 0 0 0 10 .5ZM9.5 4a1.5 1.5 0 1 1 0 3 1.5 1.5 0 0 1 0-3ZM12 15H8a1 1 0 0 1 0-2h1v-3H8a1 1 0 0 1 0-2h2a1 1 0 0 1 1 1v4h1a1 1 0 0 1 0 2Z"/>
                            </svg>
                            <span className="sr-only">Info</span>
                            <div>
                                <span className="font-medium">{formik.errors.Experiences[index].experienceName}</span>
                            </div>
                        </div>
                    )}
                </div>
                <div className="mb-1">
                    <label htmlFor={`experienceTitle-${index}`} className={`${style.label}`}>Experience Title</label>
                    <input
                        onChange={formik.handleChange}
                        value={experience.experienceTitle}
                        onBlur={formik.handleBlur}
                        type="text"
                        id={`experienceTitle-${index}`}
                        name={`Experiences[${index}].experienceTitle`}
                        className={`${style.inputField_pass}`}
                        placeholder="Enter your experience title"
                    />
                    {formik.touched.Experiences?.[index]?.experienceTitle && formik.errors.Experiences?.[index]?.experienceTitle && (
                        <div className="flex items-center p-4 mb-4 text-sm text-red-800 rounded-lg bg-red-50 my-2" role="alert">
                            <svg className="shrink-0 inline w-4 h-4 me-3" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="currentColor" viewBox="0 0 20 20">
                                <path d="M10 .5a9.5 9.5 0 1 0 9.5 9.5A9.51 9.51 0 0 0 10 .5ZM9.5 4a1.5 1.5 0 1 1 0 3 1.5 1.5 0 0 1 0-3ZM12 15H8a1 1 0 0 1 0-2h1v-3H8a1 1 0 0 1 0-2h2a1 1 0 0 1 1 1v4h1a1 1 0 0 1 0 2Z"/>
                            </svg>
                            <span className="sr-only">Info</span>
                            <div>
                                <span className="font-medium">{formik.errors.Experiences[index].experienceTitle}</span>
                            </div>
                        </div>
                    )}
                </div>
            </div>
            <div className='flex sm:flex-col md:flex-row md:gap-10 mx-auto justify-center items-center mb-1'>
                <div className="mb-1">
                    <label htmlFor={`ExperiencestartDate-${index}`} className={`${style.label}`}>Start Date</label>
                    <input
                        onChange={formik.handleChange}
                        value={experience.ExperiencestartDate}
                        onBlur={formik.handleBlur}
                        type="date"
                        id={`ExperiencestartDate-${index}`}
                        name={`Experiences[${index}].ExperiencestartDate`}
                        className={`${style.inputField_pass}`}
                        placeholder="Enter start date"
                    />
                    {formik.touched.Experiences?.[index]?.ExperiencestartDate && formik.errors.Experiences?.[index]?.ExperiencestartDate && (
                        <div className="flex items-center p-4 mb-4 text-sm text-red-800 rounded-lg bg-red-50 my-2" role="alert">
                            <svg className="shrink-0 inline w-4 h-4 me-3" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="currentColor" viewBox="0 0 20 20">
                                <path d="M10 .5a9.5 9.5 0 1 0 9.5 9.5A9.51 9.51 0 0 0 10 .5ZM9.5 4a1.5 1.5 0 1 1 0 3 1.5 1.5 0 0 1 0-3ZM12 15H8a1 1 0 0 1 0-2h1v-3H8a1 1 0 0 1 0-2h2a1 1 0 0 1 1 1v4h1a1 1 0 0 1 0 2Z"/>
                            </svg>
                            <span className="sr-only">Info</span>
                            <div>
                                <span className="font-medium">{formik.errors.Experiences[index].ExperiencestartDate}</span>
                            </div>
                        </div>
                    )}
                </div>
                <div className="mb-1">
                    <label htmlFor={`experienceEndDate-${index}`} className={`${style.label}`}>End Date</label>
                    <input
                        onChange={formik.handleChange}
                        value={experience.experienceEndDate}
                        onBlur={formik.handleBlur}
                        type="date"
                        id={`experienceEndDate-${index}`}
                        name={`Experiences[${index}].experienceEndDate`}
                        className={`${style.inputField_pass}`}
                        placeholder="Enter end date"
                    />
                    {formik.touched.Experiences?.[index]?.experienceEndDate && formik.errors.Experiences?.[index]?.experienceEndDate && (
                        <div className="flex items-center p-4 mb-4 text-sm text-red-800 rounded-lg bg-red-50 my-2" role="alert">
                            <svg className="shrink-0 inline w-4 h-4 me-3" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="currentColor" viewBox="0 0 20 20">
                                <path d="M10 .5a9.5 9.5 0 1 0 9.5 9.5A9.51 9.51 0 0 0 10 .5ZM9.5 4a1.5 1.5 0 1 1 0 3 1.5 1.5 0 0 1 0-3ZM12 15H8a1 1 0 0 1 0-2h1v-3H8a1 1 0 0 1 0-2h2a1 1 0 0 1 1 1v4h1a1 1 0 0 1 0 2Z"/>
                            </svg>
                            <span className="sr-only">Info</span>
                            <div>
                                <span className="font-medium">{formik.errors.Experiences[index].experienceEndDate}</span>
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </div>
    ))}
<div className='flex justify-center items-center'>
<button type="button" onClick={addExperience} className={`${style.edit_btn} sm:mt-4`}>Add Experience</button>
</div>
</div>
<div>
    <span className='px-5 pt-2 font-bold text-center mb-3'>Skills: </span>
    <div className="flex justify-center flex-wrap gap-10"> 
        {formik.values.Skills.map((skill, index) => (
            <div key={index} className=""> 
                <label htmlFor={`skill-${index}`} className={`${style.label}`}>Skill {index + 1}</label>
                <input
                    onChange={formik.handleChange}
                    value={skill}
                    onBlur={formik.handleBlur}
                    type="text"
                    id={`skill-${index}`}
                    name={`Skills[${index}]`}
                    className={`${style.inputField_pass}`}
                    placeholder="Enter your skill"
                />
                {formik.touched.Skills?.[index] && formik.errors.Skills?.[index] && (
                    <div className="flex items-center p-4 mb-4 text-sm text-red-800 rounded-lg bg-red-50 my-2" role="alert">
                        <svg className="shrink-0 inline w-4 h-4 me-3" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="currentColor" viewBox="0 0 20 20">
                            <path d="M10 .5a9.5 9.5 0 1 0 9.5 9.5A9.51 9.51 0 0 0 10 .5ZM9.5 4a1.5 1.5 0 1 1 0 3 1.5 1.5 0 0 1 0-3ZM12 15H8a1 1 0 0 1 0-2h1v-3H8a1 1 0 0 1 0-2h2a1 1 0 0 1 1 1v4h1a1 1 0 0 1 0 2Z"/>
                        </svg>
                        <span className="sr-only">Info</span>
                        <div>
                            <span className="font-medium">{formik.errors.Skills[index]}</span>
                        </div>
                    </div>
                )}
            </div>
        ))}
    </div>
<div className='flex justify-center items-center'> <button type="button" onClick={addSkill} className={`${style.edit_btn} sm:mt-4`}>Add Skill</button></div>
</div>

            <div>
            <span className='px-5 pt-2 font-bold text-center mb-3'>Expertise: </span>   
             <div className='flex gap-10 mx-auto justify-center mb-1'>
             <div className="flex flex-col space-y-2 mb-1">
                 <label htmlFor="Language" className={`${style.label}`}>Language</label>
                 <select onChange={formik.handleChange} value={formik.values.Language} onBlur={formik.handleBlur} id="Language" name='Language' className={`${style.selectField_lang}`}  >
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
                 {formik.touched.Language && formik.errors.Language && (
                <div className="flex items-center p-4 mb-4 text-sm text-red-800 rounded-lg bg-red-50 my-2" role="alert">
                 <svg className="shrink-0 inline w-4 h-4 me-3" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M10 .5a9.5 9.5 0 1 0 9.5 9.5A9.51 9.51 0 0 0 10 .5ZM9.5 4a1.5 1.5 0 1 1 0 3 1.5 1.5 0 0 1 0-3ZM12 15H8a1 1 0 0 1 0-2h1v-3H8a1 1 0 0 1 0-2h2a1 1 0 0 1 1 1v4h1a1 1 0 0 1 0 2Z"/>
                </svg>
                <span className="sr-only">Info</span>
                <div>
                <span className="font-medium">{formik.errors.Language}</span> 
                </div>
               </div>
          )}
               </div>
             </div>

             <div className='flex sm:flex-col md:flex-row md:gap-10 mx-auto justify-center items-center mb-1'>
                <div className="mb-1">
                 <label htmlFor="linkedIn" className={`${style.label}`}>Linkedin Profile</label>
                 <input onChange={formik.handleChange} value={formik.values.linkedIn} onBlur={formik.handleBlur} type="text" id="linkedIn" name='linkedIn' className={`${style.inputField_pass}`}  placeholder="Enter your linkedin profile"  />
                 {formik.touched.linkedIn && formik.errors.linkedIn && (
                <div className="flex items-center p-4 mb-4 text-sm text-red-800 rounded-lg bg-red-50 my-2" role="alert">
                 <svg className="shrink-0 inline w-4 h-4 me-3" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M10 .5a9.5 9.5 0 1 0 9.5 9.5A9.51 9.51 0 0 0 10 .5ZM9.5 4a1.5 1.5 0 1 1 0 3 1.5 1.5 0 0 1 0-3ZM12 15H8a1 1 0 0 1 0-2h1v-3H8a1 1 0 0 1 0-2h2a1 1 0 0 1 1 1v4h1a1 1 0 0 1 0 2Z"/>
                </svg>
                <span className="sr-only">Info</span>
                <div>
                <span className="font-medium">{formik.errors.linkedIn}</span> 
                </div>
               </div>
          )}
               </div>
             <div className="mb-1">
                 <label htmlFor="Github" className={`${style.label}`}>Github</label>
                 <input onChange={formik.handleChange} value={formik.values.Github} onBlur={formik.handleBlur} type="text" id="Github" name='Github' className={`${style.inputField_pass}`}  placeholder="Enter your Github"  />
                 {formik.touched.Github && formik.errors.Github && (
                <div className="flex items-center p-4 mb-4 text-sm text-red-800 rounded-lg bg-red-50 my-2" role="alert">
                 <svg className="shrink-0 inline w-4 h-4 me-3" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M10 .5a9.5 9.5 0 1 0 9.5 9.5A9.51 9.51 0 0 0 10 .5ZM9.5 4a1.5 1.5 0 1 1 0 3 1.5 1.5 0 0 1 0-3ZM12 15H8a1 1 0 0 1 0-2h1v-3H8a1 1 0 0 1 0-2h2a1 1 0 0 1 1 1v4h1a1 1 0 0 1 0 2Z"/>
                </svg>
                <span className="sr-only">Info</span>
                <div>
                <span className="font-medium">{formik.errors.Github}</span> 
                </div>
               </div>
          )}
               </div>
               </div>
               <div className='flex sm:flex-col md:flex-row md:gap-10 mx-auto justify-center items-center mb-1'>
               <div className="mb-1">
                 <label htmlFor="Protofilo" className={`${style.label}`}>Protofilo</label>
                 <input onChange={formik.handleChange} value={formik.values.Protofilo} onBlur={formik.handleBlur} type="text" id="Protofilo" name='Protofilo' className={`${style.inputField_pass}`} placeholder="Enter your Protofilo"  />
                 {formik.touched.Protofilo && formik.errors.Protofilo && (
                <div className="flex items-center p-4 mb-4 text-sm text-red-800 rounded-lg bg-red-50 my-2" role="alert">
                 <svg className="shrink-0 inline w-4 h-4 me-3" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M10 .5a9.5 9.5 0 1 0 9.5 9.5A9.51 9.51 0 0 0 10 .5ZM9.5 4a1.5 1.5 0 1 1 0 3 1.5 1.5 0 0 1 0-3ZM12 15H8a1 1 0 0 1 0-2h1v-3H8a1 1 0 0 1 0-2h2a1 1 0 0 1 1 1v4h1a1 1 0 0 1 0 2Z"/>
                </svg>
                <span className="sr-only">Info</span>
                <div>
                <span className="font-medium">{formik.errors.Protofilo}</span> 
                </div>
               </div>
          )}
               </div>

               <div className="mb-1">
                 <label htmlFor="CVFile" className={`${style.label}`}>CVFile</label>
                 <input 
                 type="file" 
                 id="CVFile" 
                 name="CVFile" 
                 className={`${style.inputField_pass}`}
                 onChange={(event) => {
                    const file = event.currentTarget.files[0];
                    formik.setFieldValue("CVFile", file);
                }} 
                onBlur={formik.handleBlur} 
                />              
                {formik.touched.CVFile && formik.errors.CVFile && (
                <div className="flex items-center p-4 mb-4 text-sm text-red-800 rounded-lg bg-red-50 my-2" role="alert">
                 <svg className="shrink-0 inline w-4 h-4 me-3" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M10 .5a9.5 9.5 0 1 0 9.5 9.5A9.51 9.51 0 0 0 10 .5ZM9.5 4a1.5 1.5 0 1 1 0 3 1.5 1.5 0 0 1 0-3ZM12 15H8a1 1 0 0 1 0-2h1v-3H8a1 1 0 0 1 0-2h2a1 1 0 0 1 1 1v4h1a1 1 0 0 1 0 2Z"/>
                </svg>
                <span className="sr-only">Info</span>
                <div>
                <span className="font-medium">{formik.errors.CVFile}</span> 
                </div>
               </div>
          )}
               </div>
             </div>
            </div>
            <div className='my-10 flex justify-center items-center sm:flex-col md:flex-row'>
            <button type="button" onClick={handleCancel} className={`${style.edit_btn} sm:mt-4 md:me-4`}>Cancel</button>
            <button type="submit" className={`${style.edit_btn} sm:mt-4 `}>Save Changes</button>
           </div>
            </form>          
            </div>
        </div>
    </div>
  )
}

