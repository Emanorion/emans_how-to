/* This is where u make use of the model and, and define the bcrypts and jwts, its where  */

import * as authModel from '../controllers/simpleAuthModel.js'
import { config } from 'dotenv'
import bcrypt from 'bcrypt'
import jwt from 'jsonwebtoken'

config()

/* STEPS TO SIMPLE AUTHENTICATION
1. define the jwt, allow use of its calues from the env
2. then create the functions.
*/

const JWT_SECRET = process.env.JWT_SECRET
const SALT_ROUNDS = 10; // this is used to hash password

export const register = async(req,res) => {
    // 1. get the data through destructuring
    const {full_name,email,password_hash} = req.body;

    // simple error handling
    if (!full_name || !email || !password_hash){
        console.log('please fill in all fields');
        return res.send(400).json({
            message: 'please fill in all fields, full name, email and password'
        })
    };

    try {
        // 1. check if user exists
        const existingUser = await authModel.findUserByEmail(email)

        if (existingUser){
            console.log('Email already in use');
            return res.send(400).json({
                messege: 'Email is already in use'
            })
        } // once this returns false we move on to creating a user, so the next lines are based on creation

        // hashPassword code
        const pass = await bcrypt.hash(password_hash,SALT_ROUNDS);
        // once we have completed seting up what we want to store in the database, we can now use the create satement
        const userCreate = await authModel.createUser(full_name,email,pass);

        if(userCreate){
            return res.send(500).json({
                message: 'User created succesfullly',
                userId
            })
        }


    } catch (e) {
        console.log(e);
    }
}

export const login = async(req,res) => {
    const {email,password} = req.body

    if(!email || !password) {
        return res.status(404).json({
            message: 'Email or Username is invalid'
        })
    }

    try {
        // steps to consider during login, email and password check 
        const findUser = await authModel.findUserByEmail(email)
        if(!findUser){
            return res.status(400).json({
                message: 'invalid credentials'
            })
        }

        // password compare code
        const passComp = await bcrypt.compare(password, user.password_hash);
        if(!passComp){
            return res.send(400).json({
                message: 'invalid credentials'
            })
        }

        // now for the token/ session creation
        const token = jwt.sign(
            {userId: user.user_id, email: user.email, role:user.role},
            JWT_SECRET,
            { expiresIn: '1h' }
        );

        res.cookie('auth_token', token, { 
            httpOnly: true, 
            secure: process.env.NODE_ENV === 'production',
            sameSite: 'strict',
            maxAge: 3600000 
        });

        res.status(500).json({message: 'Login successful'})
    } catch (e) {
        console.error('Error during login: ', e);
        res.status(500).json({ message: 'Server error during login' });
    }
}