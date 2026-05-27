
// import styles from './History.module.css';
// import { Skeleton } from '@mui/material';
// import WithAuthHOC from '../../utils/HOC/withAuthHOC';
// import { useState, useEffect, useContext } from 'react';
// import axios from '../../utils/axios';
// import { AuthContext } from '../../utils/AuthContext';

// const History = () => {
//   const [data, setData] = useState([]);
//   const [loader, setLoader] = useState(false);

//   const { userInfo } = useContext(AuthContext);

//   useEffect(() => {

//     const fetchUserData = async () => {
//       setLoader(true)
//       {/* Please watch the video for ful source code */ }

//     }

//     fetchUserData()
//   }, [])

//   return (
//     <div className={styles.History}>
//       <div className={styles.HistoryCardBlock}>

//         {
//           loader && <>

//             <Skeleton
//               variant="rectangular"
//               width={266}
//               height={200}
//               sx={{ borderRadius: "20px" }}
//             />
//             <Skeleton
//               variant="rectangular"
//               width={266}
//               height={200}
//               sx={{ borderRadius: "20px" }}
//             />
//             <Skeleton
//               variant="rectangular"
//               width={266}
//               height={200}
//               sx={{ borderRadius: "20px" }}
//             />
//             <Skeleton
//               variant="rectangular"
//               width={266}
//               height={200}
//               sx={{ borderRadius: "20px" }}
//             />

//           </>
//         }

//         {
//           data.map((item, index) => {
//             return (
//               <div key={item._id} className={styles.HistoryCard}>
//                 <div className={styles.cardPercentage}>{item.score}%</div>
//                 {/* <h2 >{Frontend Developer}</h2> */}
//                 <p>Resume Name : {item.resume_name}</p>
//                 <p>{item.feedback}</p>
//                 <p>Dated : {item.createdAt.slice(0, 10)}</p>
//               </div>
//             );
//           })
//         }



//       </div>

//     </div>
//   )
// }

// export default WithAuthHOC(History)

import styles from "./History.module.css";
import { Skeleton } from "@mui/material";
import WithAuthHOC from "../../utils/HOC/withAuthHOC";
import { useState, useEffect, useContext } from "react";
import axios from "../../utils/axios";
import { AuthContext } from "../../utils/AuthContext";

const History = () => {
  const [data, setData] = useState([]);
  const [loader, setLoader] = useState(false);

  const { userInfo } = useContext(AuthContext);

  useEffect(() => {
    const fetchUserData = async () => {
      try {
        setLoader(true);

        const res = await axios.get(`/history/${userInfo?._id}`);

        // 🔥 normalize data to avoid object rendering crash
        const cleanedData = (res.data || []).map((item) => ({
          ...item,
          feedback:
            typeof item.feedback === "object"
              ? JSON.stringify(item.feedback)
              : item.feedback,

          score:
            typeof item.score === "object"
              ? item.score?.value || 0
              : item.score,
        }));

        setData(cleanedData);
      } catch (error) {
        console.error("Error fetching history:", error);
        setData([]);
      } finally {
        setLoader(false);
      }
    };

    if (userInfo?._id) {
      fetchUserData();
    }
  }, [userInfo]);

  return (
    <div className={styles.History}>
      <div className={styles.HistoryCardBlock}>
        {loader ? (
          Array.from({ length: 4 }).map((_, i) => (
            <Skeleton
              key={i}
              variant="rectangular"
              width={266}
              height={200}
              sx={{ borderRadius: "20px" }}
            />
          ))
        ) : data.length > 0 ? (
          data.map((item) => (
            <div key={item._id} className={styles.HistoryCard}>
              <div className={styles.cardPercentage}>
                {item.score}%
              </div>

              <p>Resume Name : {item.resume_name}</p>

              <p>{item.feedback}</p>

              <p>
                Dated : {item.createdAt?.slice(0, 10)}
              </p>
            </div>
          ))
        ) : (
          <p>No history found</p>
        )}
      </div>
    </div>
  );
};

export default WithAuthHOC(History);

