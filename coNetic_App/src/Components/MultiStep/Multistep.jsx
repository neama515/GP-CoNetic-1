import React, { useState, useEffect } from 'react';
import { Label, TextInput,Textarea,Radio ,Datepicker} from "flowbite-react";
import VerifyCode from '../../Pages/VerifyCode/VerifyCode';

export default function Multistep() {
  const [step, setStep] = useState(1); // 1, 2, 3, 'complete'

  const [skill, setSkill] = useState('');
const [skills, setSkills] = useState([]);
const [jobTitle, setJobTitle] = useState('');
const [jobRole, setJobRole] = useState('');
const [jobDescription, setJobDescription] = useState('');
const [verificationCode, setVerificationCode] = useState('');
const [codeError, setCodeError] = useState('');
const [sendingCode, setSendingCode] = useState(false);
const [codeMessage, setCodeMessage] = useState('');

const [createdJobId, setCreatedJobId] = useState(null); 



const handleFileChange = (event) => {
    const file = event.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (e) => {
        setImage(e.target.result);
      };
      reader.readAsDataURL(file);
    }
  };

  const progressWidth = step === 'complete' ? 100 : (step / 3) * 100;
  const token = localStorage.getItem("token");
  const handleVerifyAndSubmit = async () => {
    if (verificationCode.trim() === '') {
      setCodeError('Verification code is required');
      return;
    }
  
    try {
     
      const verifyRes = await fetch('http://localhost:5017/api/Job/VerifyCode', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({ code: verificationCode.trim() })
      });
  
      if (!verifyRes.ok) {
        const errText = await verifyRes.text();
        setCodeError(`Invalid verification code: ${errText}`);
        return;
      }
  
      // ✅ Step 2: Submit the job after successful verification
      const payload = {
        jobTitle: jobTitle.trim(),
        role: jobRole.trim(),
        jobDescription: jobDescription.trim(),
        skills,
      };
  
      const response = await fetch('http://localhost:5017/api/Job/CreateJob', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify(payload),
      });
  
      if (response.ok) {
  const result = await response.json();
  console.log(' Job created:', result);

  // ✅ Store jobId in localStorage
  localStorage.setItem('createdJobId', result.id);

  setStep('complete');

      } else {
        const errorText = await response.text();
        alert(` Job creation failed: ${errorText}`);
      }
    } catch (err) {
      console.error(" Network error:", err);
      alert('Something went wrong during verification or job creation.');
    }
  };
  
  const handleSendCode = async () => {
    setSendingCode(true);
    setCodeMessage('');
  
    try {
      const response = await fetch('http://localhost:5017/api/Job/SendVerificationCode', {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${token}`,
        },
      });
  
      if (response.ok) {
        setCodeMessage('Verification code has been sent!');
      } else {
        const text = await response.text();
        setCodeMessage(` Failed to send code: ${text}`);
      }
    } catch (error) {
      console.error("Error sending code:", error);
      setCodeMessage(' Network error while sending verification code.');
    } finally {
      setSendingCode(false);
    }
  };
  
  
  
  return (
    <>
       <div className="bg-gray-100">
        <div className="max-w-3xl mx-auto px-4 py-10">
          {step === 'complete' && (
            <div className="bg-white rounded-lg p-10 flex items-center shadow justify-center">
              <div>
                <svg className="mb-4 h-20 w-20 text-green-500 mx-auto" viewBox="0 0 20 20" fill="currentColor">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                </svg>
                <h2 className="text-2xl font-bold text-gray-800 mb-2 text-center">🎉 Job Posted Successfully</h2>
  <p className="text-gray-600 text-center max-w-lg mb-6">
    Thank you for posting your job opportunity. Below is a summary of your posting:
  </p>

  <div className="text-left text-gray-700 w-full max-w-md space-y-2">
    <p><span className="font-semibold"> Job Title:</span> {jobTitle}</p>
    <p><span className="font-semibold">Job Role:</span> {jobRole}</p>
    <p><span className="font-semibold"> Description:</span> {jobDescription}</p>
    <p><span className="font-semibold"> Required Skills:</span> {skills.join(', ') || 'N/A'}</p>
  </div>
                <button
                  onClick={() => setStep(1)}
                  className="w-40 block mx-auto focus:outline-none py-2 px-5 rounded-lg shadow-sm text-center text-gray-600 bg-white hover:bg-gray-100 font-medium border"
                >
                  Back to home
                </button>
              </div>
            </div>
          )}

          {step !== 'complete' && (
            <>
              {/* Top Navigation */}
              <div className="border-b-2">
                <div className="uppercase tracking-wide text-xs font-bold text-gray-500 mb-1 leading-tight" >
                  Step {step} of 3
                </div>
                <div className="flex flex-col md:flex-row md:items-center md:justify-between">
                  <div className="flex-1">
                    {step === 1 && <div className="text-lg font-bold text-gray-700 leading-tight">Job Details</div>}
                    {step === 2 && <div className="text-lg font-bold text-gray-700 leading-tight">Additional Details</div>}
                    {step === 3 && <div className="text-lg font-bold text-gray-700 leading-tight">Finalize</div>}
                  </div>
                  <div className="flex items-center md:w-64">
                    <div className="w-full bg-white rounded-full mr-2">
                      <div
                        className="rounded-full bg-green-500 text-xs leading-none h-2 text-center text-white"
                        style={{ width: `${progressWidth}%` }}
                      ></div>
                    </div>
                    <div className="text-xs w-10 text-gray-600">{Math.round(progressWidth)}%</div>
                  </div>
                </div>
              </div>
              {/* /Top Navigation */}

              {/* Step Content */}
              <div className="py-10">
                {step === 1 && (
                  <div>
                    <div className="mb-5">
                    <div>
        <div className="mt-2 block">
          <Label htmlFor="job-title" color="gray">
            Job Title
          </Label>
        </div>
        <TextInput
  id="job-title"
  placeholder="Enter your job title..."
  required
  color="gray"
  value={jobTitle}
  onChange={(e) => setJobTitle(e.target.value)}
/>
      </div> 
                    <div>
        <div className=" mt-2 block">
          <Label htmlFor="job-role" color="gray">
            Job Role
          </Label>
        </div>
        <TextInput
  id="job-role"
  placeholder="Enter your job role..."
  required
  color="gray"
  value={jobRole}
  onChange={(e) => setJobRole(e.target.value)}
/>
      </div> 

      <div className="max-w-md">
      <div className="mb-2 mt-2 block">
        <Label htmlFor="job-description">Job Description</Label>
      </div>
      <Textarea
  id="job-description"
  placeholder="Enter your job description..."
  required
  rows={4}
  value={jobDescription}
  onChange={(e) => setJobDescription(e.target.value)}
/>
    </div>
                    </div>
            
                  </div>
                )}

{step === 2 && (
  <div>
    <div className="mt-2 block">
    <Label htmlFor="skills" color="Skills">Skills</Label>


      {/* Input for entering skills */}
      <TextInput
        type="text"
        id="Skills"
        placeholder="Enter your skills and press Enter..."
        value={skill}
        onChange={(e) => setSkill(e.target.value)}
        onKeyDown={(e) => {
          if (e.key === 'Enter' && skill.trim() !== '') {
            e.preventDefault();
            if (!skills.includes(skill.trim())) {
              setSkills([...skills, skill.trim()]);
              setSkill('');
            }
          }
        }}
      />
       </div> 

      {/* Display entered skills */}
      <div className="mt-3 flex flex-wrap gap-2">
        {skills.map((s, index) => (
          <span
            key={index}
            className="bg-[#87C2D4] text-white px-3 py-1 rounded-full text-sm"
          >
            {s}
          </span>
        ))}
      </div>
    </div>

)}

{step === 3 && (
  <div className="mt-6 max-w-md space-y-4">
    <div>
      <Label htmlFor="verification-code" color="gray">Verification Code</Label>
      <TextInput
        id="verification-code"
        placeholder="Enter verification code"
        value={verificationCode}
        onChange={(e) => {
          setVerificationCode(e.target.value);
          setCodeError('');
        }}
        color={codeError ? 'failure' : 'gray'}
        helperText={codeError && <span className="text-red-600 text-sm">{codeError}</span>}
      />
    </div>

    <button
      onClick={handleSendCode}
      disabled={sendingCode}
      className="w-40 py-2 px-4 rounded-md bg-[#87C2D4] text-white hover:bg-[#93cee0] font-medium disabled:opacity-50"
    >
      {sendingCode ? "Sending..." : "Send Code"}
    </button>

    {codeMessage && (
      <p className="text-sm text-green-600">{codeMessage}</p>
    )}
  </div>
)}


              </div>
              {/* / Step Content */}
            </>
          )}
        </div>

        {/* Bottom Navigation */}
        {step !== 'complete' && (
          <div className="fixed bottom-0 left-0 right-0 py-5 bg-white shadow-md">
            <div className="max-w-3xl mx-auto px-4">
              <div className="flex justify-between">
                <div className="w-1/2">
                  {step > 1 && (
                    <button
                      onClick={() => setStep(step - 1)}
                      className="w-32 focus:outline-none py-2 px-5 rounded-lg shadow-sm text-center text-gray-600 bg-white hover:bg-gray-100 font-medium border"
                    >
                      Previous
                    </button>
                  )}
                </div>
                <div className="w-1/2 text-right">
                  {step < 3 && (
                    <button
                      onClick={() => setStep(step + 1)}
                      className="w-32 focus:outline-none border border-transparent py-2 px-5 rounded-lg shadow-sm text-center text-white bg-[#87C2D4] hover:bg-[#93cee0] font-medium"
                    >
                      Next
                    </button>
                  )}
                  {step === 3 && (
                    <button
                    onClick={handleVerifyAndSubmit}
                    className="w-32 focus:outline-none border border-transparent py-2 px-5 rounded-lg shadow-sm text-center text-white bg-[#87C2D4] hover:bg-[#93cee0] font-medium"
                  >
                    Complete
                  </button>
                  )}
                </div>
              </div>
            </div>
          </div>
        )}
        {/* / Bottom Navigation */}
      </div>
    </>
  );
}
