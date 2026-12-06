import { prisma } from "./prisma";

export async function createContact({ name, message }) {
    return await prisma.contact.create({
        data: {
            name,
            message,
        },
    });
}