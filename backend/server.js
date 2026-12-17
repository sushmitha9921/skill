
const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
require('dotenv').config();

const app = express();

app.use(cors());
app.use(express.json({ limit: '10kb' }));

const mongoURI = process.env.MONGO_URI;

// USER SCHEMA
const userSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true,
        trim: true,
        minlength: 2,
        maxlength: 30
    },
    email: {
        type: String,
        required: true,
        trim: true,
        lowercase: true,
        unique: true
    },
    username: {
        type: String,
        required: true,
        trim: true,
        lowercase: true,
        unique: true
    },
    password: {
        type: String,
        required: true
    }
}, { timestamps: true });

const User = mongoose.model('User', userSchema);


// REGISTRATION API
app.post('/api/register', async (req, res) => {

    try {
        const name = String(req.body.name || '').trim();
        const email = String(req.body.email || '').trim().toLowerCase();
        const username = String(req.body.username || '').trim().toLowerCase();
        const password = String(req.body.password || '');

        // NAME VALIDATION
        if (name.length < 2 || name.length > 30 ||
            !/^[\p{L}][\p{L}\s.'-]*$/u.test(name)) {
            return res.status(400).json({
                message: "Name must be 2-30 characters and contain valid name characters."
            });
        }

        // USERNAME VALIDATION
        if (username.length < 3 || username.length > 20 ||
            !/^[a-z0-9_]+$/.test(username)) {
            return res.status(400).json({
                message: "Username must be 3-20 characters."
            });
        }

        // EMAIL VALIDATION
        if (email.length > 254 ||
            !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
            return res.status(400).json({
                message: "Please enter a valid email address."
            });
        }

        // PASSWORD VALIDATION
        const passwordPattern =
            /^(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&]).{10,64}$/;

        if (!passwordPattern.test(password)) {
            return res.status(400).json({
                message: "Password must be 10-64 characters and contain uppercase, number and special character."
            });
        }

        // CHECK EXISTING USER
        const existingUser = await User.findOne({
            $or: [
                { email: email },
                { username: username }
            ]
        });

        if (existingUser) {
            if (existingUser.email === email) {
                return res.status(409).json({
                    message: "Email is already registered."
                });
            }

            return res.status(409).json({
                message: "Username is already taken."
            });
        }

        // HASH PASSWORD
        const hashedPassword = await bcrypt.hash(password, 10);

        // CREATE USER
        await User.create({
            name,
            email,
            username,
            password: hashedPassword
        });

        return res.status(201).json({
            message: "Account created successfully!"
        });

    } catch (error) {

        if (error.code === 11000) {
            return res.status(409).json({
                message: "Email or username already exists."
            });
        }

        console.error(error);

        return res.status(500).json({
            message: "Registration failed. Please try again."
        });
    }
});


// SAMPLE SKILLS ROUTE
app.get('/api/skills', (req, res) => {
    res.json([
        {
            id: 1,
            user: "Alice",
            offers: "Web Development",
            wants: "Graphic Design"
        }
    ]);
});


// START SERVER
if (!mongoURI) {
    console.error("MongoDB URI is missing in .env file");
    process.exit(1);
}

mongoose.connect(mongoURI)
    .then(async () => {
        await User.init();

        console.log("Connected to MongoDB successfully!");

        app.listen(5000, () => {
            console.log("Server running on port 5000");
        });
    })
    .catch(error => {
        console.error("MongoDB connection error:", error);
        process.exit(1);
    });
