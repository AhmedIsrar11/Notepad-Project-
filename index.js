const express = require('express')
const app = express()
const path = require('path')
const fs = require('fs')
const { log } = require('console')



app.set('view engine', 'ejs')
// .set is used to change the built in setting of Express JS

app.use(express.json());
app.use(express.urlencoded({extended : true}));
// Middleware registration 

app.use(express.static(path.join(__dirname, "public")))
// Middleware and function

app.get("/", function(req, res){
    // files wala folder read kry ga
    fs.readdir("./files", function(err, files){
        res.render("index", {files: files})
    })
})


app.post("/create", function(req, res){
    fs.writeFile(`./files/${req.body.title.split(' ').join('')}.txt`, req.body.details, function(err){},
        res.redirect("/"))
})

app.get("/files/:filename", function(req, res){
    // files waly folder mein file read kry ga
    fs.readFile(`./files/${req.params.filename}`, "utf-8", function(err, filedata){
        res.render('show', {filename: req.params.filename, filedata: filedata})
    })
})

app.get("/edit/:filename", function(req, res){
    fs.readFile(`./files/${req.params.filename}`, "utf-8", function(err, filedata){
        res.render('edit', {filename: req.params.filename})
    })
})

app.post("/edit", function(req, res){
    fs.rename(`./files/${req.body.previous}`, `./files/${req.body.newName}`, function(err){
        res.redirect('/');
    })
})

app.get("/edit-text/:filename", function(req, res){
    fs.readFile(`./files/${req.params.filename}`, "utf-8", function(err, filedata){
        res.render('edit-text', {filename: req.params.filename, filedata: filedata})
    })
})

app.post("/edit-text/:filename", function(req, res){
    fs.writeFile(`./files/${req.params.filename}`, req.body.filedata, function(err){
        res.redirect('/');
    })
})


app.listen(3000)