"use client";

import { Inter } from "next/font/google";
import { motion } from "framer-motion";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { useState } from "react";

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-body",
});

export default function Footer() {
  const [email, setEmail] = useState("");

  function handleSubmit(e) {
    e.preventDefault();
    // For now, just log — you can connect to email API (Resend, SendGrid, Formspree, etc.)
    console.log("Inquiry email submitted:", email);
    alert("Thank you! We'll get back to you soon.");
    setEmail("");
  }

  return (
    <footer id="footer"  className="bg-[#8B5A2B] py-10 text-gray-100 px-6 border-t border-gray-300">
      <div className="max-w-6xl mx-auto flex flex-col gap-8">

        {/* Top Row */}
        <div className="flex flex-col md:flex-row justify-between gap-6">
          {/* Brand */}
          <motion.div
            className={`${inter.variable} text-lg font-semibold text-white`}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
          >
            LibraDesk
          </motion.div>

          {/* Links */}
          <motion.ul
            className="flex flex-wrap gap-6 text-sm"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            viewport={{ once: true }}
          >
            <li>
              <Link href="#" className="hover:text-white transition-colors">
                Home
              </Link>
            </li>
            <li>
              <Link href="#" className="hover:text-white transition-colors">
                Features
              </Link>
            </li>
            {/* <li>
              <Link href="#" className="hover:text-white transition-colors">
                Pricing
              </Link>
            </li>
            <li>
              <Link href="#" className="hover:text-white transition-colors">
                Contact
              </Link>
            </li> */}
          </motion.ul>
        </div>

        {/* Inquiry Form */}
        <motion.form
          onSubmit={handleSubmit}
          className="flex flex-col sm:flex-row gap-3 max-w-md"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          viewport={{ once: true }}
        >
          <Input
            type="email"
            placeholder="Your email for inquiries"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            className="bg-transparent border border-white py-3 px-4  text-white"
          />
          <Button
            type="submit"
            className="hover:bg-[#5C4033] hover:border-transparent cursor-pointer text-white border bg-transparent"
          >
            Send
          </Button>
        </motion.form>

        {/* Bottom Row */}
        <motion.div
          className="text-center text-xs text-gray-100 mt-6"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          viewport={{ once: true }}
        >
          © {new Date().getFullYear()} LibraDesk. All rights reserved.
        </motion.div>
      </div>
    </footer>
  );
}
