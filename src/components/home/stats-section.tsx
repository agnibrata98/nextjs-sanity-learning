"use client"

import { motion, useMotionValue, useSpring, useTransform } from "framer-motion"
import { useEffect, useRef } from "react"
import { useInView } from "framer-motion"

function AnimatedNumber({ value }: { value: string }) {
    const numericValue = parseInt(value.replace(/\D/g, "")) || 0
    const suffix = value.replace(/[0-9]/g, "")

    const ref = useRef(null)
    const isInView = useInView(ref, { amount: 0.5 })

    const motionValue = useMotionValue(0)
    const springValue = useSpring(motionValue, {
        damping: 20,
        stiffness: 100,
    })

    const displayValue = useTransform(springValue, (latest) =>
        `${Math.floor(latest)}${suffix}`
    )

    useEffect(() => {
        if (isInView) {
            motionValue.set(0)
            motionValue.set(numericValue)
        }
    }, [isInView, numericValue, motionValue])

    return (
        <motion.span ref={ref}>
            {displayValue}
        </motion.span>
    )
}

export default function StatsSection({ stats }: { stats: any }) {
    return (
        <section className="py-24">
            <div className="container mx-auto text-center">
                <div className="grid gap-12 md:grid-cols-3">

                    {stats?.map((stat: any) => (
                        <motion.div
                            key={stat._key}
                            initial={{ opacity: 0, y: 40 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: false }}  // 👈 allow repeat animation
                            transition={{ duration: 0.6 }}
                        >
                            <h3 className="text-4xl font-bold">
                                <AnimatedNumber value={stat.value} />
                            </h3>

                            <p className="text-muted-foreground mt-2">
                                {stat.label}
                            </p>
                        </motion.div>
                    ))}

                </div>
            </div>
        </section>
    )
}
