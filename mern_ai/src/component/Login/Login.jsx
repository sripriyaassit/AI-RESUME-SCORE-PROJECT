// import React, { useContext } from 'react'
// import styles from './Login.module.css';
// import VpnKeyIcon from '@mui/icons-material/VpnKey';
// import GoogleIcon from '@mui/icons-material/Google';

// import { auth, provider } from '../../utils/firebase';
// import { signInWithPopup } from 'firebase/auth';
// import { AuthContext } from '../../utils/AuthContext';
// import { useNavigate } from 'react-router-dom';
// import axios from '../../utils/axios';

// const Login = () => {

//     const { isLogin, setLogin, userInfo, setUserInfo } = useContext(AuthContext);
//     const navigate = useNavigate();
//     const handleLogin = async () => {
//         try {
//             {/* Please watch the video for ful source code */ }



//             setLogin(true);
//             localStorage.setItem("isLogin", true)

//             navigate('/dashboard')
//         } catch (err) {
//             alert("Something Went Wrong");
//             console.log(err)
//         }
//     }
//     return (
//         <div className={styles.Login}>
//             <div className={styles.loginCard}>
//                 <div className={styles.loginCardTitle}>
//                     <h1>Login </h1>
//                     <VpnKeyIcon />
//                 </div>

//                 <div className={styles.googleBtn} onClick={handleLogin}><GoogleIcon sx={{ fontSize: 20, color: "red" }} /> Sign in with Google</div>

//             </div>
//         </div>
//     )
// }

// export default Login


import React, { useContext } from "react";
import styles from "./Login.module.css";
import VpnKeyIcon from "@mui/icons-material/VpnKey";
import GoogleIcon from "@mui/icons-material/Google";

import { auth, provider } from "../../utils/firebase";
import { signInWithPopup } from "firebase/auth";
import { AuthContext } from "../../utils/AuthContext";
import { useNavigate } from "react-router-dom";
import axios from "../../utils/axios";

const Login = () => {
  const { setLogin, setUserInfo } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleLogin = async () => {
    try {
      // 🔥 Google popup login
      const result = await signInWithPopup(auth, provider);

      const user = result.user;

      // 🧠 send user to backend (IMPORTANT)
      const res = await axios.post("/auth/google-login", {
        name: user.displayName,
        email: user.email,
        photo: user.photoURL,
        uid: user.uid,
      });

      // 💾 store user info in context
      setUserInfo(res.data.user || user);

      // ✅ login state
      setLogin(true);
      localStorage.setItem("isLogin", "true");

      // optional: token
      if (res.data.token) {
        localStorage.setItem("token", res.data.token);
      }

      navigate("/dashboard");
    } catch (err) {
      console.error("Login Error:", err);
      alert("Something went wrong during login");
    }
  };

  return (
    <div className={styles.Login}>
      <div className={styles.loginCard}>
        <div className={styles.loginCardTitle}>
          <h1>Login</h1>
          <VpnKeyIcon />
        </div>

        <div className={styles.googleBtn} onClick={handleLogin}>
          <GoogleIcon sx={{ fontSize: 20, color: "red" }} />
          Sign in with Google
        </div>
      </div>
    </div>
  );
};

export default Login;