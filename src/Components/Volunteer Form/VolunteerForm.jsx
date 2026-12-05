import { useState } from "react";
import VolunteerCon from "../Volunteer Form/VolunteerCon";
import "./VolunteerForm.css";
// Gianna - import Supabase client
import supabase from "../../SupabaseClient";

const API_URL = import.meta.env.VITE_API_URL || "http://localhost:3000";

const VOLUNTEER_FORM_TERMS = [
  "I. STATUS AS A VOLUNTEER. I have voluntarily agreed to assist with School Street Food Pantry at First United Methodist Church. I understand as a volunteer that I will not be paid for my services, that I will not be covered by any medical or other insurance coverage and that I will not be eligible for any Worker’s Compensation benefits in connection with my service.",
  "II. RELEASE AND WAIVER OF LIABILITY AND HOLD HARMLESS. I hereby generally and forever release and discharge, and agree not to sue the food pantry, the church, its officers, employees agents, students, volunteers and suppliers, from and against any and all manner of claims, causes of action, or liability which I may have now or at anytime in the future which may arise out of or relate to any injury, loss, damage, or harm of any kind which may result or may happen to me while I am volunteering with the food pantry, including injury, loss, damage or harm which may result from the negligence of the church, its officers, employees, agents, students, volunteers and/or suppliers. I further agree to indemnify, defend, protect, and hold harmless the food pantry, church, its officers, employees, agents, students, volunteers, and/or suppliers, from and against any and all manner of claims, causes of action, or liability, arising out of or relating to any accident, injury, illness, or damage, including death, to me which may occur during my voluntary participation in the food pantry.",
  "III. CONFIDENTIALITY. As a volunteer of the School Street Food Pantry at First United Methodist Church, I agree to maintain the privacy and confidentiality of any and all personal information of users. I recognize the value and sensitivity of confidential information, and I agree not to copy, discuss, or otherwise disclose any participant information to anyone who does not have official responsibilities regarding that information of the food pantry. I agree to keep all participant information completely confidential for an indefinite period of time, even after I am no longer volunteering with the food pantry. I understand that failure to comply with this policy may result in my immediate dismissal as a volunteer.",
  "I HAVE CAREFULLY READ THIS RELEASE AND WAIVER OF LIABILITY AND FULLY UNDERSTAND ITS CONTENTS. I ACKNOWLEDGE AND AGREE THAT THIS RELEASE AND WAIVER OF LIABILITY SHALL BE BINDING UPON MY SURVIVORS, HEIRS, SUCCESSORS, AND ASSIGNS. I AM AWARE THAT THIS RELEASE AND MY WAIVER OF LIABILITY IS A RELEASE OF LIABILITY, INCLUDING BUT NOT LIMITED TO, LIABILITY FOR NEGLIGENCE, AND AN INDEMNIFICATION AGREEMENT, AND I SIGN IT OF MY OWN FREE WILL.",
  "I am over the age of eighteen (18) years and I am competent to sign this Volunteer Agreement.  I certify by placing my name in this box I consent to electronically signing.",
];

// Gianna - removed onSubmit so it always uses the backend request, added onContinue
export default function VolunteerForm({ header, onContinue }) {
  const [agree, setAgree] = useState(false);
  const [name, setName] = useState("");
  const [error, setError] = useState({});
  const [status, setStatus] = useState("idle");

  const handleSubmit = async (e) => {
  e.preventDefault();
  if (status === "submitting") return;

  const signedName = name.trim();
  const nextErrors = {};
//Validating the checkbox input to ensure the user has agreed to the terms and conditions before submitting  the form.
  if (!agree) {
    nextErrors.agree = "You must agree to the terms and conditions.";
  }
//Validating the name input to ensure it is not empty and that it does not exceed 100 characters.
//Also validating that the name input only contains letter and spaces and does not contain any special characters or numbers.
  if (!signedName) {
    nextErrors.name = "Please provide your name.";
  } else if (signedName.length > 100) {
    nextErrors.name = "Your name must be 100 characters or fewer.";
  } else if (!/^[A-Za-z ]+$/.test(signedName)) {
    nextErrors.name = "Please enter letters only, no numbers or symbols .";
  }

  setError(nextErrors);
  if (Object.keys(nextErrors).length) return;

  setStatus("submitting");

  try {
    // Get the token for the currently logged-in user.
    const { data, error: sessionError } =
      await supabase.auth.getSession();

    if (sessionError) {
      throw new Error("Unable to check your login. Please try again.");
    }

    const token = data.session?.access_token;

    if (!token) {
      throw new Error("Please log in before registering as a volunteer.");
    }

    const res = await fetch(`${API_URL}/volunteer`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({
        signedname: signedName,
        agree,
      }),
    });

    // Show success only when the backend accepts the registration.
    if (!res.ok) {
      if (res.status === 401) {
        throw new Error("Your login could not be verified. Please log in again.");
      }

      if (res.status === 409) {
        throw new Error("You already have a volunteer account.");
      }

      if (res.status === 400) {
        throw new Error("Please check your name and agreement, then try again.");
      }

      throw new Error(
        "We couldn't complete your registration. Please try again."
      );
    }

    setStatus("submitted");
  } catch (err) {
    setError((current) => ({
      ...current,
      submit:
        err instanceof TypeError
          ? "Unable to reach the server. Check your connection and try again."
          : err.message || "Unable to submit your form. Please try again.",
    }));
    setStatus("error");
  }
};

  //If the form submits successfully, the page will render a confirmation page.
  // Gianna - keep the screen until the user continues
  if(status === "submitted") return <VolunteerCon onContinue={onContinue} />;
  return (
    <form className="volunteer-form" onSubmit={handleSubmit} noValidate>
      {header && <header className="volunteer-form-header">{header}</header>}
        <div className="volunteer-body">
          <h1 className="volunteer-title">Volunteer Form</h1>
          <div
            className="volunteer-text-scroll"
            tabIndex={0}
            role="region"
            aria-label="Volunteer Form Terms and Conditions"
          >
            {VOLUNTEER_FORM_TERMS.slice(0, 4).map((term, index) => (
              <p key={index}>{term}</p>
            ))}
          </div>
          <label className="volunteer-agree">
            <input
              type="checkbox"
              checked={agree}
              onChange={(e) => {
                setAgree(e.target.checked);
                setError((current) => ({ ...current, agree: undefined }));
              }}
              aria-invalid={!!error.agree}
            />
            <span>{VOLUNTEER_FORM_TERMS[4]}</span>
          </label>
          {error.agree && (
            <p className="volunteer-error" role="alert">
              {error.agree}
            </p>
          )}
          <input
            className="volunteer-name"
            type="text"
            value={name}
            onChange={(e) => {
              setName(e.target.value);
              setError((current) => ({ ...current, name: undefined }));
            }}
            placeholder="Please provide your name here..."
            autoComplete="name"
            aria-invalid={!!error.name}
          />
          {error.name && (
            <p className="volunteer-error" role="alert">
              {error.name}
            </p>
          )}
          {status === "error" && error.submit && (
            <p className="volunteer-error" role="alert">
              {error.submit}
            </p>
          )}
          <button
            className="volunteer-submit"
            type="submit"
            disabled={status === "submitting"}
          >
            {status === "submitting" ? "Submitting..." : "Submit"}
          </button>
        </div>
        </form>
      );
    }