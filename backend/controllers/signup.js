import User from "../models/userschema.js";
import { hashPasswordFunction } from "../utilities/bcrypt.js";


export const signup = async (req, res) => {
    try {
        const { email, password } = req.body;
        console.log("REQ BODY:", req.body);

        // console.log(exituser);
    

        if (!email || !password ) {
            res.status(400).json({ message: "Please enter email and password" })
            return;
        }

        if (!/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/.test(email)) {
            res.status(400).json({ message: "Enter a valid email" })
            return;
        }
        const exituser = await User.findOne({ email })
        if (exituser) {

            res.status(400).json({ message: "User already exists" })
            return;
        }

        const hashesdpassword = await hashPasswordFunction(password);

        const user = new User({ email, password:hashesdpassword });
        await user.save();
        res.status(200).json({ message: "Successfully signed up" })
    } catch (error) {
        res.status(400).json({ message: "server error" })
    }
}

