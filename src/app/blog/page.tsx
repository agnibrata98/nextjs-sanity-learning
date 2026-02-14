import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { client } from "@/sanity/lib/client";
import { type SanityDocument } from "next-sanity";
import Image from "next/image";
import Link from "next/link";

const POSTS_QUERY = `*[
  _type == "post"
  && defined(slug.current)
]|order(publishedAt desc)[0...12]{_id, title, slug, "mainImage": mainImage.asset->url, publishedAt, "authorName": author->name, "authorImage": author->image.asset->url, "categories": categories[]->title}`;
const options = { next: { revalidate: 30 } };
async function BlogPage() {
    const posts = await client.fetch<SanityDocument[]>(POSTS_QUERY, {}, options);
    console.log(posts);
    return (
        <div className="container mx-auto py-12 px-4">
            <div className="mb-12 text-center">
                <h1 className="text-4xl font-bold tracking-tight">Latest Blogs</h1>
                <p className="text-muted-foreground mt-2">
                    Insights and tutorials from our team
                </p>
            </div>

            <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
                {posts.map((post) => (
                    <Link key={post._id} href={`/blog/${post.slug.current}`}>
                        <Card className="overflow-hidden transition-all hover:shadow-xl hover:-translate-y-1 cursor-pointer">

                            {/* Blog Image */}
                            {post.mainImage && (
                                <div className="relative h-52 w-full">
                                    <Image
                                        src={post.mainImage}
                                        alt={post.title}
                                        fill
                                        className="object-cover"
                                    />
                                </div>
                            )}

                            <CardHeader>
                                <h2 className="text-xl font-semibold leading-snug">
                                    {post.title}
                                </h2>

                                <p className="text-sm text-muted-foreground">
                                    {new Date(post.publishedAt).toLocaleDateString()}
                                </p>
                            </CardHeader>

                            <CardContent>
                                {/* Categories */}
                                <div className="flex flex-wrap gap-2 mb-4">
                                    {post.categories?.map((cat: string) => (
                                        <Badge key={cat} variant="secondary">
                                            {cat}
                                        </Badge>
                                    ))}
                                </div>

                                {/* Author */}
                                <div className="flex items-center gap-3 mt-4">
                                    {post.authorImage && (
                                        <Image
                                            src={post.authorImage}
                                            alt={post.authorName}
                                            width={36}
                                            height={36}
                                            className="rounded-full object-cover"
                                        />
                                    )}
                                    <span className="text-sm font-medium">
                                        {post.authorName}
                                    </span>
                                </div>
                            </CardContent>
                        </Card>
                    </Link>
                ))}
            </div>
        </div>
    )
}

export default BlogPage