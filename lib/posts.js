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

export async function updatePost(id, {title, body}) {
    return prisma.post.update({
        where: {id: Number(id)},
        data: {title, body}
    })
}

export async function deletePost(id) {
   return prisma.post.delete({
       where: {id: Number(id)},
   })
}