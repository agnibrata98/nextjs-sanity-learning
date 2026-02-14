import { client } from "@/sanity/lib/client"
import { PortableText } from "next-sanity"
import imageUrlBuilder from "@sanity/image-url"
import Image from "next/image"

import { Card, CardContent } from "@/components/ui/card"
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar"
import { Separator } from "@/components/ui/separator"

export const revalidate = 120

const builder = imageUrlBuilder(client)
const urlFor = (source: any) => builder.image(source)

const ABOUT_QUERY = `*[_type == "about"][0]{
  title,
  heroImage,
  description,
  mission,
  teamMembers[]{
    name,
    role,
    image
  }
}`

export default async function AboutPage() {
  const data = await client.fetch(ABOUT_QUERY)

  if (!data) return null

  return (
    <main className="container mx-auto max-w-5xl py-16 px-4">

      {/* Hero Section */}
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold tracking-tight">
          {data.title}
        </h1>
      </div>

      {data.heroImage && (
        <div className="relative w-full h-100 rounded-xl overflow-hidden mb-12">
          <Image
            src={urlFor(data.heroImage).width(1400).url()}
            alt="About Hero"
            fill
            className="object-cover"
          />
        </div>
      )}

      {/* Description */}
      <div className="prose prose-neutral dark:prose-invert max-w-none mb-12">
        <PortableText value={data.description} />
      </div>

      <Separator className="my-12" />

      {/* Mission */}
      <Card className="mb-16">
        <CardContent className="p-8 text-center">
          <h2 className="text-2xl font-semibold mb-4">
            Our Mission
          </h2>
          <p className="text-muted-foreground">
            {data.mission}
          </p>
        </CardContent>
      </Card>

      {/* Team Section */}
      {data.teamMembers?.length > 0 && (
        <div>
          <h2 className="text-3xl font-bold text-center mb-10">
            Meet Our Team
          </h2>

          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {data.teamMembers.map((member: any, index: number) => (
              <Card key={index} className="text-center p-6">
                <Avatar className="h-24 w-24 mx-auto mb-4">
                  {member.image && (
                    <AvatarImage
                      src={urlFor(member.image).width(200).url()}
                    />
                  )}
                  <AvatarFallback>
                    {member.name?.charAt(0)}
                  </AvatarFallback>
                </Avatar>

                <h3 className="font-semibold text-lg">
                  {member.name}
                </h3>

                <p className="text-sm text-muted-foreground">
                  {member.role}
                </p>
              </Card>
            ))}
          </div>
        </div>
      )}

    </main>
  )
}
