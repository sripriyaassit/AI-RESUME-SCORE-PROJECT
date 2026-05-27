const mongoose = require('mongoose');


mongoose.connect('mongodb+srv://pritiyaprisingh_db_user:hv2zFnZ3UaRyWY86@cluster0.hvpphnb.mongodb.net/?appName=Cluster0').then((res)=>{
    console.log("Database Connected Successfully");
}).catch(err=>{
    console.log("Something Error",err);
})

