import express from 'express';
import multer from 'multer';
import fs from 'fs';
import path from 'path';
import File from '../models/File.js';

const router = express.Router();

const storage = multer.diskStorage({
    destination: (req, file, cb) => {
        const dir = path.join(process.cwd(), 'uploads', String(req.user.id));
        fs.mkdirSync(dir, { recursive: true });
        cb(null, dir);
    },
    filename: (req, file, cb) => {
        const stamp = Date.now();
        cb(null, `${stamp}-${file.originalname}`);
    }
});
const upload = multer({ storage });

router.get('/files', async (req, res) => {
    const files = await File.find({ owner: req.user.id }).sort({ createdAt: -1 });
    res.json(files);
});

router.post('/upload', upload.single('file'), async (req, res) => {
    const { originalname, path: p, mimetype, size } = req.file;
    const rec = await File.create({
        owner: req.user.id,
        originalName: originalname,
        path: p,
        size, mimeType: mimetype
    });
    res.json(rec);
});

router.get('/files/:id/download', async (req, res) => {
    const file = await File.findOne({ _id: req.params.id, owner: req.user.id });
    if (!file) return res.status(404).json({ message: 'Not found' });
    res.download(file.path, file.originalName);
});

router.delete('/files/:id', async (req, res) => {
    const file = await File.findOne({ _id: req.params.id, owner: req.user.id });
    if (!file) return res.status(404).json({ message: 'Not found' });
    try { fs.unlinkSync(file.path); } catch { }
    await file.deleteOne();
    res.json({ message: 'Deleted' });
});

export default router;
