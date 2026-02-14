import { client } from "@/sanity/lib/client"
import { PortableText } from "next-sanity"
import { notFound } from "next/navigation"
import Link from "next/link"
import Image from "next/image"
import imageUrlBuilder from "@sanity/image-url"

import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import {
    Card,
    CardContent,
} from "@/components/ui/card"
import {
    Avatar,
    AvatarImage,
    AvatarFallback,
} from "@/components/ui/avatar"

export const revalidate = 60

const builder = imageUrlBuilder(client)
const urlFor = (source: any) => builder.image(source)

const POST_QUERY = `*[
  _type == "post"
  && slug.current == $slug
][0]{
  _id,
  title,
  slug,
  publishedAt,
  body,
  mainImage,
  "author": author->{
    name,
    bio,
    image
  },
  "categories": categories[]->{
    _id,
    title
  }
}`

type Post = {
    _id: string
    title: string
    publishedAt: string
    body: any
    mainImage: any
    author: {
        name: string
        bio?: any
        image?: any
    }
    categories: {
        _id: string
        title: string
    }[]
}

export default async function PostPage({
    params,
}: {
    params: Promise<{ slug: string }>
}) {
    // Extract slug first
    const { slug } = await params
    
    const post = await client.fetch<Post>(
        POST_QUERY,
        { slug }   // now slug is properly provided
    )

    if (!post) return notFound()

    return (
        <main className="container mx-auto max-w-4xl py-12 px-4">

            {/* Back Button */}
            <Link
                href="/blog"
                className="text-sm text-muted-foreground hover:text-primary"
            >
                ← Back to blogs
            </Link>

            {/* Blog Card */}
            <Card className="mt-6 overflow-hidden border-none shadow-none">

                {/* Main Image */}
                {post.mainImage && (
                    <div className="relative w-full h-100 rounded-xl overflow-hidden">
                        <Image
                            src={urlFor(post.mainImage).width(1200).url()}
                            alt={post.title}
                            fill
                            className="object-cover"
                        />
                    </div>
                )}

                <CardContent className="pt-8">

                    {/* Categories */}
                    <div className="flex flex-wrap gap-2 mb-4">
                        {post.categories?.map((cat) => (
                            <Badge key={cat._id} variant="secondary">
                                {cat.title}
                            </Badge>
                        ))}
                    </div>

                    {/* Title */}
                    <h1 className="text-4xl font-bold tracking-tight mb-4">
                        {post.title}
                    </h1>

                    {/* Meta */}
                    <div className="flex items-center gap-4 text-sm text-muted-foreground mb-6">

                        <span>
                            {new Date(post.publishedAt).toLocaleDateString()}
                        </span>

                        {post.author && (
                            <div className="flex items-center gap-2">

                                <Avatar className="h-8 w-8">
                                    {post.author.image && (
                                        <AvatarImage
                                            src={urlFor(post.author.image).width(100).url()}
                                        />
                                    )}
                                    <AvatarFallback>
                                        {post.author.name?.charAt(0)}
                                    </AvatarFallback>
                                </Avatar>

                                <span className="font-medium text-foreground">
                                    {post.author.name}
                                </span>
                            </div>
                        )}
                    </div>

                    <Separator className="mb-8" />

                    {/* Blog Content */}
                    <div className="prose prose-neutral dark:prose-invert max-w-none">
                        <PortableText value={post.body} />
                    </div>

                </CardContent>
            </Card>

            {/* Author Bio Section */}
            {post.author?.bio && (
                <Card className="mt-12">
                    <CardContent className="p-6 flex gap-4 items-start">

                        <Avatar className="h-14 w-14">
                            {post.author.image && (
                                <AvatarImage
                                    src={urlFor(post.author.image).width(120).url()}
                                />
                            )}
                            <AvatarFallback>
                                {post.author.name?.charAt(0)}
                            </AvatarFallback>
                        </Avatar>

                        <div>
                            <h3 className="font-semibold text-lg">
                                About {post.author.name}
                            </h3>

                            <div className="text-sm text-muted-foreground mt-2 prose dark:prose-invert max-w-none">
                                <PortableText value={post.author.bio} />
                            </div>
                        </div>

                    </CardContent>
                </Card>
            )}
        </main>
    )
}
