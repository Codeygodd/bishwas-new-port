"use client"

import type React from "react"

import { useState } from "react"
import emailjs from "@emailjs/browser"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Github, Linkedin, Instagram, Mail, Phone, MapPin, Code2, BrainCircuit, BarChart3 } from "lucide-react"

export default function ContactSection() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  })
  const [errors, setErrors] = useState<Record<string, string>>({})
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle")

  const validateForm = () => {
    const newErrors: Record<string, string> = {}

    if (!formData.name.trim()) newErrors.name = "Name is required"
    if (!formData.email.trim()) newErrors.email = "Email is required"
    else if (!/\S+@\S+\.\S+/.test(formData.email)) newErrors.email = "Email is invalid"
    if (!formData.message.trim()) newErrors.message = "Message is required"

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!validateForm()) return

    setStatus("sending")

    try {
      await emailjs.send(
        "service_9nomxlj",
        "template_vmlr5ax",
        {
          name: formData.name,
          email: formData.email,
          message: formData.message,
          from_name: formData.name,
          from_email: formData.email,
          reply_to: formData.email,
        },
        "gdIlR-_DI6I4_Be6u"
      )

      setStatus("sent")
      setFormData({ name: "", email: "", message: "" })
      setTimeout(() => setStatus("idle"), 4000)
    } catch (error) {
      console.error("EmailJS error:", error)
      setStatus("error")
      setTimeout(() => setStatus("idle"), 4000)
    }
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: "" }))
    }
  }

  const socialLinks = [
    { href: "https://github.com/bishwaspandey", label: "GitHub profile", Icon: Github },
    { href: "https://linkedin.com/in/bishwas-pandey", label: "LinkedIn profile", Icon: Linkedin },
    { href: "https://instagram.com/bishwasthegr8", label: "Instagram profile", Icon: Instagram },
    { href: "https://kaggle.com/bishwaspandey", label: "Kaggle profile", Icon: BarChart3 },
    { href: "https://huggingface.co/bishwasthegr8", label: "Hugging Face profile", Icon: BrainCircuit },
    { href: "https://leetcode.com/u/BishwastheGr8", label: "LeetCode profile", Icon: Code2 },
  ]

  return (
    <section id="contact" className="py-16 md:py-20 bg-black px-4 md:px-6">
      <div className="container mx-auto max-w-7xl">
        <div className="mb-12 md:mb-14 text-center md:text-left border-b-4 border-white pb-4 md:pb-6">
          <h2 className="text-4xl sm:text-5xl md:text-6xl font-black uppercase tracking-tight mb-2 md:mb-3 text-white">
            GET IN TOUCH
          </h2>
          <p className="text-xs md:text-sm text-white font-bold max-w-2xl border-l-4 border-white pl-4 md:pl-6">
            Always open to discussing new projects and exciting opportunities
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-8 md:gap-10">
          {/* Left side - Contact Info */}
          <div className="space-y-6">
            <div>
              <h3 className="text-lg md:text-2xl font-black mb-4 md:mb-6 uppercase tracking-wider border-b-4 border-white pb-3 md:pb-4">
                LET&apos;S COLLABORATE
              </h3>
              <p className="text-xs md:text-sm text-white font-bold leading-relaxed mb-6">
                I&apos;m always interested in new opportunities. Whether you have a question or want to connect, feel free to reach out!
              </p>
            </div>

            <div className="space-y-3">
              <div className="flex items-center space-x-3 border-l-4 border-white pl-4">
                <Mail className="w-5 h-5 text-white" />
                <span className="text-white font-bold">bishwaspandey2065@gmail.com</span>
              </div>
              <div className="flex items-center space-x-3 border-l-4 border-white pl-4">
                <Phone className="w-5 h-5 text-white" />
                <span className="text-white font-bold">+977 9767550939</span>
              </div>
              <div className="flex items-center space-x-3 border-l-4 border-white pl-4">
                <MapPin className="w-5 h-5 text-white" />
                <span className="text-white font-bold">Lazimpaat, Kathmandu, Nepal</span>
              </div>
            </div>

            <div className="flex flex-wrap gap-3 md:gap-4">
              {socialLinks.map(({ href, label, Icon }) => (
                <a
                  key={href}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="w-12 h-12 border-4 border-white text-white flex items-center justify-center hover:bg-white hover:text-black transition-all duration-300"
                >
                  <Icon className="w-5 h-5" />
                </a>
              ))}
            </div>
          </div>

          {/* Right side - Form */}
          <div className="border-4 border-white bg-black p-4 md:p-8 shadow-[8px_8px_0_rgba(255,255,255,0.2)]">
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <Input
                  name="name"
                  placeholder="Your Name"
                  value={formData.name}
                  onChange={handleChange}
                  className={`bg-black text-white border-4 border-white font-bold placeholder:text-white/50 focus-visible:ring-0 focus-visible:ring-offset-0 focus-visible:border-white ${errors.name ? "border-red-500" : ""}`}
                />
                {errors.name && <p className="text-red-400 text-sm mt-1 font-bold">{errors.name}</p>}
              </div>

              <div>
                <Input
                  name="email"
                  type="email"
                  placeholder="Your Email"
                  value={formData.email}
                  onChange={handleChange}
                  className={`bg-black text-white border-4 border-white font-bold placeholder:text-white/50 focus-visible:ring-0 focus-visible:ring-offset-0 focus-visible:border-white ${errors.email ? "border-red-500" : ""}`}
                />
                {errors.email && <p className="text-red-400 text-sm mt-1 font-bold">{errors.email}</p>}
              </div>

              <div>
                <Textarea
                  name="message"
                  placeholder="Your Message"
                  rows={5}
                  value={formData.message}
                  onChange={handleChange}
                  className={`bg-black text-white border-4 border-white font-bold placeholder:text-white/50 focus-visible:ring-0 focus-visible:ring-offset-0 focus-visible:border-white resize-none ${errors.message ? "border-red-500" : ""}`}
                />
                {errors.message && <p className="text-red-400 text-sm mt-1 font-bold">{errors.message}</p>}
              </div>

              <Button
                type="submit"
                disabled={status === "sending"}
                className="w-full px-6 py-3 bg-white text-black border-4 border-white font-black uppercase hover:bg-black hover:text-white transition-all duration-300 disabled:opacity-50"
              >
                {status === "sending" ? "SENDING..." : "SEND MESSAGE"}
              </Button>

              {status === "sent" && (
                <p className="text-green-400 text-sm font-bold text-center">Message sent successfully!</p>
              )}
              {status === "error" && (
                <p className="text-red-400 text-sm font-bold text-center">
                  Something went wrong. Please try again or email me directly.
                </p>
              )}
            </form>
          </div>
        </div>
      </div>
    </section>
  )
}
