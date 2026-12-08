import {prisma} from "./prisma";

export async function getPosts() {

    return await prisma.post.findMany({
        orderBy: { createdAt: "desc"},
        include: { author: { select: { id: true, name: true } } },
    });
}

export async function getPostById(id) {

    return prisma.post.findUnique({
        where: {id: Number(id)},
        include: { author: {select: { id: true, name: true } } },
    })
}

export async function addPost({title, body, authorId}) {

    return prisma.post.create({
        data: {title, body, authorId}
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