import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Separator } from "@/components/ui/separator"
import { Github, Twitter, Linkedin } from "lucide-react"

export default function Footer() {
    return (
        <footer className="bg-muted/40 border-t">
            <div className="container mx-auto px-4 py-16 max-w-6xl">

                {/* ================= TOP SECTION ================= */}
                <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-4">

                    {/* Brand */}
                    <div>
                        <h2 className="text-2xl font-bold mb-4">
                            MyBrand
                        </h2>
                        <p className="text-sm text-muted-foreground mb-6">
                            We build modern, scalable web applications with
                            performance and design in mind.
                        </p>

                        <div className="flex gap-4">
                            <Link href="#">
                                <Github className="h-5 w-5 hover:text-primary transition" />
                            </Link>
                            <Link href="#">
                                <Twitter className="h-5 w-5 hover:text-primary transition" />
                            </Link>
                            <Link href="#">
                                <Linkedin className="h-5 w-5 hover:text-primary transition" />
                            </Link>
                        </div>
                    </div>

                    {/* Quick Links */}
                    <div>
                        <h3 className="font-semibold mb-4">Quick Links</h3>
                        <ul className="space-y-3 text-sm text-muted-foreground">
                            <li>
                                <Link href="/" className="hover:text-primary transition">
                                    Home
                                </Link>
                            </li>
                            <li>
                                <Link href="/about" className="hover:text-primary transition">
                                    About
                                </Link>
                            </li>
                            <li>
                                <Link href="/blog" className="hover:text-primary transition">
                                    Blog
                                </Link>
                            </li>
                            <li>
                                <Link href="/contact" className="hover:text-primary transition">
                                    Contact
                                </Link>
                            </li>
                        </ul>
                    </div>

                    {/* Resources */}
                    <div>
                        <h3 className="font-semibold mb-4">Resources</h3>
                        <ul className="space-y-3 text-sm text-muted-foreground">
                            <li>
                                <Link href="#" className="hover:text-primary transition">
                                    Documentation
                                </Link>
                            </li>
                            <li>
                                <Link href="#" className="hover:text-primary transition">
                                    Privacy Policy
                                </Link>
                            </li>
                            <li>
                                <Link href="#" className="hover:text-primary transition">
                                    Terms of Service
                                </Link>
                            </li>
                            <li>
                                <Link href="#" className="hover:text-primary transition">
                                    Support
                                </Link>
                            </li>
                        </ul>
                    </div>

                    {/* Newsletter */}
                    <div>
                        <h3 className="font-semibold mb-4">
                            Subscribe to our newsletter
                        </h3>
                        <p className="text-sm text-muted-foreground mb-4">
                            Get updates and insights delivered to your inbox.
                        </p>

                        <div className="flex gap-2">
                            <Input placeholder="Enter your email" />
                            <Button>Subscribe</Button>
                        </div>
                    </div>

                </div>

                <Separator className="my-12" />

                {/* ================= BOTTOM SECTION ================= */}
                <div className="flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-muted-foreground">

                    <p>
                        © {new Date().getFullYear()} MyBrand. All rights reserved.
                    </p>

                    <div className="flex gap-6">
                        <Link href="#" className="hover:text-primary transition">
                            Privacy
                        </Link>
                        <Link href="#" className="hover:text-primary transition">
                            Terms
                        </Link>
                        <Link href="#" className="hover:text-primary transition">
                            Cookies
                        </Link>
                    </div>

                </div>

            </div>
        </footer>
    )
}
