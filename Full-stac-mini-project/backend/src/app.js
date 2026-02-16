import express from 'express';
import multer from 'multer';
import { uploadImage } from './services/storage.service.js';
import PostModel from './models/post.model.js';
import cors from 'cors';
const app = express();


const upload = multer({storage: multer.memoryStorage()});
app.use(cors());
app.use(express.json());

app.post('/create-post', upload.single('image'), async(req, res) => {
    const { caption } = req.body;
    const result = await uploadImage(req.file.buffer);

    await PostModel.create({
      image: result.url,
      caption,
    })

   res.json({message: 'Post created successfully', image: result});
});

app.get('/posts', async(req, res) => {
    const posts = await PostModel.find().sort({ createdAt: -1 });
    res.json(posts);
})


export default app;
