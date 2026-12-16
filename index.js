import express from "express";
import bodyParser  from "body-parser";
import multer from "multer";
import path from "path";



const app = express();
const storage = multer.diskStorage({
    destination: (req, file, cb ) => {
        cb(null, "public/uploads/");
    },

    filename: (req, file, cb) => {
        cb(null, Date.now() + path.extname(file.originalname));
    }
});

const upload = multer ({ storage: storage});

const port = 3000;
const posts = [];

app.set("view engine", "ejs");

app.use(express.static("public"));

app.use(bodyParser.urlencoded({ extended: true }));

app.get("/", (req, res) => {
    res.render("home.ejs", {
        posts: posts
    });
});

app.get("/create", (req, res) => {
    res.render("create.ejs");
});

app.get("/edit/:id", (req, res) => {
    const post = posts.find(p => p.id == req.params.id);

    res.render("edit.ejs", {
        post: post
    });
});

app.get("/about", (req, res) => {
    res.render("about.ejs");
});

app.post("/edit/:id", upload.single("image"), (req, res) => {
    const post = posts.find(p => p.id == req.params.id);

    post.title = req.body.title;
    post.content = req.body.content;
    console.log("EDIT FILE:", req.file);

    if (req.file) {
        post.image = "/uploads/" + req.file.filename
    }

    res.redirect("/");
});

app.post("/delete/:id", (req, res) => {
    const postIndex = posts.findIndex(p => p.id == req.params.id);

    if (postIndex !== -1) {
        posts.splice(postIndex, 1);
    }

    res.redirect("/");
});

app.post("/create", upload.single("image"), (req, res) => {
    console.log("BODY:", req.body, "FILE:",req.file);
    const newPost = {
        id: Date.now(),
        title: req.body.title,
        content: req.body.content,
        image: req.file ? "/uploads/" + req.file.filename : null
    };

    posts.push(newPost);

    res.redirect("/");
});



app.listen(process.env.PORT || 3000, () => {
  console.log(`Server running on port ${port}`);
});
