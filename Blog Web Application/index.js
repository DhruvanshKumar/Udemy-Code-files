import express from "express";
import path from "path";
import { fileURLToPath } from "url";

const app = express();
const port = 3000;

// Fix __dirname for ES modules
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Middleware
app.use(express.urlencoded({ extended: true }));
app.use(express.static("public"));

// Temporary storage
let posts = [];

// Home page
app.get("/", (req, res) => {
  res.render("index.ejs", { posts: posts });
});

// Create post page
app.get("/create", (req, res) => {
  res.render("create.ejs");
});

// Submit post
app.post("/submit", (req, res) => {
  const post = {
    id: Date.now(),
    title: req.body.title,
    content: req.body.content,
  };

  posts.push(post);
  res.redirect("/");
});

// View individual post
app.get("/post/:id", (req, res) => {
  const id = parseInt(req.params.id);
  const post = posts.find((p) => p.id === id);

  res.render("post.ejs", { post: post });
});

app.listen(port, () => {
  console.log(`Server running on port ${port}`);
});
