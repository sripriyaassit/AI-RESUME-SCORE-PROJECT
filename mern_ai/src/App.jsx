// import { useState } from 'react'
// import reactLogo from './assets/react.svg'
// import viteLogo from '/vite.svg'
// import './App.css'
// import SideBar from './component/SideBar/SideBar'
// import {Routes,Route} from 'react-router-dom';
// import Dashboard from './component/Dashboard/Dashboard'
// import History from './component/History/History'
// import Admin from './component/Admin/Admin'
// import Login from './component/Login/Login'

// function App() {
//   const [count, setCount] = useState(0)

//   return (
//     <div className='App'>
//       <SideBar />
//       <Routes>
//         <Route path='/' element={<Login />}/>
//         <Route path='/dashboard' element={<Dashboard/>} />
//         <Route path='/history' element={<History />} />
//         <Route path='/admin' element={<Admin />} />

//       </Routes>
//     </div>
//   )
// }

// export default App



import { Routes, Route, useLocation, Navigate } from "react-router-dom";
import SideBar from "./component/SideBar/SideBar";
import Dashboard from "./component/Dashboard/Dashboard";
import History from "./component/History/History";
import Admin from "./component/Admin/Admin";
import Login from "./component/Login/Login";

function App() {
  const location = useLocation();

  const isLogin = localStorage.getItem("isLogin") === "true";

  // hide sidebar on login page
  const hideSidebar = location.pathname === "/";

  // 🔒 Protected Route wrapper
  const ProtectedRoute = ({ children }) => {
    return isLogin ? children : <Navigate to="/" />;
  };

  return (
    <div className="App">
      {!hideSidebar && <SideBar />}

      <Routes>
        <Route path="/" element={<Login />} />

        <Route
          path="/dashboard"
          element={
            <ProtectedRoute>
              <Dashboard />
            </ProtectedRoute>
          }
        />

        <Route
          path="/history"
          element={
            <ProtectedRoute>
              <History />
            </ProtectedRoute>
          }
        />

        <Route
          path="/admin"
          element={
            <ProtectedRoute>
              <Admin />
            </ProtectedRoute>
          }
        />
      </Routes>
    </div>
  );
}

export default App;