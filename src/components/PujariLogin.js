// //fixed
// import React, { useState } from "react";
// import { RecaptchaVerifier, signInWithPhoneNumber } from "firebase/auth";
// import { auth } from "../firebase";
// import { useNavigate } from "react-router-dom";
// import "../Styles/PujariLogin.css";

// const PujariLogin = () => {
//   const [mobile, setMobile] = useState("");
//   const [otp, setOtp] = useState("");
//   const [showOtp, setShowOtp] = useState(false);
//   const [confirmationResult, setConfirmationResult] = useState(null);
//   const navigate = useNavigate();

//   const setupRecaptcha = () => {
//     if (!window.recaptchaVerifier) {
//       window.recaptchaVerifier = new RecaptchaVerifier(auth, "recaptcha-container", {
//         size: "invisible",
//         callback: () => {
//           console.log("Recaptcha verified");
//         },
//       });
//     }
//   };

//   const handleSendOtp = async (e) => {
//     e.preventDefault();

//     if (mobile.length !== 10) {
//       alert("Enter a valid 10-digit mobile number");
//       return;
//     }

//     const phoneNumber = `+91${mobile}`;
//     setupRecaptcha();

//     try {
//       const appVerifier = window.recaptchaVerifier;
//       const result = await signInWithPhoneNumber(auth, phoneNumber, appVerifier);
//       setConfirmationResult(result);
//       setShowOtp(true);
//       alert("OTP sent successfully!");
//     } catch (error) {
//       console.error("Error sending OTP:", error);
//       alert("Failed to send OTP. Please try again.");
//     }
//   };

//   const handleVerifyOtp = async (e) => {
//     e.preventDefault();
//     if (!otp) return alert("Enter the OTP");

//     try {
//       const result = await confirmationResult.confirm(otp);
//       const user = result.user;
//       const token = await user.getIdToken(); // Get Firebase ID token

//       // ✅ Save token to localStorage
//       localStorage.setItem("pujariToken", token);

//       alert("Login successful!");
//       navigate("/pujari/dashboard"); // Redirect after login success
//     } catch (error) {
//       console.error("Error verifying OTP:", error);
//       alert("Invalid OTP. Please try again.");
//     }
//   };

//   return (
//     <div className="login-container">
//       <h2>Pujari Login</h2>

//       {!showOtp ? (
//         <form onSubmit={handleSendOtp}>
//           <input
//             type="text"
//             placeholder="Enter mobile number"
//             value={mobile}
//             onChange={(e) => setMobile(e.target.value)}
//             required
//           />
//           <div id="recaptcha-container"></div>
//           <button type="submit">Send OTP</button>
//         </form>
//       ) : (
//         <form onSubmit={handleVerifyOtp}>
//           <input
//             type="text"
//             placeholder="Enter OTP"
//             value={otp}
//             onChange={(e) => setOtp(e.target.value)}
//             required
//           />
//           <button type="submit">Verify OTP</button>
//         </form>
//       )}
//     </div>
//   );
// };

// export default PujariLogin;











// src/components/PujariLogin.js
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "../Styles/PujariLogin.css";

const PujariLogin = () => {
  const [mobile, setMobile] = useState("");
  const [otp, setOtp] = useState("");
  const [showOtp, setShowOtp] = useState(false);
  const navigate = useNavigate();

  // 👇 Hardcoded Pujari credentials
  const PUJARI_NUMBER = "9998887776";
  const PUJARI_OTP = "999999";

  const handleSendOtp = (e) => {
    e.preventDefault();

    if (mobile.length !== 10) {
      alert("Enter a valid 10-digit mobile number");
      return;
    }

    if (mobile === PUJARI_NUMBER) {
      // Directly show OTP input for the special pujari number
      setShowOtp(true);
      alert("OTP sent successfully to pujari number!");
    } else {
      alert("Only registered pujari number can login in this demo.");
    }
  };

  const handleVerifyOtp = (e) => {
    e.preventDefault();

    if (mobile === PUJARI_NUMBER && otp === PUJARI_OTP) {
      // Simulate token saving
      localStorage.setItem("pujariToken", "hardcoded_pujari_token");
      alert("✅ Pujari login successful!");
      navigate("/pujari/dashboard");
    } else {
      alert("❌ Invalid OTP. Please try again.");
    }
  };

  return (
    <div className="login-container">
      <h2>Pujari Login</h2>

      {!showOtp ? (
        <form onSubmit={handleSendOtp}>
          <input
            type="text"
            placeholder="Enter mobile number"
            value={mobile}
            onChange={(e) => setMobile(e.target.value)}
            required
          />
          <button type="submit">Send OTP</button>
        </form>
      ) : (
        <form onSubmit={handleVerifyOtp}>
          <input
            type="text"
            placeholder="Enter OTP"
            value={otp}
            onChange={(e) => setOtp(e.target.value)}
            required
          />
          <button type="submit">Verify OTP</button>
        </form>
      )}
    </div>
  );
};

export default PujariLogin;
