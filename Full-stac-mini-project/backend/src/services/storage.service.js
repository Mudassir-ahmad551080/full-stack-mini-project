import { ImageKit } from "@imagekit/nodejs/client.js";
import dotenv from 'dotenv';
dotenv.config();

const imagekit = new ImageKit({
    privateKey:process.env.IMAGEKIT_PRIVATE_KEY,
});



export async function uploadImage(buffer) {
    const result = await imagekit.files.upload({
        file: buffer.toString('base64'),
        fileName: 'image.jpg',
    });
    return result;
}


