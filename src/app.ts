import express, { Request, Response, NextFunction } from 'express';
import path from 'path';
import bodyParser from 'body-parser';
import methodOverride from 'method-override';
import dotenv from 'dotenv';
import expressLayouts from 'express-ejs-layouts';
import db from './config/database';
import postRoutes from './routes/postRoutes';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;

// conectar DB
db.connect().catch(err => {
    console.error('Erro ao conectar no BD', err);
    process.exit(1);
});

//view engine
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));
app.use(expressLayouts);

// static
app.use(express.static(path.join(__dirname, 'public')));

// middlewares
app.use(bodyParser.urlencoded({extended: true}));
app.use(bodyParser.json());
app.use(methodOverride('_method'));

// rotas
app.get('/', (req: Request, res: Response) => res.redirect('/posts'));
app.use('/posts', postRoutes);

// error handler
app.use((err:any, req: Request, res: Response, next: NextFunction) => {
    console.error('Unhandled error', err);
    res.status(500).send('erro interno');
});

app.listen(PORT, () => console.log(`Server is running on port ${PORT}`));

