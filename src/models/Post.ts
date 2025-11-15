import { Schema, model, Document } from 'mongoose';

export interface IPost extends Document {
    title: string;
    content: string;
    author: string;
    published: boolean;
    createdAt: Date;
    updatedAt: Date;
}

const PostSchema = new Schema<IPost>(
    {
        title: {type: String, required: true},
        content: {type: String, required: true},
        author: {type: String, required: true},
        published: {type: Boolean, default: false}
    },
    { timestamps: true}
);

export default model<IPost>('Post', PostSchema);