// server.js
import express from 'express';
import cors from 'cors';
import mongoose from 'mongoose';
import multer from 'multer';
import fs from 'fs';
import dotenv from 'dotenv';
import path from 'path';


dotenv.config();
const app = express();
const PORT = process.env.PORT || 5000;


app.use(cors({ origin: 'http://localhost:5173' })); // allow frontend dev server
app.use(express.json({ limit: '30mb' }));
app.use('/uploads', express.static(path.join(process.cwd(), 'uploads')));


mongoose.connect(process.env.MONGO_URL, { useNewUrlParser: true, useUnifiedTopology: true })
.then(() => console.log('MongoDB Connected'))
.catch(err => console.error('MongoDB connection error', err));


const Member = mongoose.model('Member', new mongoose.Schema({ name: String, email: String }));
const Announcement = mongoose.model('Announcement', new mongoose.Schema({ title: String, message: String, createdAt: { type: Date, default: Date.now } }));
const Note = mongoose.model('Note', new mongoose.Schema({ title: String, filename: String, path: String, uploadedAt: { type: Date, default: Date.now } }));


const storage = multer.diskStorage({
destination: (req, file, cb) => {
const dir = 'uploads/notes';
if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });
cb(null, dir);
},
filename: (req, file, cb) => cb(null, Date.now() + '-' + file.originalname)
});
const upload = multer({ storage });


app.get('/', (req, res) => res.send('NGOMA Backend Running'));


// Members
app.get('/members', async (req, res) => res.json(await Member.find()));
app.post('/members', async (req, res) => res.json(await Member.create(req.body)));
app.delete('/members/:id', async (req, res) => { await Member.findByIdAndDelete(req.params.id); res.json({ success: true }); });


// Announcements
app.get('/announcements', async (req, res) => res.json(await Announcement.find().sort({ createdAt: -1 })));
app.post('/announcements', async (req, res) => res.json(await Announcement.create(req.body)));
app.delete('/announcements/:id', async (req, res) => { await Announcement.findByIdAndDelete(req.params.id); res.json({ success: true }); });


// Notes
app.get('/notes', async (req, res) => res.json(await Note.find().sort({ uploadedAt: -1 })));
app.post('/notes', upload.single('file'), async (req, res) => {
const saved = await Note.create({ title: req.body.title, filename: req.file.originalname, path: req.file.path });
res.json(saved);
});
app.delete('/notes/:id', async (req, res) => { const note = await Note.findById(req.params.id); if (note && fs.existsSync(note.path)) fs.unlinkSync(note.path); await Note.findByIdAndDelete(req.params.id); res.json({ success: true }); });


app.listen(PORT, () => console.log(`Server running on port ${PORT}`));