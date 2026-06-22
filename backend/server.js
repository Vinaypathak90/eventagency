require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const nodemailer = require('nodemailer');
const bcrypt = require('bcryptjs');
const path = require('path');

const app = express();
const PORT = 3000; // Standard Port for local dev

// --- 1. MIDDLEWARE & SETTINGS ---
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cors());

// EJS View Engine Setup
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views')); // EJS files 'views' folder mein dhundega

// Static Files (Images/CSS serve karne ke liye)
app.use(express.static(path.join(__dirname, 'public')));


// --- 2. MONGODB CONNECTION ---
// Best Practice: Password ko .env file mein rakho.
// Abhi ke liye tumhara direct link use kar rahe hain:
const MONGO_URI = 'mongodb+srv://vinaypathak2772:Vinay123@cluster0.jnoiada.mongodb.net/?appName=Cluster0';

mongoose.connect(MONGO_URI)
    .then(() => console.log('✅ MongoDB Connected'))
    .catch(err => console.log('❌ DB Error:', err));


// --- 3. SCHEMAS (Database Models) ---
const ContactSchema = new mongoose.Schema({
    name: String,
    email: String,
    phone: String,
    message: String,
    date: { type: Date, default: Date.now }
});
const Contact = mongoose.model('Contact', ContactSchema);

const UserSchema = new mongoose.Schema({
    username: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    password: { type: String, required: true }
});
const User = mongoose.model('User', UserSchema);


// --- 4. EMAIL TRANSPORTER (Nodemailer) ---
const transporter = nodemailer.createTransport({
    service: 'gmail',
    auth: {
        user: 'vinaypathak2772@gmail.com', 
        pass: 'lmyzhbuphtyytssj' // Tumhara App Password
    }
});


// --- 5. PAGE ROUTES (EJS Rendering) ---

// Home Page Route
app.get('/', (req, res) => {
    res.render('home'); // views/home.ejs ko dikhayega
});

// Auth (Login/Signup) Page Route
app.get('/auth', (req, res) => {
    res.render('auth'); // views/auth.ejs ko dikhayega
});


// --- 6. API ROUTES (Logic Handling) ---

// A. Contact Form Logic (Matches home.ejs fetch: /api/contact)
app.post('/api/contact', async (req, res) => {
    try {
        const { name, email, phone, message } = req.body;
        
        // 1. Database mein save karo
        const newContact = new Contact({ name, email, phone, message });
        await newContact.save();

        // 2. Email bhejo
        const mailOptions = {
            from: email, 
            to: 'vinaypathak2772@gmail.com',
            subject: `New Wedding Inquiry from ${name}`,
            text: `Name: ${name}\nEmail: ${email}\nPhone: ${phone}\nMessage: ${message}`
        };

        transporter.sendMail(mailOptions, (error, info) => {
            if (error) console.log('Email Error:', error);
            else console.log('Email Sent: ' + info.response);
        });

        res.status(201).json({ message: 'Success! We will contact you soon.' });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server Error', error });
    }
});

// B. Signup Logic (Matches auth.ejs fetch: /signup)
app.post('/signup', async (req, res) => {
    try {
        const { username, email, password } = req.body;
        
        // Check karo user pehle se hai ya nahi
        const existingUser = await User.findOne({ email });
        if (existingUser) return res.status(400).json({ message: "User already exists!" });

        // Password Encrypt karo
        const hashedPassword = await bcrypt.hash(password, 10);
        
        // Save User
        const newUser = new User({ username, email, password: hashedPassword });
        await newUser.save();

        res.status(201).json({ message: "Account created successfully!" });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: "Server Error", error });
    }
});

// C. Login Logic (Matches auth.ejs fetch: /login)
app.post('/login', async (req, res) => {
    try {
        const { email, password } = req.body;
        
        // User dhundo
        const user = await User.findOne({ email });
        if (!user) return res.status(400).json({ message: "User not found!" });

        // Password match karo
        const isMatch = await bcrypt.compare(password, user.password);
        if (!isMatch) return res.status(400).json({ message: "Invalid Credentials!" });

        res.status(200).json({ message: "Login Successful!", username: user.username });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: "Server Error", error });
    }
});

// D. Admin: Get All Messages
app.get('/api/messages', async (req, res) => {
    try {
        const messages = await Contact.find().sort({ date: -1 });
        res.status(200).json(messages);
    } catch (error) {
        res.status(500).json({ message: "Server Error", error });
    }
});

// E. Admin: Delete Message
app.delete('/api/messages/:id', async (req, res) => {
    try {
        await Contact.findByIdAndDelete(req.params.id);
        res.status(200).json({ message: "Message Deleted" });
    } catch (error) {
        res.status(500).json({ message: "Server Error" });
    }
});


// --- 7. SERVER START ---
app.listen(PORT, () => {
    console.log(`🚀 Server running on http://localhost:${PORT}`);
});