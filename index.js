import express from 'express';

const app = express();

app.get('/', (_req, res) => {
    res.send('Howdy from the classroom');
});

app.listen(3005);
