import { promises as fs } from "fs";
import path from "path";

const filePath = path.join(process.cwd(), "data", "posts.json");

export async function getPosts() {
    try {
        const data = await fs.readFile(filePath, "utf-8");
        return JSON.parse(data);
    } catch {
        return [];
    }
}

export async function getPostById(id) {
    const posts = await getPosts();
    return posts.find((post) => post.id === id);
}

export async function addPost({ title, body }) {
    const posts = await getPosts();

    const newPost = {
        id: Date.now().toString(),
        title,
        body,
        createdAt: new Date().toISOString(),
    };

    posts.push(newPost);

    await fs.mkdir(path.dirname(filePath), { recursive: true });
    await fs.writeFile(filePath, JSON.stringify(posts, null, 2));

    return newPost;
}