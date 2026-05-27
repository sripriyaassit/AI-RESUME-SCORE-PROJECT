// import { createContext, useState } from "react";


// export const AuthContext = createContext();

// const AuthProvider = ({children})=>{

//     var login = localStorage.getItem('isLogin');
//     var userInfoData = localStorage.getItem("userInfo");
//     const [isLogin,setLogin] = useState(login?login:false);
//     const [userInfo,setUserInfo] = useState(userInfoData?JSON.parse(userInfoData):null);

//     return(
//         <AuthContext.Provider value={{isLogin,setLogin,userInfo,setUserInfo}}>
//             {children}
//         </AuthContext.Provider>
//     );

// }

// export default AuthProvider;


import { createContext, useState } from "react";

export const AuthContext = createContext();

const AuthProvider = ({ children }) => {
  // safe parsing helpers
  const getInitialLogin = () => {
    return localStorage.getItem("isLogin") === "true";
  };

  const getInitialUser = () => {
    try {
      const data = localStorage.getItem("userInfo");
      return data ? JSON.parse(data) : null;
    } catch (err) {
      console.error("Invalid userInfo in localStorage");
      return null;
    }
  };

  const [isLogin, setLogin] = useState(getInitialLogin());
  const [userInfo, setUserInfo] = useState(getInitialUser());

  return (
    <AuthContext.Provider
      value={{
        isLogin,
        setLogin,
        userInfo,
        setUserInfo,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export default AuthProvider;