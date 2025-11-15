import postRepo from '../repositories/postRepository'; 

export default {
    listPosts: async (query: any = []) => {
        const filter: any = {};
        if (query.published !== undefined) filter.published = query.published === 'true';
        const sort = { createdAt: -1};
        return await postRepo.findAll(filter, { sort });
    },

    getPost: async (id: string) => {
        const post = await postRepo.findById(id);
        if (!post) {
            const err: any = new Error('Post não encontrado!');
            err.status = 404;
            throw err;
        }
        return post;
    },

    createPost: async (data: any) => {
        if (!data.title || !data.content || !data.author) {
            const err: any = new Error('Dados incompletos!');
            err.status = 400;
            throw err;
        }
        const payload = {
            title: data.title,
            content: data.content,
            author: data.author,
            published: data.published === 'true' || data.published === true
        };
        return await postRepo.create(payload);
    },

    updatePost: async (id: string,data: any) => {
        return await postRepo.updateById(id, data);
    },

    deletePost: async (id: string) => {
        return await postRepo.deleteById(id);
    }

};