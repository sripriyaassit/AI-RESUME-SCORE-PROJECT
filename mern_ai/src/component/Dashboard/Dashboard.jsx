
// import styles from './Dashboard.module.css'
// import CreditScoreIcon from '@mui/icons-material/CreditScore';
// import Skeleton from '@mui/material/Skeleton';
// import WithAuthHOC from '../../utils/HOC/withAuthHOC';
// import { useState } from 'react';
// import axios from '../../utils/axios';
// import { useContext } from 'react';
// import { AuthContext } from '../../utils/AuthContext';

// const Dashboard = () => {
//     const [uploadFiletext, setUploadFileText] = useState("Upload your resume");
//     const [loading, setLoading] = useState(false);
//     const [resumeFile, setResumeFile] = useState(null);
//     const [jobDesc, setJobDesc] = useState("");

//     const [result, setResult] = useState(null);

//     const { userInfo } = useContext(AuthContext);

//     const handleOnChangeFile = (e) => {
//         setResumeFile(e.target.files[0]);
//         setUploadFileText(e.target.files[0].name)
//     }

//     const handleUpload = async () => {
//                             {/* Please watch the video for ful source code */}



//     }

//     return (
//         <div className={styles.Dashboard}>
//             <div className={styles.DashboardLeft}>
//                 <div className={styles.DashboardHeader}>
//                                         {/* Please watch the video for ful source code */}

//                 </div>

//                 <div className={styles.alertInfo}>
//                                         {/* Please watch the video for ful source code */}

//                 </div>

//                 <div className={styles.DashboardUploadResume}>
//                     {/* Please watch the video for ful source code */}
//                 </div>

//                 <div className={styles.jobDesc}>
//                     <textarea value={jobDesc} onChange={(e) => { setJobDesc(e.target.value) }} className={styles.textArea} placeholder='Paste Your Job Description' rows={10} cols={50} />
//                     <div className={styles.AnalyzeBtn} onClick={handleUpload} >Analyze</div>
//                 </div>
//             </div>

//             <div className={styles.DashboardRight}>
//                 <div className={styles.DashboardRightTopCard}>
//                     <div>Analyze With AI</div>

//                     <img className={styles.profileImg} src={userInfo?.photoUrl} />

//                     <h2>{userInfo?.name}</h2>
//                 </div>


//                 {
//                     result && <div className={styles.DashboardRightTopCard}>
//                         <div>Result</div>

//                     {/* Please watch the video for ful source code */}
                        
//                     </div>
//                 }

//                 {
//                     loading && <Skeleton variant="rectangular" sx={{ borderRadius: "20px" }} width={280} height={280} />
//                 }


//             </div>

//         </div>


//     )
// }

// export default WithAuthHOC(Dashboard)


import styles from './Dashboard.module.css'
import Skeleton from '@mui/material/Skeleton';
import WithAuthHOC from '../../utils/HOC/withAuthHOC';
import { useState, useContext } from 'react';
import axios from '../../utils/axios';
import { AuthContext } from '../../utils/AuthContext';

const Dashboard = () => {
    const [uploadFiletext, setUploadFileText] = useState("Upload your resume");
    const [loading, setLoading] = useState(false);
    const [resumeFile, setResumeFile] = useState(null);
    const [jobDesc, setJobDesc] = useState("");
    const [result, setResult] = useState(null);

    const { userInfo } = useContext(AuthContext);

    const handleOnChangeFile = (e) => {
        const file = e.target.files[0];
        if (file) {
            setResumeFile(file);
            setUploadFileText(file.name);
        }
    }

    const handleUpload = async () => {
        try {
            setLoading(true);

            const formData = new FormData();
            formData.append("resume", resumeFile);
            formData.append("jobDesc", jobDesc);

            const res = await axios.post("/api/resume/addResume", formData, {
                headers: {
                    "Content-Type": "multipart/form-data"
                }
            });

            console.log("RESULT:", res.data); // 👈 debug

            setResult(res.data);

        } catch (err) {
            console.log(err);
        } finally {
            setLoading(false);
        }
    }

    return (
        <div className={styles.Dashboard}>
            <div className={styles.DashboardLeft}>

                <div className={styles.DashboardHeader}>
                    <h2>Upload Resume</h2>
                </div>

                <div className={styles.alertInfo}>
                    <p>Upload resume + job description</p>
                </div>

                <div className={styles.DashboardUploadResume}>
                    <input type="file" onChange={handleOnChangeFile} />
                    <p>{uploadFiletext}</p>
                </div>

                <div className={styles.jobDesc}>
                    <textarea
                        value={jobDesc}
                        onChange={(e) => setJobDesc(e.target.value)}
                        className={styles.textArea}
                        placeholder='Paste Job Description'
                        rows={10}
                    />
                    <div className={styles.AnalyzeBtn} onClick={handleUpload}>
                        Analyze
                    </div>
                </div>
            </div>

            <div className={styles.DashboardRight}>
                <div className={styles.DashboardRightTopCard}>
                    <div>Analyze With AI</div>

                    <img
                        className={styles.profileImg}
                        src={userInfo?.photoUrl}
                        alt="profile"
                    />

                    <h2>{userInfo?.name}</h2>
                </div>

                {/* ✅ FIXED RESULT RENDERING */}
                {result && (
                    <div className={styles.DashboardRightTopCard}>
                        <div>Result</div>

                        <p><b>Score:</b> {result?.score ?? "N/A"}</p>

                        <p>
                            <b>Feedback:</b>{" "}
                            {typeof result?.feedback === "string"
                                ? result.feedback
                                : JSON.stringify(result?.feedback)}
                        </p>
                    </div>
                )}

                {loading && (
                    <Skeleton
                        variant="rectangular"
                        sx={{ borderRadius: "20px" }}
                        width={280}
                        height={280}
                    />
                )}
            </div>
        </div>
    )
}

export default WithAuthHOC(Dashboard);