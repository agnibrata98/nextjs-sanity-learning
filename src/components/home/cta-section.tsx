"use client"

import Link from "next/link"
import { motion } from "framer-motion"
import { Button } from "@/components/ui/button"

export default function CTASection({
    cta,
}: {
    cta: any
}) {
    return (
        <motion.section
            initial={{ opacity: 0, y: 60 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            viewport={{ once: true }}
            className="py-24 bg-primary text-primary-foreground"
        >
            <div className="container mx-auto px-4 text-center max-w-3xl">

                <motion.h2
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2 }}
                    viewport={{ once: true }}
                    className="text-4xl font-bold mb-6"
                >
                    {cta?.heading}
                </motion.h2>

                <motion.p
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    transition={{ delay: 0.3 }}
                    viewport={{ once: true }}
                    className="mb-8 opacity-90"
                >
                    {cta?.description}
                </motion.p>

                <motion.div
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.97 }}
                >
                    <Button size="lg" variant="secondary" asChild>
                        <Link href={cta?.buttonLink || "/"}>
                            {cta?.buttonText}
                        </Link>
                    </Button>
                </motion.div>

            </div>
        </motion.section>
    )
}
