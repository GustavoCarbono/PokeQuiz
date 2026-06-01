const express = require('express');
const path = require('path');
const app = express();

app.set('view engine', 'jade');
app.set('views', path.join(__dirname, 'views'));

app.use(express.json());
app.use(express.urlencoded({extended: false}));
app.use(express.static(path.join(__dirname, 'public')));

app.get('/', (req, res) => {
    res.render('index');
});
  
app.listen(3000, console.log("rodando na porta 3000"));
