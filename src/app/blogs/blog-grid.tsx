"use client";

import { motion } from "motion/react";
import MinimalCard, { MinimalCardDescription, MinimalCardImage, MinimalCardTitle } from "@/components/ui/minimal-card";
import dayjs from "dayjs";
import Link from "next/link";
import type { Post } from "@/features/blogs/types/post";

export default function BlogGrid({ posts }: { posts: Post[] }) {
    return (
        <div className="my-5 grid grid-cols-1 gap-4 md:grid-cols-2">
            {posts.map((blog, index) => (
                <motion.div
                    key={index}
                    initial={{ opacity: 0, scale: 0.9, y: 20 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    transition={{
                        duration: 0.4,
                        delay: index * 0.1,
                        ease: [0.25, 0.46, 0.45, 0.94],
                    }}
                >
                    <Link href={`/blogs/${blog.slug}`}>
                        <MinimalCard className="cursor-pointer group h-full">
                            <MinimalCardImage
                                className="h-[320px]"
                                src={blog.metadata.image ?? ""}
                                alt={blog.metadata.title}
                            />
                            <MinimalCardTitle className="group-hover:underline-offset-2 group-hover:underline">
                                {blog.metadata.title}
                            </MinimalCardTitle>
                            <MinimalCardDescription className="mt-2">
                                {dayjs(blog.metadata.createdAt).format("DD MMM YYYY")}
                            </MinimalCardDescription>
                        </MinimalCard>
                    </Link>
                </motion.div>
            ))}
        </div>
    );
}
