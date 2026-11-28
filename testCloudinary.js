
import "dotenv/config";
import { v2 as cloudinary } from "cloudinary";

cloudinary.config({
    cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
    api_key: process.env.CLOUDINARY_API_KEY,
    api_secret: process.env.CLOUDINARY_API_SECRET,
});

try {
    const result = await cloudinary.uploader.upload("./obitoqoute.jpg", {
        resource_type: "image",
        upload_preset: "ml_default",
    });

    console.log("SUCCESS:", result.secure_url);

} catch (error) {
    console.log("UPLOAD ERROR:", error);
}
