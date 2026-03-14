import { getAllPosts } from "@/features/blogs/data/posts";
import BlogGrid from "./blog-grid";

const BlogsPage = () => {
    const allPosts = getAllPosts();

    return (
        <div className="mt-10 text-left min-h-screen">
            <h1 className="text-5xl font-extrabold tracking-tighter">
                Blogs
            </h1>
            <p className="mt-3 text-md text-slate-500 dark:text-slate-400 leading-none">
                A collection of articles on development, design, and ideas.{" "}
            </p>
            <p className="mt-2 md:mt-0 text-md text-slate-500 dark:text-slate-400 leading-none">
                I share my learnings, ideas, and experiences here.
            </p>
            <div className="my-5 border" />
            <BlogGrid posts={allPosts} />
        </div>
    );
};

export default BlogsPage;
