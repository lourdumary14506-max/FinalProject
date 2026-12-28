require('dotenv').config();
const express = require('express');
const { Sequelize, DataTypes, Op } = require('sequelize');
const cors = require('cors');
const bcrypt = require('bcryptjs');
const multer = require('multer');
const path = require('path');  
const fs = require('fs');      
const stringSimilarity = require('string-similarity'); 
const { createToken, verifyToken } = require('./auth');

const { DB_NAME = 'skilllaunch_db', DB_USER = 'root', DB_PASSWORD, DB_HOST = 'localhost', DB_PORT = 3306, PORT = 5000, JWT_SECRET, ADMIN_PASSWORD } = process.env;
if (!DB_PASSWORD || !JWT_SECRET) {
    console.error('Set DB_PASSWORD and JWT_SECRET in backend/.env (see .env.example)');
    process.exit(1);
}
const ADMIN_EMAIL = 'admin@gmail.com';

const app = express();

// --- 1. MIDDLEWARE & STATIC FILES ---
app.use(express.json());
app.use(cors());

const UPLOADS_DIR = path.join(__dirname, 'uploads');
if (!fs.existsSync(UPLOADS_DIR)) {
    fs.mkdirSync(UPLOADS_DIR, { recursive: true });
}
app.use('/uploads', express.static(UPLOADS_DIR));

// --- 2. DATABASE CONNECTION ---
const sequelize = new Sequelize(DB_NAME, DB_USER, DB_PASSWORD, {
    host: DB_HOST,
    port: Number(DB_PORT),
    dialect: 'mysql',
    logging: false,
});

// --- 3. MODELS ---

const User = sequelize.define('User', {
    name: { type: DataTypes.STRING, allowNull: false },
    email: { type: DataTypes.STRING, allowNull: false, unique: true },
    password: { type: DataTypes.STRING, allowNull: false },
    city: { type: DataTypes.STRING, defaultValue: 'Chennai' }
});

const Course = sequelize.define('Course', {
    title: { type: DataTypes.STRING, allowNull: false },
    category: { type: DataTypes.STRING },
    level: { type: DataTypes.STRING },
    price: { type: DataTypes.STRING },
    amount: { type: DataTypes.STRING }, 
    image: { type: DataTypes.TEXT },
    videos: { type: DataTypes.TEXT }, 
    quiz: { type: DataTypes.TEXT },   
    authorEmail: { type: DataTypes.STRING, allowNull: false }
}, { timestamps: true });

const Enrollment = sequelize.define('Enrollment', {
    user_email: { type: DataTypes.STRING, allowNull: false },
    course_id: { type: DataTypes.INTEGER, allowNull: false },
    status: { type: DataTypes.STRING, defaultValue: 'learning' },
    score: { type: DataTypes.INTEGER, defaultValue: 0 } 
}, { 
    tableName: 'enrollments', 
    timestamps: false,
    indexes: [{ unique: true, fields: ['user_email', 'course_id'] }] 
});

const Vendor = sequelize.define('Vendor', {
    name: { type: DataTypes.STRING, allowNull: false },
    email: { type: DataTypes.STRING, allowNull: false, unique: true },
    skill_category: { 
        type: DataTypes.ENUM(
            'Home Cooking', 'Baking', 'Urban Gardening', 'Soap Making', 
            'Candle Making', 'Embroidery', 'Jewellery Making'
        ), 
        allowNull: false 
    },
    location: { type: DataTypes.STRING }, 
    phone: { type: DataTypes.STRING },    
    products_offered: { type: DataTypes.TEXT },
    order_clicks: { type: DataTypes.INTEGER, defaultValue: 0 }
}, { tableName: 'vendors', timestamps: true });

const Feedback = sequelize.define('Feedback', {
    user_email: { type: DataTypes.STRING, allowNull: false },
    rating: { type: DataTypes.INTEGER, allowNull: false, validate: { min: 1, max: 5 } },
    type: { 
        type: DataTypes.ENUM('Suggestion', 'Bug Report', 'Compliment', 'Other'), 
        defaultValue: 'Suggestion' 
    },
    comment: { type: DataTypes.TEXT, allowNull: false }
}, { timestamps: true });

Enrollment.belongsTo(Course, { foreignKey: 'course_id' });

// --- 4. ROLE SECURITY MIDDLEWARES ---

// The user's identity comes only from the signed token, never from a plain header
const requireAuth = (req, res, next) => {
    const user = verifyToken((req.headers.authorization || '').replace(/^Bearer /, ''), JWT_SECRET);
    if (!user) return res.status(401).json({ error: "Please log in again." });
    req.user = user;
    next();
};

const isAdmin = [requireAuth, (req, res, next) => {
    if (req.user.email !== ADMIN_EMAIL) return res.status(403).json({ error: "Access Denied: Admins only." });
    next();
}];

const canManageCourses = [requireAuth, (req, res, next) => {
    const email = req.user.email;
    
    const isTutor = /^tutor([1-9]|[1-4][0-9]|50)@gmail\.com$/.test(email) || email === 'courseadder@gmail.com';
    const adminCheck = email === 'admin@gmail.com';
    
    if (isTutor || adminCheck) {
        req.userEmail = email; 
        next();
    } else {
        res.status(403).json({ error: "Unauthorized" });
    }
}];

// --- 5. MULTER CONFIGURATION ---

const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, 'uploads/'),
  filename: (req, file, cb) => cb(null, `${Date.now()}-${file.fieldname}${path.extname(file.originalname)}`)
});

const upload = multer({ storage: storage, limits: { fileSize: 100 * 1024 * 1024 } });
const uploadFields = upload.fields([
  { name: 'image', maxCount: 1 },
  { name: 'video_0', maxCount: 1 }, { name: 'video_1', maxCount: 1 },
  { name: 'video_2', maxCount: 1 }, { name: 'video_3', maxCount: 1 },
  { name: 'video_4', maxCount: 1 }
]);

// --- 6. ADMIN ROUTES ---

app.get('/api/admin/stats', isAdmin, async (req, res) => {
    try {
        const userCount = await User.count({ where: { email: { [Op.ne]: 'admin@gmail.com' } } });
        const courseCount = await Course.count();
        const vendorCount = await Vendor.count();
        const feedbackCount = await Feedback.count();
        res.json({ userCount, courseCount, vendorCount, feedbackCount });
    } catch (err) { res.status(500).json({ error: "Failed to fetch stats" }); }
});

app.get('/api/users', isAdmin, async (req, res) => {
    try {
        const users = await User.findAll({
            where: { email: { [Op.ne]: 'admin@gmail.com' } },
            attributes: ['id', 'name', 'email', 'createdAt']
        });
        res.json(users);
    } catch (err) { res.status(500).json({ error: "Failed to fetch users" }); }
});

app.delete('/api/users/:id', isAdmin, async (req, res) => {
    try {
        await User.destroy({ where: { id: req.params.id } });
        res.json({ message: "User deleted successfully" });
    } catch (err) { res.status(500).json({ error: "Error deleting user" }); }
});

app.get('/api/admin/vendors', isAdmin, async (req, res) => {
    try {
        const vendors = await Vendor.findAll({ order: [['createdAt', 'DESC']] });
        res.json(vendors);
    } catch (err) { res.status(500).json({ error: "Failed to fetch vendors" }); }
});

app.post('/api/admin/add-vendor', isAdmin, async (req, res) => {
    try {
        const newVendor = await Vendor.create(req.body);
        res.status(201).json(newVendor);
    } catch (err) { res.status(400).json({ error: "Registration failed." }); }
});

app.put('/api/admin/vendors/:id', isAdmin, async (req, res) => {
    try {
        const { id } = req.params;
        const vendor = await Vendor.findByPk(id);
        if (vendor) {
            await vendor.update(req.body);
            res.json({ message: "Vendor updated successfully", vendor });
        } else res.status(404).json({ error: "Vendor not found" });
    } catch (err) { res.status(500).json({ error: "Update failed" }); }
});

app.delete('/api/admin/vendors/:id', isAdmin, async (req, res) => {
    try {
        const { id } = req.params;
        await Vendor.destroy({ where: { id } });
        res.json({ message: "Vendor deleted successfully" });
    } catch (err) { res.status(500).json({ error: "Delete failed" }); }
});

app.get('/api/admin/feedback', isAdmin, async (req, res) => {
    try {
        const feedbacks = await Feedback.findAll({ order: [['createdAt', 'DESC']] });
        res.json(feedbacks);
    } catch (err) { res.status(500).json({ error: "Failed to fetch feedback" }); }
});

app.delete('/api/admin/feedback/:id', isAdmin, async (req, res) => {
    try {
        const { id } = req.params;
        await Feedback.destroy({ where: { id } });
        res.json({ message: "Feedback deleted successfully" });
    } catch (err) { res.status(500).json({ error: "Failed to delete feedback" }); }
});

// --- 7. VENDOR MATCHING ---

app.get('/api/vendors/match/:category', async (req, res) => {
    try {
        const { category } = req.params;
        const userCity = req.query.city || "";
        const formattedCategory = category.split('-').map(word => word.charAt(0).toUpperCase() + word.slice(1)).join(' ');

        const vendors = await Vendor.findAll({ where: { skill_category: formattedCategory } });
        const matched = vendors.map(v => {
            const vendorCity = v.location || "";
            const score = stringSimilarity.compareTwoStrings(userCity.toLowerCase(), vendorCity.toLowerCase());
            return {
                ...v.toJSON(),
                isLocal: score > 0.6 || vendorCity.toLowerCase().includes(userCity.toLowerCase())
            };
        });
        res.json(matched);
    } catch (err) { res.status(500).json({ error: "Matching failed" }); }
});

app.post('/api/vendor/track-click/:id', async (req, res) => {
    try {
        const vendor = await Vendor.findByPk(req.params.id);
        if (vendor) {
            await vendor.increment('order_clicks');
            res.json({ success: true });
        } else res.status(404).json({ error: "Vendor not found" });
    } catch (err) { res.status(500).json({ error: "Tracking failed" }); }
});

// --- VENDOR DASHBOARD ---

app.get('/api/vendor/profile', requireAuth, async (req, res) => {
    try {
        const vendor = await Vendor.findOne({ where: { email: req.user.email } });
        if (!vendor) return res.status(404).json({ error: "Vendor not found" });
        res.json(vendor);
    } catch (err) { res.status(500).json({ error: "Failed to load profile" }); }
});

app.put('/api/vendor/update', requireAuth, async (req, res) => {
    try {
        const vendor = await Vendor.findOne({ where: { email: req.user.email } });
        if (!vendor) return res.status(404).json({ error: "Vendor not found" });
        await vendor.update({ products_offered: req.body.products_offered });
        res.json(vendor);
    } catch (err) { res.status(500).json({ error: "Update failed" }); }
});

// --- 8. COURSE ROUTES (CRUD) ---

app.get('/api/courses', async (req, res) => {
    try {
        const courses = await Course.findAll({ order: [['createdAt', 'DESC']] });
        res.json(courses);
    } catch (err) { res.status(500).json({ error: "Error fetching courses" }); }
});

app.post('/api/courses', canManageCourses, uploadFields, async (req, res) => {
    try {
        const { title, category, level, price, amount, authorEmail, quiz } = req.body;
        const imagePath = req.files['image'] ? `/uploads/${req.files['image'][0].filename}` : null;
        
        const videoPaths = [];
        for (let i = 0; i < 5; i++) {
            const field = `video_${i}`;
            videoPaths.push(req.files[field] ? `/uploads/${req.files[field][0].filename}` : null);
        }

        const newCourse = await Course.create({
            title, category, level, price, amount: price === 'Free' ? "" : amount, authorEmail,
            image: imagePath,
            videos: JSON.stringify(videoPaths),
            quiz: typeof quiz === 'string' ? quiz : JSON.stringify(quiz)
        });
        res.status(201).json(newCourse);
    } catch (err) { res.status(400).json({ error: "Error creating course" }); }
});

app.put('/api/courses/:id', canManageCourses, uploadFields, async (req, res) => {
    try {
        const { id } = req.params;
        const { title, category, level, price, amount, quiz } = req.body;
        
        const course = await Course.findByPk(id);
        if (!course) return res.status(404).json({ error: "Course not found" });

        if (req.userEmail !== course.authorEmail && req.userEmail !== 'admin@gmail.com') {
            return res.status(403).json({ error: "Unauthorized to edit this course" });
        }

        let imagePath = course.image;
        if (req.files && req.files['image']) {
            imagePath = `/uploads/${req.files['image'][0].filename}`;
        }

        let videoPaths = [];
        try {
            videoPaths = JSON.parse(course.videos || "[]");
        } catch (e) {
            videoPaths = Array(5).fill(null);
        }

        if (req.files) {
            for (let i = 0; i < 5; i++) {
                const field = `video_${i}`;
                if (req.files[field]) {
                    videoPaths[i] = `/uploads/${req.files[field][0].filename}`;
                }
            }
        }

        await course.update({
            title: title || course.title,
            category: category || course.category,
            level: level || course.level,
            price: price || course.price,
            amount: price === 'Free' ? "" : (amount !== undefined ? amount : course.amount),
            image: imagePath,
            videos: JSON.stringify(videoPaths),
            quiz: typeof quiz === 'string' ? quiz : JSON.stringify(quiz)
        });

        res.json({ message: "Course updated successfully", course });
    } catch (err) {
        console.error("Update Error:", err);
        res.status(500).json({ error: "Error updating course" });
    }
});

app.delete('/api/courses/:id', canManageCourses, async (req, res) => {
    try {
        const course = await Course.findByPk(req.params.id);
        if (!course) return res.status(404).json({ error: "Course not found" });
        if (req.userEmail === course.authorEmail || req.userEmail === 'admin@gmail.com') {
            await course.destroy();
            res.json({ message: "Course deleted" });
        } else res.status(403).json({ error: "Unauthorized" });
    } catch (err) { res.status(500).json({ error: "Error deleting" }); }
});

// --- 9. FEEDBACK & ENROLLMENT ---

app.post('/api/feedback', async (req, res) => {
    try {
        const { email, rating, comment, type } = req.body;
        if (!email || !comment || !rating) return res.status(400).json({ error: "Missing fields" });
        await Feedback.create({ user_email: email, rating, comment, type });
        res.status(201).json({ message: "Feedback submitted! Thank you." });
    } catch (err) { res.status(500).json({ error: "Failed to save feedback" }); }
});

app.post('/api/enroll', requireAuth, async (req, res) => {
    try {
        const { courseId } = req.body;
        const userEmail = req.user.email;
        const [enrollment, created] = await Enrollment.findOrCreate({
            where: { user_email: userEmail, course_id: courseId },
            defaults: { status: 'learning', score: 0 }
        });
        res.status(200).json({ message: created ? "Enrolled" : "Already Enrolled" });
    } catch (err) { res.status(500).json({ error: err.message }); }
});

app.get('/api/my-enrollments/:email', requireAuth, async (req, res) => {
    try {
        const enrollments = await Enrollment.findAll({
            where: { user_email: req.user.email },
            include: [{ model: Course }]
        });
        res.json(enrollments.filter(e => e.Course).map(e => ({ 
            ...e.Course.get({ plain: true }), 
            status: e.status, 
            score: e.score 
        })));
    } catch (err) { res.status(500).json({ error: err.message }); }
});

app.post('/api/complete-course', requireAuth, async (req, res) => {
    try {
        const { courseId, score } = req.body;
        const userEmail = req.user.email;
        const enrollment = await Enrollment.findOne({ 
            where: { user_email: userEmail, course_id: courseId } 
        });

        if (enrollment) {
            await enrollment.update({ status: 'completed', score: score });
            res.json({ message: "Course marked as completed!" });
        } else {
            res.status(404).json({ error: "Enrollment not found" });
        }
    } catch (err) {
        res.status(500).json({ error: "Failed to update status" });
    }
});

// --- 10. AUTH ROUTES ---

app.post('/api/register', async (req, res) => {
    try {
        const { name, email, password, city } = req.body;
        if (String(email).trim().toLowerCase() === ADMIN_EMAIL) return res.status(403).json({ error: "This email is reserved." });
        const hashedPassword = await bcrypt.hash(password, 10);
        const newUser = await User.create({ name, email, password: hashedPassword, city: city || 'Chennai' });
        res.status(201).json({ name: newUser.name, email: newUser.email });
    } catch (err) { res.status(400).json({ error: "Registration failed." }); }
});

app.post('/api/login', async (req, res) => {
    try {
        const { email, password } = req.body;
        const user = await User.findOne({ where: { email } });
        if (user && await bcrypt.compare(password, user.password)) {
            res.json({ name: user.name, email: user.email, city: user.city, token: createToken(user.email, JWT_SECRET) });
        } else res.status(400).json({ error: "Invalid credentials" });
    } catch (err) { res.status(500).json({ error: "Login error" }); }
});

// --- 11. SERVER STARTUP ---

async function startServer() {
    try {
        await sequelize.authenticate();
        await sequelize.sync(); 
        if (ADMIN_PASSWORD) {
            await User.findOrCreate({
                where: { email: ADMIN_EMAIL },
                defaults: { name: 'Admin', password: await bcrypt.hash(ADMIN_PASSWORD, 10) }
            });
        }
        console.log("✅ Database synced");
        app.listen(PORT, () => console.log(`🚀 Server running on http://localhost:${PORT}`));
    } catch (error) { 
        console.error('❌ Database error:', error); 
    }
}

startServer();