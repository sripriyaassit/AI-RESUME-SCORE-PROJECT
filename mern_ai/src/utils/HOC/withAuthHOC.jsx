// import { useEffect,useContext } from "react"
// import { useNavigate } from "react-router-dom"
// import { AuthContext } from "../AuthContext"


// const WithAuthHOC = (WrappedComponent)=>{
    
//     return (props)=>{
//         const navigate = useNavigate();
//         const {setLogin} = useContext(AuthContext)
//         useEffect(()=>{
//             const isLogin = localStorage.getItem('isLogin');

//             if(!isLogin){
//                 setLogin(false)
//                 navigate('/')

//                 return;
//             }
//         },[navigate])

//         return <WrappedComponent {...props} />;
//     }
// }

// export default WithAuthHOC;


import { useEffect, useContext } from "react";
import { useNavigate } from "react-router-dom";
import { AuthContext } from "../AuthContext";

const WithAuthHOC = (WrappedComponent) => {
  return (props) => {
    const navigate = useNavigate();
    const { setLogin } = useContext(AuthContext);

    useEffect(() => {
      const isLogin = localStorage.getItem("isLogin");

      if (!isLogin) {
        setLogin(false);
        navigate("/", { replace: true });
      }
    }, [navigate, setLogin]);

    const isLogin = localStorage.getItem("isLogin");

    // 🔒 prevent flash of protected UI
    if (!isLogin) return null;

    return <WrappedComponent {...props} />;
  };
};

export default WithAuthHOC;