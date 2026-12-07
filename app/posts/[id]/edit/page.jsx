import {getPostById} from "../../../../lib/posts";
import {notFound} from "next/navigation";
import EditPostForm from "./edit-post-form";

export default async function editPage({ params }) {

    const { id } = await params;

    const post = await getPostById(id)

    if (!post) {
        notFound()
    }

    return (
        <div>
            <h1>ویرایش پست</h1>
            <EditPostForm post={post} />
        </div>
    )
}