import express from 'express';
import fs from 'fs';
import axios from 'axios';

const app = express();

app.get('/', (request, response) => {
    response.json('This is Home page of a sample express Project')
});

app.get('/products', async (request, response) => {
    const apiResponse = await axios.get('https://fakestoreapi.com/products');
    response.json(apiResponse.data);
});

app.get('/products/:id', async (req, res) => {
    const id = Math.floor(Math.random() * 10);
    const apiResponse = await axios.get(`https://fakestoreapi.com/products/${id}`);
    res.json(apiResponse.data);
});

app.get('/file', (req, res) => {
    fs.readFile('text.txt', 'utf8', (error, data) => {
        if (error) throw error;
        res.json(data)
    })
})

app.listen(4000, () => console.log("Server is running on http://localhost:4000"));