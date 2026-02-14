import Image from "next/image"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import { client } from "@/sanity/lib/client"
import imageUrlBuilder from "@sanity/image-url"
import HeroSection from "@/components/home/hero-section"
import FeaturesSection from "@/components/home/features-section"
import StatsSection from "@/components/home/stats-section"
import AboutPreviewSection from "@/components/home/about-preview-section"
import CTASection from "@/components/home/cta-section"


export const revalidate = 60

const builder = imageUrlBuilder(client)
const urlFor = (source: any) => builder.image(source)

const HOME_QUERY = `*[_type == "homePage"][0]{
  hero,
  features,
  aboutPreview,
  stats,
  cta
}`

export default async function HomePage() {
  const data = await client.fetch(HOME_QUERY)

  if (!data) return null

  return (
    <main className="flex flex-col">

      {/* ================= HERO SECTION ================= */}
      <HeroSection hero={data.hero} />

      <Separator />

      {/* ================= FEATURES SECTION ================= */}
      <FeaturesSection features={data.features} />

      <Separator />

      {/* ================= ABOUT PREVIEW ================= */}
      <AboutPreviewSection about={data.aboutPreview} />

      <Separator />

      {/* ================= STATS SECTION ================= */}
      <StatsSection stats={data.stats} />


      <Separator />

      {/* ================= CTA SECTION ================= */}
      <CTASection cta={data.cta} />

    </main>
  )
}
