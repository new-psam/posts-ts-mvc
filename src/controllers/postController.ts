import { Request, Response } from 'express';
import postService from '../services/postService';

export default {
    // listar todos
    index: async (req: Request, res: Response) => {
        try {
            const posts = await postService.listPosts(req.query);
            res.render('index', { posts });
        } catch (err: any) {
            console.error(err);
            res.status(500).send(err.message || 'Erro interno');
        }
    },

    // form para criar
    newForm: (req: Request, res: Response) => {
        res.render('new', { form: { }});
    },

    // criar
    create: async (req: Request,  res: Response) => {
        try {
            await postService.createPost(req.body);
            res.redirect('/posts');
        } catch (err: any) {
            console.error(err);
            res.status(err.status || 400).render('new', { error: err.message, form: req.body });
        }
    },

    // mostrar um usuário
    show: async (req: Request, res: Response) => {
        try{
            const post = await postService.getPost(req.params.id);
            res.render('show', { post });
        } catch (err: any) {
            console.error(err);
            res.status(err.status || 404).send(err.message || 'Post não encontrado!');
        }
    },

    // form editar
    editForm: async (req: Request, res: Response) => {
        try{
            const post = await postService.getPost(req.params.id);
            res.render('edit', { post });
        } catch (err:any) {
            console.error(err);
            res.status(err.status || 404).send(err.message || 'Post não encontrado!');
        }
    },

    // atualizar Post
    update: async (req: Request, res: Response) => {
        try{
            await postService.updatePost(req.params.id, req.body);
            res.redirect('/posts');
        } catch (err:any) {
            console.error(err);
            res.status(err.status || 400).render('edit', { error: err.message, post: {_id: req.params.id, ...req.body}});
        }
    },

    // deletar Post
    delete: async (req: Request, res: Response) => {
        try {
            await postService.deletePost(req.params.id);
            res.redirect('/posts');
        } catch (err: any){
            console.error(err);
            res.redirect('/posts');
        }
    },

    // API JSON examples
    apiList: async (req: Request, res: Response) => {
        try {
        const posts = await postService.listPosts(req.query);
        res.json(posts);
        } catch (err: any) {
        res.status(500).json({ error: err.message });
        }
    },

    apiCreate: async (req: Request, res: Response) => {
        try {
        const post = await postService.createPost(req.body);
        res.status(201).json(post);
        } catch (err: any) {
        res.status(err.status || 400).json({ error: err.message });
        }
    }
}