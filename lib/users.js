import {prisma} from "@/lib/prisma";


export async function findUserById(id) {
    return await prisma.user.findUnique({
        where: {
            id: Number(id)
        }
    });
}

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

export async function updateUser(userId, data) {

    if (!userId) {
        throw new Error("شناسهٔ کاربر نامعتبر است.");
    }

    return await prisma.user.update({
        where: { id: userId },
        data
    })
}

export async function changePassword(userId, hashPassword) {

    if (!userId) {

        throw new Error("برای تغییر پسورد لطف ابتدا وارد حساب خود شوید!")
    }

    if (!hashPassword) {

        throw new Error("اطلاعات لازم برای تغییر رمز عبور کامل نیست.");
    }

    await prisma.user.update({
        where: { id: Number(userId) },
        data: {password: hashPassword},
    })

}

export async function updateUserAvatar(userId, avatarUrl) {

    if (!userId || !avatarUrl) {

        throw new Error("اطلاعات لازم برای بهروزرسانی تصویر پروفایل کامل نیست.")
    }

    return await prisma.user.update({
        where: {id: Number(userId) },
        data: {avatarUrl: avatarUrl},
        select: { avatarUrl: true }
    })
}