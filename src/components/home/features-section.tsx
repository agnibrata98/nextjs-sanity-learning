"use client"

import { motion } from "framer-motion"
import { Card, CardContent } from "@/components/ui/card"

const fadeUp = {
    hidden: { opacity: 0, y: 40 },
    show: { opacity: 1, y: 0, transition: { duration: 0.6 } },
}

export default function FeaturesSection({ features }: { features: any }) {
    return (
        <section className="py-24">
            <div className="container mx-auto px-4 max-w-6xl">

                <motion.div
                    initial="hidden"
                    whileInView="show"
                    viewport={{ once: false, amount: 0.3 }}
                    variants={fadeUp}
                    className="text-center mb-16"
                >
                    <h2 className="text-4xl font-bold">{features?.heading}</h2>
                    <p className="text-muted-foreground mt-4">
                        {features?.subheading}
                    </p>
                </motion.div>

                <motion.div
                    initial="hidden"
                    whileInView="show"
                    viewport={{ once: false,amount: 0.2 }}
                    variants={{ show: { transition: { staggerChildren: 0.15 } } }}
                    className="grid gap-8 md:grid-cols-2 lg:grid-cols-3"
                >
                    {features?.items?.map((item: any) => (
                        <motion.div key={item._key} variants={fadeUp}>
                            <Card className="hover:shadow-lg transition">
                                <CardContent className="p-8">
                                    <h3 className="text-xl font-semibold mb-3">
                                        {item.title}
                                    </h3>
                                    <p className="text-muted-foreground">
                                        {item.description}
                                    </p>
                                </CardContent>
                            </Card>
                        </motion.div>
                    ))}
                </motion.div>

            </div>
        </section>
    )
}
