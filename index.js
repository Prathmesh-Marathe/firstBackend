require('dotenv').config()

const express = require('express')
const app = express()
const port = process.env.PORT

app.get('/', (req, res) => {
    res.send('Hello World!')
})

app.get('/twitter', (req, res) => {
    res.send('Twitter opened!')
})
app.get('/login', (req, res) => {
    res.send('<h1>Please Login</h1>')
})

app.listen(port, ()=> {
    console.log(`App is listening at port ${port}`)
})