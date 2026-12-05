import mongoose from "mongoose";

const messageSchema = new mongoose.Schema(
    {
        role: {
            type: String,
            enum: ["user", "assistant"],
            required: true,
        },
        content: {
            type: String,
            required: true,
        },
    },
    {
        _id: false, // Disable _id for subdocuments
    }
);

const chatSessionSchema = new mongoose.Schema(
    {
        userId: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
            default: null,
            index: true,
        },
        materialId: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "Material",
            default: null,
            index: true,
        },
        level: {
            type: String,
            enum: ["eli5", "intermediate", "deep"],
            default: "intermediate",
        },
        messages: {
            type: [messageSchema],
            default: [],
        },
    },
    {
        timestamps: true,
    }
);

export default mongoose.model('ChatSession', chatSessionSchema);