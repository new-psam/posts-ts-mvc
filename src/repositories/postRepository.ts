import Post from '../models/Post';
import { IPost } from '../models/Post';
import { Document } from 'mongoose';

export default {
    create: async (data: Partial<IPost>) => {
        return await Post.create(data);
    },
    
    findAll: async (filter = {}, options: {sort?: any; limit?: number; skip?: number } = {}) => {
        const query = Post.find(filter as any);
        if (options.sort) query.sort(options.sort);
        if (options.limit) query.limit(options.limit);
        if (options.skip) query.skip(options.skip);
        return await query.exec();
    },

    findById: async (id: string) => {
        return await Post.findById(id).exec();
    },

    updateById: async (id: string, data: Partial<IPost>) => {
        return await Post.findByIdAndUpdate(id, data, {new: true, runValidators: true}).exec();
    },
    deleteById: async (id: string) => {
        return await Post.findByIdAndDelete(id).exec();
    }
};