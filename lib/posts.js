import {prisma} from "./prisma";

export async function getPosts() {

    return await prisma.post.findMany({
        orderBy: { createdAt: "desc"},
    });
}

export async function getPostById(id) {

    return prisma.post.findUnique({
        where: {id: Number(id)},
    })
}

export async function addPost({title, body}) {

    return prisma.post.create({
        data: {title, body}
    });
}