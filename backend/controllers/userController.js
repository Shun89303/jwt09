import { userModel } from "../models/index.js";
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';

export async function registerUser(req, res, next) {
    const { username, password } = req.body;

    try {
        const isExist = await userModel.findUser({ username });
        if (isExist) {
            return res.status(401).json({ error: "Username already exists"});
        }
        const hashedPassword = await bcrypt.hash(password, 10);
        await userModel.createUser({
            username: username,
            password: hashedPassword
        });
        res.status(201).json({ message: "Successful register"});
    } catch (error) {
        next(error);
    }
}

export async function loginUser(req, res, next) {
    const { username, password } = req.body;

    try {
        const user = await userModel.findUser({ username });
        if (!user) {
            return res.status(400).json({ error: "Wrong credentials" });
        }
    
        const isMatch = await bcrypt.compare(password, user.password);
        if (!isMatch) {
            return res.status(400).json({ error: "Wrong credentials" });
        }
    
        const token = jwt.sign(
            { userId: user._id},
            process.env.SECRET,
            { expiresIn: "1h" }
        )
        res.status(200).json({ token, message: "Successful login" });
    } catch (error) {
        next(error);
    }
}