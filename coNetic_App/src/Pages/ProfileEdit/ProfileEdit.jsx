import React, { useEffect, useContext } from "react";
import { useFormik } from "formik";
import * as Yup from "yup";
import axios from "axios";
import style from "../../CSS/ProfileEdit/ProfileEdit.module.scss";
import { toast } from "react-toastify";
import { usercontext } from "../../Components/UserContext/UserContext";
import Profile_nav from "../../Components/Profile_nav/Profile_nav";
import { useLocation, useNavigate } from "react-router-dom";

export default function ProfileEdit() {
  const navigate = useNavigate();
  let { setToken } = useContext(usercontext);
  let token = localStorage.getItem("token");
  const location = useLocation();

  function saveChangesHandle(formValues) {
    const formData = new FormData();

    formData.append("fullName", formValues.FullName);
    formData.append("jobRole", formValues.JobRole);
    formData.append("gender", formValues.Gender);
    formData.append("birthDate", formValues.BirthDate);
    formData.append("phoneNumber", formValues.PhoneNumber);
    formData.append("aboutMe", formValues.AboutMe);
    formData.append("country", formValues.Country);
    formData.append("city", formValues.City);
    formData.append("language", formValues.Language);
    formData.append("linkedIn", formValues.linkedIn);
    formData.append("github", formValues.Github);
    formData.append("protofilo", formValues.Protofilo);

    if (formValues.Image instanceof File) {
      formData.append("image", formValues.Image);
    }
    if (formValues.CVFile instanceof File) {
      formData.append("cvFile", formValues.CVFile);
    }
    console.log("Final FormData to API:", [...formData.entries()]);

    formValues.Skills.forEach((skill, index) => {
      if (skill) {
        formData.append(`skills[${index}][name]`, skill);
      }
    });

    formValues.Experiences.forEach((exp, index) => {
      if (
        exp.experienceName ||
        exp.experienceTitle ||
        exp.ExperiencestartDate ||
        exp.experienceEndDate
      ) {
        if (exp.ExperiencestartDate && exp.experienceEndDate) {
          formData.append(`experiences[${index}][name]`, exp.experienceName);
          formData.append(`experiences[${index}][title]`, exp.experienceTitle);
          formData.append(
            `experiences[${index}][startDate]`,
            exp.ExperiencestartDate
          );
          formData.append(
            `experiences[${index}][endDate]`,
            exp.experienceEndDate
          );
        } else {
          console.warn(
            `Skipping experience at index ${index} due to missing dates`
          );
          toast.error(
            `Experience ${index + 1} is missing required start and end dates.`
          );
          return;
        }
      }
    });
 
    if (formValues.Password) {
      formData.append("password", formValues.Password);
      formData.append("confirmPassword", formValues.ConfirmPassword);
    }

    axios
      .post(`http://localhost:5017/api/Profile/EditProfile`, formData, {
        headers: { Authorization: `Bearer ${token}` },
      })
      .then((res) => {
        console.log(res.data);
        navigate("/profile");
        setToken(token);
        toast.success("Profile updated successfully!");
      })
      .catch((err) => {
        if (err.response) {
          console.error("Response Data:", err.response.data);
          toast.error(`Error: ${JSON.stringify(err.response.data.errors)}`);
        }
      });
  }

  const validationSchema = Yup.object({
    FullName: Yup.string().required("Full Name is required"),

    JobRole: Yup.string().required("Job Role is required"),

    Gender: Yup.number()
      .oneOf([0, 1], "Invalid gender selection") // 0 = Male, 1 = Female
      .required("Gender is required"),

    BirthDate: Yup.date()
      .required("Birth Date is required")
      .typeError("Invalid Birth Date format (YYYY-MM-DD)"),

    PhoneNumber: Yup.string()
      .matches(
        /^01[1250][0-9]{8}$/,
        "Phone number must be a valid Egyptian number"
      )
      .nullable(),

    AboutMe: Yup.string()
      .max(500, "About Me must be less than 500 characters")
      .nullable(),

    Country: Yup.string().required("Country is required"),

    City: Yup.string().required("City is required"),

    Language: Yup.string().nullable(),

    linkedIn: Yup.string().url("Invalid Linkedin URL").nullable(),

    Github: Yup.string().url("Invalid Github URL").nullable(),

    Protofilo: Yup.string().url("Invalid Protofilo URL").nullable(),

    Password: Yup.string()
      .nullable()
      .test(
        "password-strength",
        "Password must be 8-15 characters, with at least one uppercase letter, one lowercase letter, one digit, and one special character.",
        (value) =>
          !value ||
          /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[^\da-zA-Z]).{8,15}$/.test(value)
      ),

    ConfirmPassword: Yup.string()
      .nullable()
      .oneOf([Yup.ref("Password"), null], "Passwords do not match"),
      
      Image: Yup.mixed()
  .nullable()
  .test("fileType", "Only image files are allowed", (value) => {
    // Allow empty, File (image), or URL string
    if (!value) return true;
    if (typeof value === "string") return true; // it's a URL (existing image)
    return value && ["image/jpeg", "image/png"].includes(value.type);
  }),


    // Image: Yup.mixed()
    //   .nullable()
    //   .test(
    //     "fileType",
    //     "Only image files are allowed",
    //     (value) =>
    //       !value || (value && ["image/jpeg", "image/png"].includes(value.type))
    //   ),

    CVFile: Yup.mixed()
      .nullable()
      .test(
        "fileType",
        "Only PDF files are allowed",
        (value) => !value || (value && value.type === "application/pdf")
      ),

    Experiences: Yup.array().of(
      Yup.object({
        experienceName: Yup.string(),
        experienceTitle: Yup.string(),
        ExperiencestartDate: Yup.date().when(
          ["experienceName", "experienceTitle"],
          {
            is: (name, title) => !!name || !!title,
            then: (schema) => schema.required("Start date is required"),
          }
        ),
        experienceEndDate: Yup.date()
          .min(
            Yup.ref("ExperiencestartDate"),
            "End date must be after start date"
          )
          .when(["experienceName", "experienceTitle"], {
            is: (name, title) => !!name || !!title,
            then: (schema) => schema.required("End date is required"),
          }),
      })
    ),

    Skills: Yup.array()
      .of(Yup.string())
      .min(1, "At least one skill is required"),
  });

  let formik = useFormik({
    initialValues: {
      FullName: "",
      JobRole: "",
      Gender: "",
      BirthDate: "",
      PhoneNumber: "",
      Password: "",
      ConfirmPassword: "",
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
      CVFile: "",
    },
    validationSchema,
    onSubmit: saveChangesHandle,
  });
  useEffect(() => {
    console.log("Touched", formik.touched);
    console.log("Errors", formik.errors);
  }, [formik.errors]);
  


  //handle experience array
  const addExperience = () => {
    const newExperience = {
      experienceName: "",
      experienceTitle: "",
      ExperiencestartDate: "",
      experienceEndDate: "",
    };
    formik.setFieldValue("Experiences", [
      ...(formik.values.Experiences || []),
      newExperience,
    ]);
  };

  //handle skills array
  const addSkill = () => {
    formik.setFieldValue("Skills", [...formik.values.Skills, ""]);
  };

  // handle profile img
  const handleImageUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      formik.setFieldValue("Image", file);
    }
  };
  // handle cvFile
  const handleCVUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      if (file.type !== "application/pdf") {
        toast.error("Only PDF files are allowed.");
        return;
      }
      formik.setFieldValue("CVFile", file);
      formik.setFieldValue("CVFileName", file.name);
      formik.setFieldValue("CVFileURL", "");
    }
  };
  // handle cancel button
  const handleCancel = () => {
    formik.resetForm();
  };
  // handle remove experience button
  const removeExperience = (index) => {
    const updatedExperiences = [...formik.values.Experiences];
    updatedExperiences.splice(index, 1);
    formik.setFieldValue("Experiences", updatedExperiences);
  };

  useEffect(() => {
    axios
      .get(`http://localhost:5017/api/Profile/GetProfile`, {
        headers: { Authorization: `Bearer ${token}` },
      })
      .then((res) => {
        const profileData = res.data;
        console.log(res.data);

        formik.setValues({
          FullName: profileData.fullName || "",
          JobRole: profileData.jobRole || "",
          Gender: profileData.gender ?? 0,
          BirthDate: profileData.birthDate || "",
          PhoneNumber: profileData.phoneNumber || "",
          AboutMe: profileData.aboutMe || "",
          Country: profileData.country || "",
          City: profileData.city || "",
          Experiences:
            Array.isArray(profileData.experiences) &&
            profileData.experiences.length > 0
              ? profileData.experiences.map((exp) => ({
                  experienceName: exp.name || "",
                  experienceTitle: exp.title || "",
                  ExperiencestartDate: exp.startDate || "",
                  experienceEndDate: exp.endDate || "",
                }))
              : [
                  {
                    experienceName: "",
                    experienceTitle: "",
                    ExperiencestartDate: "",
                    experienceEndDate: "",
                  },
                ],

          Skills:
            Array.isArray(profileData.skills) && profileData.skills.length > 0
              ? profileData.skills.map((skill) => skill.name || "")
              : [""],

          Language: profileData.language || "",
          linkedIn: profileData.linkedIn || "",
          Github: profileData.github || "",
          Protofilo: profileData.protofilo || "",
          Image: profileData.image || "",
          CVFile: null,
          CVFileName: profileData.cvFile
            ? profileData.cvFile.split("/").pop()
            : "",
          CVFileURL: profileData.cvFile || "",
        });
      })
      .catch((err) => {
        console.log(err);

        console.error("Error fetching profile:", err);
      });
  }, []);

  return (
    <>
      <Profile_nav location={location} />
      <div className="container mx-auto px-10 py-5">
        <div className="flex flex-row mb-5 justify-between items-center sm:px-4 md:px-0">
          <div className="flex flex-col items-center mt-5">
            <input
              type="file"
              onChange={handleImageUpload}
              id="ImageUpload"
              hidden
            />
            {formik.values.Image && typeof formik.values.Image === "string" ? (
              <img
                src={formik.values.Image}
                alt="Profile"
                className={`${style.profileImg} bg-gray-100`}
              />
            ) : formik.values.Image instanceof File ? (
              <img
                src={URL.createObjectURL(formik.values.Image)}
                alt="Profile"
                className={`${style.profileImg} bg-gray-100`}
              />
            ) : null}
            <label
              htmlFor="ImageUpload"
              className="text-black underline cursor-pointer hover:text-[#639eb0] my-3"
            >
              Upload your photo{" "}
            </label>
          </div>
        </div>

        <div className="">
          <div className="">
            <form onSubmit={formik.handleSubmit}>
              <div>
                <span className="px-5 pt-2 font-bold text-center mb-3">
                  Personal information:{" "}
                </span>

                <div className="flex md:gap-10 mx-auto justify-center">
                  <div className="flex md:gap-10 mx-auto justify-center mb-1">
                    <div className="mb-1">
                      <label htmlFor="FullName" className={`${style.label}`}>
                        FullName
                      </label>
                      <input
                        onChange={formik.handleChange}
                        value={formik.values.FullName}
                        onBlur={formik.handleBlur}
                        type="text"
                        id="FullName"
                        name="FullName"
                        className={`${style.inputField_long}`}
                        placeholder="Enter your FullName"
                      />
                      {formik.touched.FullName && formik.errors.FullName && (
                        <div
                          className="flex items-center p-4 mb-4 text-sm text-red-800 rounded-lg bg-red-50 my-2"
                          role="alert"
                        >
                          <svg
                            className="shrink-0 inline w-4 h-4 me-3"
                            aria-hidden="true"
                            xmlns="http://www.w3.org/2000/svg"
                            fill="currentColor"
                            viewBox="0 0 20 20"
                          >
                            <path d="M10 .5a9.5 9.5 0 1 0 9.5 9.5A9.51 9.51 0 0 0 10 .5ZM9.5 4a1.5 1.5 0 1 1 0 3 1.5 1.5 0 0 1 0-3ZM12 15H8a1 1 0 0 1 0-2h1v-3H8a1 1 0 0 1 0-2h2a1 1 0 0 1 1 1v4h1a1 1 0 0 1 0 2Z" />
                          </svg>
                          <span className="sr-only">Info</span>
                          <div>
                            <span className="font-medium">
                              {formik.errors.FullName}
                            </span>
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
                <div className="flex sm:flex-col md:flex-row md:gap-10 mx-auto justify-center items-center">
                  <div className="">
                    <label htmlFor="JobRole" className={`${style.label}`}>
                      Job Title
                    </label>
                    <input
                      onChange={formik.handleChange}
                      value={formik.values.JobRole}
                      onBlur={formik.handleBlur}
                      type="text"
                      id="JobRole"
                      name="JobRole"
                      className={`${style.inputField_pass}`}
                      placeholder="Enter your JobRole"
                    />
                    {formik.touched.JobRole && formik.errors.JobRole && (
                      <div
                        className="flex items-center p-4 mb-4 text-sm text-red-800 rounded-lg bg-red-50 my-2"
                        role="alert"
                      >
                        <svg
                          className="shrink-0 inline w-4 h-4 me-3"
                          aria-hidden="true"
                          xmlns="http://www.w3.org/2000/svg"
                          fill="currentColor"
                          viewBox="0 0 20 20"
                        >
                          <path d="M10 .5a9.5 9.5 0 1 0 9.5 9.5A9.51 9.51 0 0 0 10 .5ZM9.5 4a1.5 1.5 0 1 1 0 3 1.5 1.5 0 0 1 0-3ZM12 15H8a1 1 0 0 1 0-2h1v-3H8a1 1 0 0 1 0-2h2a1 1 0 0 1 1 1v4h1a1 1 0 0 1 0 2Z" />
                        </svg>
                        <span className="sr-only">Info</span>
                        <div>
                          <span className="font-medium">
                            {formik.errors.JobRole}
                          </span>
                        </div>
                      </div>
                    )}
                  </div>
                  <div className="">
                    <label htmlFor="Gender" className={`${style.label}`}>
                      Gender
                    </label>
                    <select
                      onChange={(e) =>
                        formik.setFieldValue("Gender", Number(e.target.value))
                      }
                      value={formik.values.Gender}
                      onBlur={formik.handleBlur}
                      id="Gender"
                      name="Gender"
                      className={`${style.selectField_sign1}`}
                    >
                      <option value="">Select Gender</option>
                      <option value="0">Male</option>
                      <option value="1">Female</option>
                    </select>
                    {formik.touched.Gender && formik.errors.Gender && (
                      <div
                        className="flex items-center p-4 mb-4 text-sm text-red-800 rounded-lg bg-red-50 my-2"
                        role="alert"
                      >
                        <svg
                          className="shrink-0 inline w-4 h-4 me-3"
                          aria-hidden="true"
                          xmlns="http://www.w3.org/2000/svg"
                          fill="currentColor"
                          viewBox="0 0 20 20"
                        >
                          <path d="M10 .5a9.5 9.5 0 1 0 9.5 9.5A9.51 9.51 0 0 0 10 .5ZM9.5 4a1.5 1.5 0 1 1 0 3 1.5 1.5 0 0 1 0-3ZM12 15H8a1 1 0 0 1 0-2h1v-3H8a1 1 0 0 1 0-2h2a1 1 0 0 1 1 1v4h1a1 1 0 0 1 0 2Z" />
                        </svg>
                        <span className="sr-only">Info</span>
                        <div>
                          <span className="font-medium">
                            {formik.errors.Gender}
                          </span>
                        </div>
                      </div>
                    )}
                  </div>
                </div>
                <div className="flex gap-10 mx-auto justify-center mb-1">
                  <div className="mb-1">
                    <label htmlFor="BirthDate" className={`${style.label}`}>
                      BirthDate
                    </label>
                    <input
                      onChange={formik.handleChange}
                      value={formik.values.BirthDate}
                      onBlur={formik.handleBlur}
                      type="date"
                      id="BirthDate"
                      name="BirthDate"
                      className={`${style.inputField_long}`}
                      placeholder="Enter your BirthDate"
                    />
                    {formik.touched.BirthDate && formik.errors.BirthDate && (
                      <div
                        className="flex items-center p-4 mb-4 text-sm text-red-800 rounded-lg bg-red-50 my-2"
                        role="alert"
                      >
                        <svg
                          className="shrink-0 inline w-4 h-4 me-3"
                          aria-hidden="true"
                          xmlns="http://www.w3.org/2000/svg"
                          fill="currentColor"
                          viewBox="0 0 20 20"
                        >
                          <path d="M10 .5a9.5 9.5 0 1 0 9.5 9.5A9.51 9.51 0 0 0 10 .5ZM9.5 4a1.5 1.5 0 1 1 0 3 1.5 1.5 0 0 1 0-3ZM12 15H8a1 1 0 0 1 0-2h1v-3H8a1 1 0 0 1 0-2h2a1 1 0 0 1 1 1v4h1a1 1 0 0 1 0 2Z" />
                        </svg>
                        <span className="sr-only">Info</span>
                        <div>
                          <span className="font-medium">
                            {formik.errors.BirthDate}
                          </span>
                        </div>
                      </div>
                    )}
                  </div>
                </div>
                <div className="flex gap-10 mx-auto justify-center mb-1">
                  <div className="mb-1">
                    <label htmlFor="PhoneNumber" className={`${style.label}`}>
                      PhoneNumber
                    </label>
                    <input
                      onChange={formik.handleChange}
                      value={formik.values.PhoneNumber}
                      onBlur={formik.handleBlur}
                      type="tel"
                      id="PhoneNumber"
                      name="PhoneNumber"
                      className={`${style.inputField_long}`}
                      placeholder="Enter your PhoneNumber"
                    />
                    {formik.touched.PhoneNumber &&
                      formik.errors.PhoneNumber && (
                        <div
                          className="flex items-center p-4 mb-4 text-sm text-red-800 rounded-lg bg-red-50 my-2"
                          role="alert"
                        >
                          <svg
                            className="shrink-0 inline w-4 h-4 me-3"
                            aria-hidden="true"
                            xmlns="http://www.w3.org/2000/svg"
                            fill="currentColor"
                            viewBox="0 0 20 20"
                          >
                            <path d="M10 .5a9.5 9.5 0 1 0 9.5 9.5A9.51 9.51 0 0 0 10 .5ZM9.5 4a1.5 1.5 0 1 1 0 3 1.5 1.5 0 0 1 0-3ZM12 15H8a1 1 0 0 1 0-2h1v-3H8a1 1 0 0 1 0-2h2a1 1 0 0 1 1 1v4h1a1 1 0 0 1 0 2Z" />
                          </svg>
                          <span className="sr-only">Info</span>
                          <div>
                            <span className="font-medium">
                              {formik.errors.PhoneNumber}
                            </span>
                          </div>
                        </div>
                      )}
                  </div>
                </div>
                <div className="flex sm:flex-col md:flex-row md:gap-10 mx-auto justify-center items-center">
                  <div className="mb-1">
                    <label htmlFor="Password" className={`${style.label}`}>
                      Change Password
                    </label>
                    <input
                      onChange={formik.handleChange}
                      value={formik.values.Password}
                      onBlur={formik.handleBlur}
                      autoComplete="off"
                      type="password"
                      name="Password"
                      id="Password"
                      className="inputField_pass"
                      placeholder="Enter your password"
                    />
                    {formik.touched.Password && formik.errors.Password && (
                      <div
                        className="flex items-center p-4 mb-4 text-sm text-red-800 rounded-lg bg-red-50 my-2"
                        role="alert"
                      >
                        <svg
                          className="shrink-0 inline w-4 h-4 me-3"
                          aria-hidden="true"
                          xmlns="http://www.w3.org/2000/svg"
                          fill="currentColor"
                          viewBox="0 0 20 20"
                        >
                          <path d="M10 .5a9.5 9.5 0 1 0 9.5 9.5A9.51 9.51 0 0 0 10 .5ZM9.5 4a1.5 1.5 0 1 1 0 3 1.5 1.5 0 0 1 0-3ZM12 15H8a1 1 0 0 1 0-2h1v-3H8a1 1 0 0 1 0-2h2a1 1 0 0 1 1 1v4h1a1 1 0 0 1 0 2Z" />
                        </svg>
                        <span className="sr-only">Info</span>
                        <div>
                          <span className="font-medium">
                            {formik.errors.Password}
                          </span>
                        </div>
                      </div>
                    )}
                  </div>
                  <div className="mb-1">
                    <label
                      htmlFor="ConfirmPassword"
                      className={`${style.label}`}
                    >
                      Confirm Password
                    </label>
                    <input
                      onChange={formik.handleChange}
                      value={formik.values.ConfirmPassword}
                      onBlur={formik.handleBlur}
                      type="password"
                      id="ConfirmPassword"
                      name="ConfirmPassword"
                      className="inputField_pass"
                      placeholder="repeat your password"
                    />
                    {formik.touched.ConfirmPassword &&
                      formik.errors.ConfirmPassword && (
                        <div
                          className="flex items-center p-4 mb-4 text-sm text-red-800 rounded-lg bg-red-50 my-2"
                          role="alert"
                        >
                          <svg
                            className="shrink-0 inline w-4 h-4 me-3"
                            aria-hidden="true"
                            xmlns="http://www.w3.org/2000/svg"
                            fill="currentColor"
                            viewBox="0 0 20 20"
                          >
                            <path d="M10 .5a9.5 9.5 0 1 0 9.5 9.5A9.51 9.51 0 0 0 10 .5ZM9.5 4a1.5 1.5 0 1 1 0 3 1.5 1.5 0 0 1 0-3ZM12 15H8a1 1 0 0 1 0-2h1v-3H8a1 1 0 0 1 0-2h2a1 1 0 0 1 1 1v4h1a1 1 0 0 1 0 2Z" />
                          </svg>
                          <span className="sr-only">Info</span>
                          <div>
                            <span className="font-medium">
                              {formik.errors.ConfirmPassword}
                            </span>
                          </div>
                        </div>
                      )}
                  </div>
                </div>
              </div>
              <div>
                <span className="px-5 pt-2 font-bold text-center mb-3">
                  About Me:{" "}
                </span>
                <div className="flex gap-10 mx-auto justify-center mb-1">
                  <div className="mb-1">
                    <label htmlFor="AboutMe" className={`${style.label}`}>
                      Tell us about yourself
                    </label>
                    <textarea
                      onChange={formik.handleChange}
                      value={formik.values.AboutMe}
                      onBlur={formik.handleBlur}
                      id="AboutMe"
                      name="AboutMe"
                      rows="5"
                      className={`${style.inputField_long}`}
                    ></textarea>
                    {formik.touched.AboutMe && formik.errors.AboutMe && (
                      <div
                        className="flex items-center p-4 mb-4 text-sm text-red-800 rounded-lg bg-red-50 my-2"
                        role="alert"
                      >
                        <svg
                          className="shrink-0 inline w-4 h-4 me-3"
                          aria-hidden="true"
                          xmlns="http://www.w3.org/2000/svg"
                          fill="currentColor"
                          viewBox="0 0 20 20"
                        >
                          <path d="M10 .5a9.5 9.5 0 1 0 9.5 9.5A9.51 9.51 0 0 0 10 .5ZM9.5 4a1.5 1.5 0 1 1 0 3 1.5 1.5 0 0 1 0-3ZM12 15H8a1 1 0 0 1 0-2h1v-3H8a1 1 0 0 1 0-2h2a1 1 0 0 1 1 1v4h1a1 1 0 0 1 0 2Z" />
                        </svg>
                        <span className="sr-only">Info</span>
                        <div>
                          <span className="font-medium">
                            {formik.errors.AboutMe}
                          </span>
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              </div>
              <div>
                <span className="px-5 pt-2 font-bold text-center mb-3">
                  Location:{" "}
                </span>

                <div className="flex sm:flex-col md:flex-row md:gap-10 mx-auto justify-center items-center">
                  <div className="mb-1">
                    <label htmlFor="Country" className={`${style.label}`}>
                      Country
                    </label>
                    <select
                      onChange={formik.handleChange}
                      value={formik.values.Country}
                      onBlur={formik.handleBlur}
                      id="Country"
                      name="Country"
                      className={`${style.selectField_sign1}`}
                    >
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
                      <div
                        className="flex items-center p-4 mb-4 text-sm text-red-800 rounded-lg bg-red-50 my-2"
                        role="alert"
                      >
                        <svg
                          className="shrink-0 inline w-4 h-4 me-3"
                          aria-hidden="true"
                          xmlns="http://www.w3.org/2000/svg"
                          fill="currentColor"
                          viewBox="0 0 20 20"
                        >
                          <path d="M10 .5a9.5 9.5 0 1 0 9.5 9.5A9.51 9.51 0 0 0 10 .5ZM9.5 4a1.5 1.5 0 1 1 0 3 1.5 1.5 0 0 1 0-3ZM12 15H8a1 1 0 0 1 0-2h1v-3H8a1 1 0 0 1 0-2h2a1 1 0 0 1 1 1v4h1a1 1 0 0 1 0 2Z" />
                        </svg>
                        <span className="sr-only">Info</span>
                        <div>
                          <span className="font-medium">
                            {formik.errors.Country}
                          </span>
                        </div>
                      </div>
                    )}
                  </div>
                  <div className="mb-1">
                    <label htmlFor="City" className={`${style.label}`}>
                      City
                    </label>
                    <input
                      onChange={formik.handleChange}
                      value={formik.values.City}
                      onBlur={formik.handleBlur}
                      type="text"
                      id="City"
                      name="City"
                      className={`${style.inputField_pass}`}
                      placeholder="Enter your City"
                    />
                    {formik.touched.City && formik.errors.City && (
                      <div
                        className="flex items-center p-4 mb-4 text-sm text-red-800 rounded-lg bg-red-50 my-2"
                        role="alert"
                      >
                        <svg
                          className="shrink-0 inline w-4 h-4 me-3"
                          aria-hidden="true"
                          xmlns="http://www.w3.org/2000/svg"
                          fill="currentColor"
                          viewBox="0 0 20 20"
                        >
                          <path d="M10 .5a9.5 9.5 0 1 0 9.5 9.5A9.51 9.51 0 0 0 10 .5ZM9.5 4a1.5 1.5 0 1 1 0 3 1.5 1.5 0 0 1 0-3ZM12 15H8a1 1 0 0 1 0-2h1v-3H8a1 1 0 0 1 0-2h2a1 1 0 0 1 1 1v4h1a1 1 0 0 1 0 2Z" />
                        </svg>
                        <span className="sr-only">Info</span>
                        <div>
                          <span className="font-medium">
                            {formik.errors.City}
                          </span>
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              </div>

              <div>
                <span className="px-5 pt-2 font-bold text-center mb-3">
                  Add Experience:{" "}
                </span>
                {formik.values.Experiences?.map((experience, index) => (
                  <div
                    key={index}
                    className="mb-5 border p-4 rounded-md shadow-sm relative"
                  >
                    <div className="flex sm:flex-col md:flex-row md:gap-10 mx-auto justify-center items-center mb-1">
                      <div className="mb-1">
                        <label
                          htmlFor={`experienceName-${index}`}
                          className={`${style.label}`}
                        >
                          Experience Name
                        </label>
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
                      </div>

                      <div className="mb-1">
                        <label
                          htmlFor={`experienceTitle-${index}`}
                          className={`${style.label}`}
                        >
                          Experience Title
                        </label>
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
                      </div>
                    </div>

                    <div className="flex sm:flex-col md:flex-row md:gap-10 mx-auto justify-center items-center mb-1">
                      <div className="mb-1">
                        <label
                          htmlFor={`ExperiencestartDate-${index}`}
                          className={`${style.label}`}
                        >
                          Start Date
                        </label>
                        <input
                          onChange={formik.handleChange}
                          value={experience.ExperiencestartDate}
                          onBlur={formik.handleBlur}
                          type="date"
                          id={`ExperiencestartDate-${index}`}
                          name={`Experiences[${index}].ExperiencestartDate`}
                          className={`${style.inputField_pass}`}
                        />
                        {formik.touched.Experiences?.[index]
                          ?.ExperiencestartDate &&
                          formik.errors.Experiences?.[index]
                            ?.ExperiencestartDate && (
                            <div className="text-red-600 text-sm mt-1">
                              {
                                formik.errors.Experiences[index]
                                  .ExperiencestartDate
                              }
                            </div>
                          )}
                      </div>

                      <div className="mb-1">
                        <label
                          htmlFor={`experienceEndDate-${index}`}
                          className={`${style.label}`}
                        >
                          End Date
                        </label>
                        <input
                          onChange={formik.handleChange}
                          value={experience.experienceEndDate}
                          onBlur={formik.handleBlur}
                          type="date"
                          id={`experienceEndDate-${index}`}
                          name={`Experiences[${index}].experienceEndDate`}
                          className={`${style.inputField_pass}`}
                        />
                        {formik.touched.Experiences?.[index]
                          ?.experienceEndDate &&
                          formik.errors.Experiences?.[index]
                            ?.experienceEndDate && (
                            <div className="text-red-600 text-sm mt-1">
                              {
                                formik.errors.Experiences[index]
                                  .experienceEndDate
                              }
                            </div>
                          )}
                      </div>
                    </div>

                    <div className="text-center mt-3">
                      <button
                        type="button"
                        onClick={() => removeExperience(index)}
                        className="text-red-600 hover:text-red-800 font-semibold"
                      >
                        Remove
                      </button>
                    </div>
                  </div>
                ))}

                <div className="flex justify-center items-center">
                  <button
                    type="button"
                    onClick={addExperience}
                    className={`${style.edit_btn} sm:mt-4`}
                  >
                    Add Experience
                  </button>
                </div>
              </div>
              <div>
                <span className="px-5 pt-2 font-bold text-center mb-3">
                  Skills:{" "}
                </span>
                <div className="flex justify-center flex-wrap gap-10">
                  {formik.values.Skills?.map((skill, index) => (
                    <div key={index} className="">
                      <label
                        htmlFor={`skill-${index}`}
                        className={`${style.label}`}
                      >
                        Skill {index + 1}
                      </label>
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
                      {formik.touched.Skills?.[index] &&
                        formik.errors.Skills?.[index] && (
                          <div
                            className="flex items-center p-4 mb-4 text-sm text-red-800 rounded-lg bg-red-50 my-2"
                            role="alert"
                          >
                            <svg
                              className="shrink-0 inline w-4 h-4 me-3"
                              aria-hidden="true"
                              xmlns="http://www.w3.org/2000/svg"
                              fill="currentColor"
                              viewBox="0 0 20 20"
                            >
                              <path d="M10 .5a9.5 9.5 0 1 0 9.5 9.5A9.51 9.51 0 0 0 10 .5ZM9.5 4a1.5 1.5 0 1 1 0 3 1.5 1.5 0 0 1 0-3ZM12 15H8a1 1 0 0 1 0-2h1v-3H8a1 1 0 0 1 0-2h2a1 1 0 0 1 1 1v4h1a1 1 0 0 1 0 2Z" />
                            </svg>
                            <span className="sr-only">Info</span>
                            <div>
                              <span className="font-medium">
                                {formik.errors.Skills[index]}
                              </span>
                            </div>
                          </div>
                        )}
                    </div>
                  ))}
                </div>
                <div className="flex justify-center items-center">
                  {" "}
                  <button
                    type="button"
                    onClick={addSkill}
                    className={`${style.edit_btn} sm:mt-4`}
                  >
                    Add Skill
                  </button>
                </div>
              </div>

              <div>
                <span className="px-5 pt-2 font-bold text-center mb-3">
                  Expertise:{" "}
                </span>
                <div className="flex gap-10 mx-auto justify-center mb-1">
                  <div className="flex flex-col space-y-2 mb-1">
                    <label htmlFor="Language" className={`${style.label}`}>
                      Language
                    </label>
                    <select
                      onChange={formik.handleChange}
                      value={formik.values.Language}
                      onBlur={formik.handleBlur}
                      id="Language"
                      name="Language"
                      className={`${style.selectField_lang}`}
                    >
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
                      <div
                        className="flex items-center p-4 mb-4 text-sm text-red-800 rounded-lg bg-red-50 my-2"
                        role="alert"
                      >
                        <svg
                          className="shrink-0 inline w-4 h-4 me-3"
                          aria-hidden="true"
                          xmlns="http://www.w3.org/2000/svg"
                          fill="currentColor"
                          viewBox="0 0 20 20"
                        >
                          <path d="M10 .5a9.5 9.5 0 1 0 9.5 9.5A9.51 9.51 0 0 0 10 .5ZM9.5 4a1.5 1.5 0 1 1 0 3 1.5 1.5 0 0 1 0-3ZM12 15H8a1 1 0 0 1 0-2h1v-3H8a1 1 0 0 1 0-2h2a1 1 0 0 1 1 1v4h1a1 1 0 0 1 0 2Z" />
                        </svg>
                        <span className="sr-only">Info</span>
                        <div>
                          <span className="font-medium">
                            {formik.errors.Language}
                          </span>
                        </div>
                      </div>
                    )}
                  </div>
                </div>

                <div className="flex sm:flex-col md:flex-row md:gap-10 mx-auto justify-center items-center mb-1">
                  <div className="mb-1">
                    <label htmlFor="linkedIn" className={`${style.label}`}>
                      linkedIn
                    </label>
                    <input
                      onChange={formik.handleChange}
                      value={formik.values.linkedIn}
                      onBlur={formik.handleBlur}
                      type="text"
                      id="linkedIn"
                      name="linkedIn"
                      className={`${style.inputField_pass}`}
                      placeholder="Enter your linkedIn"
                    />
                    {formik.touched.linkedIn && formik.errors.linkedIn && (
                      <div
                        className="flex items-center p-4 mb-4 text-sm text-red-800 rounded-lg bg-red-50 my-2"
                        role="alert"
                      >
                        <svg
                          className="shrink-0 inline w-4 h-4 me-3"
                          aria-hidden="true"
                          xmlns="http://www.w3.org/2000/svg"
                          fill="currentColor"
                          viewBox="0 0 20 20"
                        >
                          <path d="M10 .5a9.5 9.5 0 1 0 9.5 9.5A9.51 9.51 0 0 0 10 .5ZM9.5 4a1.5 1.5 0 1 1 0 3 1.5 1.5 0 0 1 0-3ZM12 15H8a1 1 0 0 1 0-2h1v-3H8a1 1 0 0 1 0-2h2a1 1 0 0 1 1 1v4h1a1 1 0 0 1 0 2Z" />
                        </svg>
                        <span className="sr-only">Info</span>
                        <div>
                          <span className="font-medium">
                            {formik.errors.linkedIn}
                          </span>
                        </div>
                      </div>
                    )}
                  </div>

                  <div className="mb-1">
                    <label htmlFor="Github" className={`${style.label}`}>
                      Github
                    </label>
                    <input
                      onChange={formik.handleChange}
                      value={formik.values.Github}
                      onBlur={formik.handleBlur}
                      type="text"
                      id="Github"
                      name="Github"
                      className={`${style.inputField_pass}`}
                      placeholder="Enter your Github"
                    />
                    {formik.touched.Github && formik.errors.Github && (
                      <div
                        className="flex items-center p-4 mb-4 text-sm text-red-800 rounded-lg bg-red-50 my-2"
                        role="alert"
                      >
                        <svg
                          className="shrink-0 inline w-4 h-4 me-3"
                          aria-hidden="true"
                          xmlns="http://www.w3.org/2000/svg"
                          fill="currentColor"
                          viewBox="0 0 20 20"
                        >
                          <path d="M10 .5a9.5 9.5 0 1 0 9.5 9.5A9.51 9.51 0 0 0 10 .5ZM9.5 4a1.5 1.5 0 1 1 0 3 1.5 1.5 0 0 1 0-3ZM12 15H8a1 1 0 0 1 0-2h1v-3H8a1 1 0 0 1 0-2h2a1 1 0 0 1 1 1v4h1a1 1 0 0 1 0 2Z" />
                        </svg>
                        <span className="sr-only">Info</span>
                        <div>
                          <span className="font-medium">
                            {formik.errors.Github}
                          </span>
                        </div>
                      </div>
                    )}
                  </div>
                </div>
                <div className="flex sm:flex-col md:flex-row md:gap-10 mx-auto justify-center items-center mb-1">
                  <div className="mb-1">
                    <label htmlFor="Protofilo" className={`${style.label}`}>
                      Protofilo
                    </label>
                    <input
                      onChange={formik.handleChange}
                      value={formik.values.Protofilo}
                      onBlur={formik.handleBlur}
                      type="text"
                      id="Protofilo"
                      name="Protofilo"
                      className={`${style.inputField_pass}`}
                      placeholder="Enter your Protofilo"
                    />
                    {formik.touched.Protofilo && formik.errors.Protofilo && (
                      <div
                        className="flex items-center p-4 mb-4 text-sm text-red-800 rounded-lg bg-red-50 my-2"
                        role="alert"
                      >
                        <svg
                          className="shrink-0 inline w-4 h-4 me-3"
                          aria-hidden="true"
                          xmlns="http://www.w3.org/2000/svg"
                          fill="currentColor"
                          viewBox="0 0 20 20"
                        >
                          <path d="M10 .5a9.5 9.5 0 1 0 9.5 9.5A9.51 9.51 0 0 0 10 .5ZM9.5 4a1.5 1.5 0 1 1 0 3 1.5 1.5 0 0 1 0-3ZM12 15H8a1 1 0 0 1 0-2h1v-3H8a1 1 0 0 1 0-2h2a1 1 0 0 1 1 1v4h1a1 1 0 0 1 0 2Z" />
                        </svg>
                        <span className="sr-only">Info</span>
                        <div>
                          <span className="font-medium">
                            {formik.errors.Protofilo}
                          </span>
                        </div>
                      </div>
                    )}
                  </div>

                  <div className="mb-1">
                    <label htmlFor="CVFile" className={`${style.label}`}>
                      Upload CV
                    </label>
                    <input
                      type="file"
                      id="CVFile"
                      name="CVFile"
                      accept=".pdf"
                      className={`${style.inputField_pass}`}
                      onChange={handleCVUpload}
                      onBlur={formik.handleBlur}
                    />

                    {(formik.values.CVFile || formik.values.CVFileName) && (
                      <div className="mt-2 flex items-center space-x-3">
                        <span className="text-gray-700">
                          {formik.values.CVFile
                            ? formik.values.CVFile.name
                            : formik.values.CVFileName}
                        </span>
                        <button
                          type="button"
                          className="text-red-600 hover:underline"
                          onClick={() => {
                            formik.setFieldValue("CVFile", null);
                            formik.setFieldValue("CVFileName", "");
                          }}
                        >
                          Remove
                        </button>
                      </div>
                    )}
                  </div>
                </div>
              </div>
              <div className="my-10 flex justify-center items-center sm:flex-col md:flex-row">
                <button
                  type="button"
                  onClick={handleCancel}
                  className={`${style.edit_btn} sm:mt-4 md:me-4`}
                >
                  Cancel
                </button>
                <button type="submit" className={`${style.edit_btn} sm:mt-4 `}>
                  Save Changes
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </>
  );
}
