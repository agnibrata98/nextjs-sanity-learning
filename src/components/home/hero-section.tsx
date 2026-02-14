"use client"

import Image from "next/image"
import Link from "next/link"
import { motion } from "framer-motion"
import imageUrlBuilder from "@sanity/image-url"
import { client } from "@/sanity/lib/client"

import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"

const builder = imageUrlBuilder(client)
const urlFor = (source: any) => builder.image(source)

const fadeUp = {
    hidden: { opacity: 0, y: 40 },
    show: { opacity: 1, y: 0, transition: { duration: 0.6 } },
}

export default function HeroSection({ hero }: { hero: any }) {
    return (
        <motion.section
            initial="hidden"
            animate="show"
            variants={{ show: { transition: { staggerChildren: 0.15 } } }}
            className="relative py-24 bg-linear-to-b from-background to-muted/30"
        >
            <div className="container mx-auto px-4 text-center max-w-4xl">

                <motion.div variants={fadeUp}>
                    <Badge variant="secondary">{hero?.badge}</Badge>
                </motion.div>

                <motion.h1 variants={fadeUp} className="text-5xl md:text-6xl font-bold mt-6">
                    {hero?.heading}
                </motion.h1>

                <motion.p variants={fadeUp} className="mt-6 text-lg text-muted-foreground">
                    {hero?.subheading}
                </motion.p>

                <motion.div variants={fadeUp} className="mt-8 flex justify-center gap-4">
                    <Button asChild>
                        <Link href={hero?.primaryButtonLink || "/"}>
                            {hero?.primaryButtonText}
                        </Link>
                    </Button>
                    <Button variant="outline" asChild>
                        <Link href={hero?.secondaryButtonLink || "/"}>
                            {hero?.secondaryButtonText}
                        </Link>
                    </Button>
                </motion.div>

                {hero?.heroImage && (
                    <motion.div
                        variants={fadeUp}
                        className="mt-16 relative w-full h-100 rounded-xl overflow-hidden shadow-xl"
                    >
                        <Image
                            src={urlFor(hero.heroImage).width(1400).url()}
                            alt="Hero"
                            fill
                            className="object-cover"
                        />
                    </motion.div>
                )}
            </div>
        </motion.section>
    )
}
