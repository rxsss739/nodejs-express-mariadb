const express = require('express');
const app = express();
const {
    getNews,
    getNewsById,
    createNews,
    deleteNewsById,
    updateNews
} = require('./database');

const { body, validationResult } = require('express-validator');

app.set('view engine', 'ejs');

app.use(express.urlencoded({ extended: false }));

app.get('/', async (req, res) => {
    const news = await getNews();

    res.render('index', {
        title: 'Avaleht',
        news: news,
        msg: req.query.msg
    });
});

app.get('/news/:id', async (req, res) => {
    const id = req.params.id;
    const news = await getNewsById(id);

    res.render('news', {
        title: news.title,
        news
    });
});

app.get('/lisaUudis', (req, res) => {
    res.render('addNews', { errors: [], values: {} });
});

app.post(
    '/news/create',
    body('title').trim().notEmpty().withMessage('Pealkiri on kohustuslik'),
    body('content').trim().notEmpty().withMessage('Sisu on kohustuslik'),

    async (req, res) => {

        const errors = validationResult(req);
        if (!errors.isEmpty()) {
            console.log(errors.array());
            return res.render('addNews', {
                errors: errors.array(),
                values: req.body
            });
        }

        const { title, content } = req.body;
        const functionCall = await createNews(title, content);
        if (functionCall) {
            res.redirect('/?msg=success');
        } else {
            res.redirect('/?msg=failed');
        }
    });

app.get('/news/delete/:id', async (req, res) => {
    const id = req.params.id;
    const functionCall = await deleteNewsById(id);

    if (functionCall) {
        res.redirect('/?msg=success');
    } else {
        res.redirect('/?msg=failed');
    }
});

app.get('/news/edit/:id', async (req, res) => {
    const id = req.params.id;
    const news = await getNewsById(id);
    res.render('edit', { news });
});

app.post('/news/edit/:id', async (req, res) => {
    const id = req.params.id;
    const { title, content } = req.body;
    const functionCall = await updateNews(id, title, content);

    if (functionCall) {
        res.redirect('/?msg=success');
    } else {
        res.redirect('/?msg=failed');
    }
});

app.use((req, res) => {
    res.status(404).render('404', { title: 'Lehte ei leitud' });
});

app.listen(3000);