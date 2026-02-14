"use client"

import Image from "next/image"
import Link from "next/link"
import { easeInOut, motion } from "framer-motion"
import imageUrlBuilder from "@sanity/image-url"
import { client } from "@/sanity/lib/client"

import { Button } from "@/components/ui/button"

const builder = imageUrlBuilder(client)
const urlFor = (source: any) => builder.image(source)

const fadeLeft = {
    hidden: { opacity: 0, x: -60 },
    show: {
        opacity: 1,
        x: 0,
        transition: { duration: 0.6, ease: easeInOut },
    },
}

const fadeRight = {
    hidden: { opacity: 0, x: 60 },
    show: {
        opacity: 1,
        x: 0,
        transition: { duration: 0.6, ease: easeInOut },
    },
}

export default function AboutPreviewSection({
    about,
}: {
    about: any
}) {
    return (
        <section className="py-24 bg-muted/30">
            <div className="container mx-auto px-4 max-w-6xl grid md:grid-cols-2 gap-16 items-center">

                {/* Image Animation */}
                {about?.image && (
                    <motion.div
                        initial="hidden"
                        whileInView="show"
                        viewport={{ once: false, amount: 0.3 }}
                        variants={fadeLeft}
                        className="relative w-full h-100 rounded-xl overflow-hidden shadow-md"
                    >
                        <Image
                            src={urlFor(about.image).width(1200).url()}
                            alt="About Preview"
                            fill
                            className="object-cover"
                        />
                    </motion.div>
                )}

                {/* Text Animation */}
                <motion.div
                    initial="hidden"
                    whileInView="show"
                    viewport={{ once: false, amount: 0.3 }}
                    variants={fadeRight}
                >
                    <h2 className="text-3xl font-bold mb-6">
                        {about?.heading}
                    </h2>

                    <p className="text-muted-foreground mb-6">
                        {about?.description}
                    </p>

                    <Button asChild>
                        <Link href={about?.buttonLink || "/about"}>
                            {about?.buttonText}
                        </Link>
                    </Button>
                </motion.div>

            </div>
        </section>
    )
}
