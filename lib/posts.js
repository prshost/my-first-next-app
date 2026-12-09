import {prisma} from "./prisma";

const PAGE_SIZE = 5;
export async function getPosts({query= "", page= 1} = {}) {

    const where = query ? {
        title: {
            contains: query
        }
    }: {}

    const [posts, totalCount] = await Promise.all([
         prisma.post.findMany({
            where,
            orderBy: { createdAt: "desc"},
            include: { author: { select: { id: true, name: true } } },
            skip: (Number(page) - 1) * PAGE_SIZE,
            take: PAGE_SIZE,
        }),
         prisma.post.count({where}),
    ])

    const totalPage = Math.max(1, (totalCount / PAGE_SIZE))

    return {posts, totalPage, currentPage:page}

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

export async function getPostsByUser(userId) {

    if (!userId) return [];

    return await prisma.post.findMany({
        where: {
            authorId: userId,
        },
        orderBy: { createdAt: "desc"},
    })
}