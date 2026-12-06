"use server"

import {createContact} from "../../lib/contact";

export async function submitContactForm(prevState, formData) {

    const name = formData.get("name");
    const message = formData.get("message");

    if (name === "" || message === "") {

        return { success: false, error: "لطفاً تمام فیلدها را تکمیل کنید." };
    }

    createContact({name, message});

    return { success: true, error: "پیام شما با موفقیت ثبت شد." };
}