import mongoose from "mongoose";

const ratingSchema = new mongoose.Schema({
    doctorId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "doctor",
        required: true
    },
    userId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "user",
        required: true
    },
    rating: {
        type: Number,
        required: true,
        min: 1,
        max: 5
    },
    review: {
        type: String
    }
}, { timestamps: true });

const ratingModel = mongoose.models.rating || mongoose.model("rating", ratingSchema);

export default ratingModel;