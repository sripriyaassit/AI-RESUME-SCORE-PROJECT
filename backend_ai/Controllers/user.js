// const UserModel = require('../Models/user');

// exports.register = async (req, res) => {
//     try {
//         const { name, email, photoUrl } = req.body;
//         const userExist = await UserModel.findOne({ email: email });
//         {/* Please watch the video for ful source code */ }

//         return res.status(200).json({
//             message: "Welcome Back",
//             user: userExist
//         })
//     } catch (err) {
//         console.log(err)
//         res.status(500).json({ error: 'Server error', message: err.message });
//     }
// }

const UserModel = require('../Models/user');

exports.register = async (req, res) => {
    try {
        const { name, email, photoUrl } = req.body;

        let userExist = await UserModel.findOne({ email });

        // ✅ If user does not exist → create one
        if (!userExist) {
            userExist = await UserModel.create({
                name,
                email,
                photoUrl
            });
        }

        // ✅ RETURN DIRECT USER OBJECT
        return res.status(200).json(userExist);

    } catch (err) {
        console.log(err);
        res.status(500).json({
            error: 'Server error',
            message: err.message
        });
    }
}
