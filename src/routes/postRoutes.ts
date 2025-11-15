import { Router } from 'express';
import postController from '../controllers/postController';

const router = Router();

// Rotas Estáticas / API
router.get('/new', postController.newForm);
router.get('/api/list', postController.apiList);
router.post('/api', postController.apiCreate);


//Views
router.get('/', postController.index);
router.post('/', postController.create);
router.get('/:id', postController.show);
router.get('/:id/edit', postController.editForm);
router.put('/:id', postController.update);
router.delete('/:id', postController.delete);



export default router;