// ready for test 1
import { useState } from "react";
import GeneralAccCon from "./GeneralAccCon.jsx";
import "./GeneralAccount.css";
import axios from "axios";
import { Link } from "react-router-dom";

const FIELD_ID = {
  firstName: "firstNameInput",
  lastName: "lastNameInput",
  email: "emailInput",
  phone: "phoneNumberInput",
  contactMethod: "preferredSelection",
  password: "passwordInput",
  verifyPassword: "verifyPasswordInput",
};
//Constant variable for the contact methods the user can choose from
const CONTACT_METH = [
  { value: "email", label: "Email" },
  { value: "phone", label: "Phone Number" },
];
//Constant variable (PASS_REQ) that holds the password requirments lable and validates that
// the users password is 10 characters minimum.
const PASS_REQ = [
  {
    id: "length",
    label: "Contain 10 characters minimum",
    test: (v) => v.length >= 10 && v.length <= 64,
  },
  //Validates that the password contains uppercase and lowercase letters utilizing regex for validation.
  {
    id: "case",
    label: "Contain uppercase and lowercase letters",
    test: (v) => /[a-z]/.test(v) && /[A-Z]/.test(v),
  },

  //Validates that the password containsat least one special character utilizing regex for validation.
  {
    id: "special",
    label: "Contain at least 1 special character (e.g. $ ! @ #)",
    test: (v) => /[^A-Za-z0-9\s]/.test(v),
  },

  //Validates that the password contains at least one number utilizing regex for validation.
  {
    id: "num",
    label: "Contain at least 1 number",
    test: (v) => /\d/.test(v),
  },
];

//Constant declared variables for the information we are collecting for the signup form.
function GeneralAccount() {
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [phoneNum, setPhoneNum] = useState("");
  const [contactMeth, setContactMeth] = useState("");
  const [password, setPassword] = useState("");
  const [verifyPass, setVerifyPass] = useState("");
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  //Costant declared variable for the phone number digits we are collecting utilizing regex.
  const phoneDigits = phoneNum.replace(/\D/g, "", "-");

  const validate = () => {
    const newErrors = {};
    //Validating if a user inputs a first and last name, if the user did not input a first and last name an error is thrown.
    if (!firstName.trim() || !lastName.trim()) {
      newErrors.name = "Please enter your first and last name.";
    }
    //Validating if a user inputs anything in the name field that is not a uppercase or lowercase letter, an error is thrown
    //anything that is not a letter will not be accepted in the name field.
    else if (!/^[a-zA-Z]+$/.test(firstName.trim()) || !/^[a-zA-Z]+$/.test(lastName.trim())
    ) {
      newErrors.name = "Please enter a valid first and last name.";
    }
    //Validating that the usee is only inputting a maximum of 25 characters in the first and last name field, 
    // if the user inputs more than 25 characters an error is thrown.
    if (firstName.trim().length > 25 || lastName.trim().length > 25) {
      newErrors.name = "Please enter a valid first and last name.";
    }
  
    //Validating the email input to ensure that inputing an email with a "@" and "." symbol.
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      newErrors.email = "Please enter a valid email address.";
    }
    //If a user decides to have phone number as a preference of contact method, this checks that the customer
    // inputs a phone number before they create a account since they chose phone number as a contact method.
    if (contactMeth === "phone" && !phoneDigits) {
      newErrors.phone =
        "Please provide a phone number if you prefer this form of contact.";

      //This validates if the phoneNum (the variable for the phone number field) is 10 numbers long (e.g. 6305678901).
      //If it is less than 10 or more than 10, an error message will display telling you to input a valid phone number.
    } else if (phoneDigits && phoneDigits.length !== 10) {
      newErrors.phone = "Please enter a valid phone number";

      //This validates if the phoneDigits variable matches the phoneNum variable that utilizes regex to ensure that the user inputs a valid phone number (NO () or - are allowed). 
      // If the phoneDigits variable does not match the phoneNum variable, an error is thrown stating that the user needs to input a valid phone number.
    } else if (phoneDigits !== phoneNum) {
      newErrors.phone = "Please enter a valid phone number ";
    }
    //This validates that if the password does not meet all requirements, an error would be thrown
    //stating the password needs to have all requirements.
    if (!PASS_REQ.every((rule) => rule.test(password))) {
      newErrors.password = "Your password does not meet all requirements.";
    }
    //Validating that the password (variable: password) matches the password in the verify password field (verifyPass)
    // If the passwords do not match then the user needs to re-input the password in the verify password field so they match.
    if (password !== verifyPass) {
      newErrors.verifyPass = "Passwords do not match.";
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;
    if (isSubmitting) return;

    const payload = {
      [FIELD_ID.firstName]: firstName.trim(),
      [FIELD_ID.lastName]: lastName.trim(),
      [FIELD_ID.email]: email.trim(),
      [FIELD_ID.phone]: phoneNum.trim(),
      [FIELD_ID.contactMethod]: contactMeth,
      [FIELD_ID.password]: password,
      [FIELD_ID.verifyPassword]: verifyPass,
    };

    setIsSubmitting(true);
    try {
      const { [FIELD_ID.password]: _password, ...safeToLog } = payload;
      console.log(safeToLog);
      await axios.post("/api/accounts", payload);
      setSubmitted(true);
    } catch (error) {
      // Gianna - read the backends HTTP status and message and save them in variables
      const status = error.response?.status;
      const message = error.response?.data;

      // Gianna - if the error is a 400 or 409 (and the message is a string) set the form error to the message
      if (
        (status === 400 || status === 409) &&
        typeof message === "string" &&
        message.trim()
      ) {
        setErrors({ form: message });
      } // Gianna - if the error is not a 400 or 409, (or if the message is not a string) set a generic error message
      else {
        setErrors({
          form: "Unable to create account. Please try again.",
        });
      }
    } finally {
      //if (error.response?.status === 409) {
      //setErrors({
      // email: "An account with this email already exists. Please try logging in instead.",
      // });
      //} else {
      //setErrors({ form: "Something went wrong. Please try again." });
      //}
      //}
      // Gianna - reset the submit button
      setIsSubmitting(false);
    }
  };

  const header = (
    <header className="signup-header">
      <h1> Sign Up </h1>
      <p className="signup-required-note">
        All fields marked with an asterisk(*) are required
      </p>
       <p className="signup-login">
          Already have an account?{" "}
          <Link className="signup-link" to="/login">
            Log in 
          </Link>
        </p>
    </header>
  );

  if (submitted) {
    return <GeneralAccCon />;
  }
  return (
    <main className="signup">
      {header}
      <form className="signup-form" onSubmit={handleSubmit} noValidate>
        <fieldset>
          <legend>
            Name<span className="required">*</span>
          </legend>
          <div className="name-row">
            <input
              type="text"
              id={FIELD_ID.firstName}
              name={FIELD_ID.firstName}
              placeholder="First"
              aria-label="First Name"
              autoComplete="given-name"
              value={firstName}
              onChange={(e) => setFirstName(e.target.value)}
              aria-invalid={!!errors.name}
            />
            <input
              type="text"
              id={FIELD_ID.lastName}
              name={FIELD_ID.lastName}
              placeholder="Last"
              aria-label="Last Name"
              autoComplete="family-name"
              value={lastName}
              onChange={(e) => setLastName(e.target.value)}
              aria-invalid={!!errors.name}
            />
          </div>
          {errors.name && <span className="error">{errors.name}</span>}
        </fieldset>
        <label className="question">
          <span>
            Email<span className="required">*</span>
          </span>
          <input
            type="email"
            id={FIELD_ID.email}
            name={FIELD_ID.email}
            autoComplete="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            aria-invalid={!!errors.email}
          />
          {errors.email && <span className="error">{errors.email}</span>}
        </label>

        <label className="question">
          <span>
            Phone
            {contactMeth === "phone" && <span className="required">*</span>}
          </span>
          <input
            type="tel"
            id={FIELD_ID.phone}
            name={FIELD_ID.phone}
            autoComplete="tel"
            value={phoneNum}
            onChange={(e) => setPhoneNum(e.target.value)}
            aria-invalid={!!errors.phone}
          />
          {errors.phone && <span className="error">{errors.phone}</span>}
        </label>

        <fieldset>
          <legend>Preferred method of communication</legend>
          <div className="contact-options">
            {CONTACT_METH.map((option) => (
              <label className="question radio" key={option.value}>
                <input
                  type="radio"
                  id={`${FIELD_ID.contactMethod}-${option.value}`}
                  name={FIELD_ID.contactMethod}
                  value={option.value}
                  checked={contactMeth === option.value}
                  onChange={(e) => setContactMeth(e.target.value)}
                />
                {option.label}
              </label>
            ))}
          </div>
        </fieldset>
        <label className="question">
          <span>
            Password<span className="required">*</span>
          </span>
          <input
            type="password"
            id={FIELD_ID.password}
            name={FIELD_ID.password}
            autoComplete="new-password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            aria-invalid={!!errors.password}
            aria-describedby="password-rules"
          />
          {errors.password && <span className="error">{errors.password}</span>}
        </label>

        <label className="question">
          <span>
            Verify Password<span className="required">*</span>
          </span>
          <input
            type="password"
            id="verifyPasswordInput"
            name="verifyPasswordInput"
            autoComplete="new-password"
            value={verifyPass}
            onChange={(e) => setVerifyPass(e.target.value)}
            aria-invalid={!!errors.verifyPass}
          />
          {errors.verifyPass && (
            <span className="error">{errors.verifyPass}</span>
          )}
        </label>
        <div id="password-rules" className="password-req" aria-live="polite">
          <p>Password must:</p>
          <ul>
            {PASS_REQ.map((rule) => (
              <li key={rule.id} className={rule.test(password) ? "met" : ""}>
                {rule.label}
              </li>
            ))}
          </ul>
        </div>
        {errors.form && <span className="error">{errors.form}</span>}
        <button
          type="submit"
          className="createacc-button"
          disabled={isSubmitting}
        >
          {isSubmitting ? "Creating Account..." : "Create Account"}
        </button>
      </form>
    </main>
  );
}

export default GeneralAccount;
