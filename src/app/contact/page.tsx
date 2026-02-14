import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Card, CardContent } from "@/components/ui/card"
import { Separator } from "@/components/ui/separator"
import { Mail, Phone, MapPin } from "lucide-react"
import { client } from "@/sanity/lib/client"
import imageUrlBuilder from "@sanity/image-url"


export const revalidate = 60

const CONTACT_QUERY = `*[_type == "contactPage"][0]{
  heading,
  description,
  contactInfo{
    email,
    phone,
    address
  },
  mapEmbedUrl,
  seo{
    metaTitle,
    metaDescription,
    ogImage
  }
}`

const builder = imageUrlBuilder(client)
const urlFor = (source: any) => builder.image(source)

export async function generateMetadata() {
  const data = await client.fetch(CONTACT_QUERY)

  if (!data) {
    return {
      title: "Contact",
      description: "Contact page",
    }
  }

  return {
    title: data.seo?.metaTitle || data.heading,
    description: data.seo?.metaDescription || data.description,
    openGraph: {
      title: data.seo?.metaTitle || data.heading,
      description: data.seo?.metaDescription || data.description,
      images: data.seo?.ogImage
        ? [
          {
            url: urlFor(data.seo.ogImage).width(1200).height(630).url(),
            width: 1200,
            height: 630,
          },
        ]
        : [],
    },
  }
}


export default async function ContactPage() {
  const data = await client.fetch(CONTACT_QUERY)

  if (!data) return null
  return (
    <main className="min-h-screen">

      {/* ================= HERO SECTION ================= */}
      <section className="py-24 bg-linear-to-b from-background to-muted/30">
        <div className="container mx-auto px-4 text-center max-w-3xl">
          <h1 className="text-5xl font-bold tracking-tight mb-6">
            {data.heading}
          </h1>
          <p className="text-muted-foreground text-lg">
            {data.description}
          </p>
        </div>
      </section>

      <Separator />

      {/* ================= CONTACT SECTION ================= */}
      <section className="py-24">
        <div className="container mx-auto px-4 max-w-6xl grid md:grid-cols-2 gap-16">

          {/* LEFT SIDE - CONTACT INFO */}
          <div className="space-y-10">

            <div>
              <h2 className="text-2xl font-semibold mb-4">
                Contact Information
              </h2>
              <p className="text-muted-foreground">
                Reach out to us through any of the following channels.
              </p>
            </div>

            <div className="space-y-6">

              <div className="flex items-start gap-4">
                <Mail className="h-5 w-5 mt-1 text-primary" />
                <div>
                  <p className="font-medium">Email</p>
                  <p className="text-muted-foreground">
                    {data.contactInfo?.email}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <Phone className="h-5 w-5 mt-1 text-primary" />
                <div>
                  <p className="font-medium">Phone</p>
                  <p className="text-muted-foreground">
                    {data.contactInfo?.phone}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <MapPin className="h-5 w-5 mt-1 text-primary" />
                <div>
                  <p className="font-medium">Address</p>
                  <p className="text-muted-foreground">
                    {data.contactInfo?.address}
                  </p>
                </div>
              </div>

            </div>
          </div>

          {/* RIGHT SIDE - CONTACT FORM */}
          <Card className="shadow-lg">
            <CardContent className="p-8">

              <h2 className="text-2xl font-semibold mb-6">
                Send Us a Message
              </h2>

              <form className="space-y-6">

                <div className="grid md:grid-cols-2 gap-6">
                  <Input placeholder="Your Name" />
                  <Input type="email" placeholder="Your Email" />
                </div>

                <Input placeholder="Subject" />

                <Textarea
                  placeholder="Your Message"
                  rows={6}
                />

                <Button size="lg" className="w-full">
                  Send Message
                </Button>

              </form>

            </CardContent>
          </Card>

        </div>
      </section>

      <Separator />

      {/* ================= MAP SECTION ================= */}
      <section className="py-24 bg-muted/30">
        <div className="container mx-auto px-4 max-w-6xl text-center">

          <h2 className="text-3xl font-bold mb-8">
            Visit Our Office
          </h2>

          {data.mapEmbedUrl && (
            <div className="rounded-xl overflow-hidden shadow-md">
              <iframe
                src={data.mapEmbedUrl}
                width="100%"
                height="400"
                loading="lazy"
                className="border-0"
              ></iframe>
            </div>
          )}

        </div>
      </section>

    </main>
  )
}
