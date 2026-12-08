import {prisma} from "@/lib/prisma";

export function findUserByEmail(email) {

    return prisma.user.findUnique({
        where: { email }
    })
}

export function createUser({name, email, password}) {

    return prisma.user.create({
        data: {name: name, email: email, password: password}
    })
}