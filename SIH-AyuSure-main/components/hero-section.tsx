"use client"

import { useEffect, useState, useRef } from "react"
import { Button } from "@/components/ui/button"
import { ArrowRight, Shield, MapPin, Leaf } from "lucide-react"
import Link from "next/link"

const stages = [
  {
    id: 1,
    title: "Farm Collection",
    description: "Organic herbs harvested with traditional wisdom and sustainable practices",
    image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/attachments/gen-images/public/ayurvedic-herbs-being-harvested-in-traditional-far-OUEbQylYhhZLEj0DDKp2OMeWZowxHS.jpg",
    location: "Kerala, India",
    blockHash: "0x1a2b3c4d5e6f7890abcdef1234567890",
    timestamp: "2024-01-15 08:30:00 UTC",
    stats: { purity: 98.5, authenticity: 100, traceability: 95 },
    coordinates: { lat: 10.8505, lng: 76.2711 },
  },
  {
    id: 2,
    title: "Geo-tagging & Data Capture",
    description: "Blockchain verification of origin and authenticity with GPS coordinates",
    image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/attachments/gen-images/public/digital-blockchain-technology-with-location-mappin-qPFrTYIGKxAjWJIncbnefG9ceBfhlA.jpg",
    location: "Collection Point Alpha",
    blockHash: "0x2b3c4d5e6f7890abcdef1234567890ab",
    timestamp: "2024-01-15 09:15:00 UTC",
    stats: { accuracy: 99.2, verification: 100, dataIntegrity: 97 },
    coordinates: { lat: 10.852, lng: 76.2725 },
  },
  {
    id: 3,
    title: "Laboratory Testing",
    description: "Scientific analysis meets ancient knowledge for quality assurance",
    image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/attachments/gen-images/public/modern-laboratory-testing-ayurvedic-herbs-and-medi-sjHweqEHgigvEknvWxt7ByHsjmAMCg.jpg",
    location: "Certified Lab, Mumbai",
    blockHash: "0x3c4d5e6f7890abcdef1234567890abcd",
    timestamp: "2024-01-16 14:20:00 UTC",
    stats: { potency: 94.8, safety: 100, compliance: 98 },
    coordinates: { lat: 19.076, lng: 72.8777 },
  },
  {
    id: 4,
    title: "Formulation & Processing",
    description: "Traditional recipes enhanced with modern precision manufacturing",
    image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/attachments/gen-images/public/premium-ayurvedic-product-packaging-with-digital-c-xPlRf4F31Nzc7DqApf9QU6sAfs2iWI.jpg",
    location: "Processing Facility, Bangalore",
    blockHash: "0x4d5e6f7890abcdef1234567890abcdef",
    timestamp: "2024-01-18 11:45:00 UTC",
    stats: { consistency: 96.5, quality: 99, standardization: 97 },
    coordinates: { lat: 12.9716, lng: 77.5946 },
  },
  {
    id: 5,
    title: "Packaging & Distribution",
    description: "Sealed with digital certificates of purity and ready for global distribution",
    image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/attachments/gen-images/public/premium-ayurvedic-product-packaging-with-digital-c-xPlRf4F31Nzc7DqApf9QU6sAfs2iWI.jpg",
    location: "Distribution Center, Delhi",
    blockHash: "0x5e6f7890abcdef1234567890abcdef12",
    timestamp: "2024-01-20 16:30:00 UTC",
    stats: { packaging: 100, certification: 100, distribution: 98 },
    coordinates: { lat: 28.7041, lng: 77.1025 },
  },
]

// HeroSection Component
export function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      <div
        className="absolute inset-0 z-0"
        style={{
          backgroundImage: `url('/serene-ayurvedic-herb-garden-with-farmers-harvesti.jpg')`,
          backgroundSize: "cover",
          backgroundPosition: "center",
          backgroundRepeat: "no-repeat",
        }}
      >
        <div className="absolute inset-0 bg-black/40" />
      </div>
      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-white mb-6 text-balance">
            Blockchain-based Botanical Traceability for <span className="text-secondary">Ayurvedic Herbs</span>
          </h1>
          <p className="text-xl md:text-2xl text-gray-200 mb-8 max-w-3xl mx-auto text-pretty">
            Ensuring authenticity, sustainability, and transparency from geo-tagged collection to your doorstep through
            cutting-edge blockchain technology.
          </p>
          {/* Problem & Solution */}
          <div className="grid md:grid-cols-3 gap-6 mb-12 max-w-4xl mx-auto">
            <div className="bg-white/10 backdrop-blur-sm rounded-lg p-6 border border-white/20">
              <Shield className="h-8 w-8 text-red-400 mb-3 mx-auto" />
              <h3 className="font-semibold text-white mb-2">Problem</h3>
              <p className="text-gray-300 text-sm">
                Mislabeling, adulteration, and lack of transparency in herb supply chains
              </p>
            </div>
            <div className="bg-white/10 backdrop-blur-sm rounded-lg p-6 border border-white/20">
              <MapPin className="h-8 w-8 text-yellow-400 mb-3 mx-auto" />
              <h3 className="font-semibold text-white mb-2">Technology</h3>
              <p className="text-gray-300 text-sm">Blockchain + IoT + GPS geo-tagging for complete traceability</p>
            </div>
            <div className="bg-white/10 backdrop-blur-sm rounded-lg p-6 border border-white/20">
              <Leaf className="h-8 w-8 text-secondary mb-3 mx-auto" />
              <h3 className="font-semibold text-white mb-2">Solution</h3>
              <p className="text-gray-300 text-sm">Verified authenticity and sustainable sourcing practices</p>
            </div>
          </div>
          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Button asChild size="lg" className="bg-primary hover:bg-primary/90 text-primary-foreground">
              <Link href="/pilot-demo">
                View Demo
                <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
            </Button>
            <Button
              asChild
              variant="outline"
              size="lg"
              className="bg-white/10 border-white/30 text-white hover:bg-white/20"
            >
              <Link href="/scan">Scan Product QR</Link>
            </Button>
          </div>
        </div>
      </div>
      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 border-2 border-white/50 rounded-full flex justify-center">
          <div className="w-1 h-3 bg-white/50 rounded-full mt-2 animate-pulse" />
        </div>
      </div>
    </section>
  )
}

// AyurvedicHero Component
export default function AyurvedicHero() {
  const [scrollProgress, setScrollProgress] = useState(0)
  const [activeStage, setActiveStage] = useState(0)
  const [visibleStages, setVisibleStages] = useState<boolean[]>(new Array(stages.length).fill(false))
  const containerRef = useRef<HTMLDivElement>(null)
  const stageRefs = useRef<(HTMLDivElement | null)[]>([])

  useEffect(() => {
    const handleScroll = () => {
      if (!containerRef.current) return

      const scrollTop = window.scrollY
      const windowHeight = window.innerHeight
      const documentHeight = document.documentElement.scrollHeight - windowHeight
      const progress = Math.min(scrollTop / documentHeight, 1)

      setScrollProgress(progress)

      // Update active stage based on scroll position
      const stageIndex = Math.floor(progress * stages.length)
      setActiveStage(Math.min(stageIndex, stages.length - 1))
    }

    const observerOptions = {
      threshold: 0.3,
      rootMargin: "-50px 0px",
    }

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        const index = stageRefs.current.findIndex((ref) => ref === entry.target)
        if (index !== -1) {
          setVisibleStages((prev) => {
            const newVisible = [...prev]
            newVisible[index] = entry.isIntersecting
            return newVisible
          })
        }
      })
    }, observerOptions)

    stageRefs.current.forEach((ref) => {
      if (ref) observer.observe(ref)
    })

    window.addEventListener("scroll", handleScroll)
    handleScroll()

    return () => {
      window.removeEventListener("scroll", handleScroll)
      observer.disconnect()
    }
  }, [])

  const AnimatedCounter = ({ value, suffix = "" }: { value: number; suffix?: string }) => {
    const [count, setCount] = useState(0)

    useEffect(() => {
      const timer = setTimeout(() => {
        if (count < value) {
          setCount((prev) => Math.min(prev + value / 50, value))
        }
      }, 20)
      return () => clearTimeout(timer)
    }, [count, value])

    return (
      <span>
        {count.toFixed(1)}
        {suffix}
      </span>
    )
  }

  const setStageRef = (index: number) => (el: HTMLDivElement | null) => {
    if (el) {
      stageRefs.current[index] = el
    }
  }

  return (
    <>
      {/* First Hero Section */}
      <HeroSection />
      
      {/* AyurvedicHero Journey Section */}
      <div ref={containerRef} className="relative bg-background">
        {/* Hero Section with Follow the Leaf */}
        <div className="relative min-h-screen flex flex-col items-center justify-center px-6 py-20 overflow-hidden">
          {/* Background gradient */}
          <div className="absolute inset-0 bg-gradient-to-br from-emerald-50 via-white to-teal-50" />

          {/* Floating leaf animation */}
          <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-32 h-32 opacity-20">
            <svg viewBox="0 0 100 100" className="w-full h-full animate-pulse">
              <path d="M50,10 Q70,30 50,90 Q30,30 50,10 Z" fill="currentColor" className="text-emerald-500" />
              <path d="M50,15 L50,85" stroke="currentColor" strokeWidth="1" className="text-emerald-600" />
            </svg>
          </div>

          <div className="relative z-10 text-center max-w-4xl mx-auto">
            <div className="mb-8">
              <div className="w-24 h-24 mx-auto mb-6 relative">
                <svg viewBox="0 0 100 100" className="w-full h-full animate-bounce">
                  <path d="M50,5 Q75,25 50,85 Q25,25 50,5 Z" fill="currentColor" className="text-emerald-500" />
                  <path d="M50,10 L50,80" stroke="currentColor" strokeWidth="2" className="text-emerald-700" />
                </svg>
              </div>
            </div>

            <h1 className="text-6xl md:text-8xl font-light mb-6 text-balance">
              <span className="text-slate-800">Follow the</span>
              <br />
              <span className="text-emerald-600 font-medium">Leaf</span>
            </h1>

            <p className="text-xl md:text-2xl text-slate-600 mb-12 text-pretty leading-relaxed">
              Journey through our transparent supply chain where ancient Ayurvedic wisdom meets cutting-edge blockchain
              technology
            </p>

            <div className="flex items-center justify-center space-x-2 text-slate-500">
              <div className="w-1 h-1 bg-emerald-500 rounded-full animate-ping" />
              <span className="text-sm font-medium tracking-wide uppercase">Scroll to Begin Journey</span>
              <div className="w-1 h-1 bg-emerald-500 rounded-full animate-ping" />
            </div>
          </div>

          {/* Scroll indicator */}
          <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2">
            <div className="w-6 h-10 border-2 border-emerald-500 rounded-full flex justify-center">
              <div className="w-1 h-3 bg-emerald-500 rounded-full mt-2 animate-bounce" />
            </div>
          </div>
        </div>

        {/* Interactive Timeline */}
        <div className="relative py-20">
          {/* Timeline line */}
          <div
            className="absolute left-1/2 transform -translate-x-1/2 w-1 bg-gradient-to-b from-emerald-200 via-teal-300 to-emerald-400 opacity-30"
            style={{ height: `${stages.length * 100}vh` }}
          />

          {/* Animated leaf traveling along timeline */}
          <div
            className="fixed left-1/2 transform -translate-x-1/2 w-8 h-8 z-20 transition-all duration-300 ease-out"
            style={{
              top: `${20 + scrollProgress * 60}vh`,
              transform: `translateX(-50%) rotate(${scrollProgress * 360}deg)`,
            }}
          >
            <svg viewBox="0 0 100 100" className="w-full h-full drop-shadow-lg">
              <path d="M50,5 Q75,25 50,85 Q25,25 50,5 Z" fill="currentColor" className="text-emerald-500" />
            </svg>
          </div>

          {/* Stages */}
          {stages.map((stage, index) => (
            <div
              key={stage.id}
              ref={setStageRef(index)}
              className="relative min-h-screen flex items-center justify-center px-6 py-20"
            >
              <div
                className={`max-w-6xl mx-auto transition-all duration-1000 ${
                  visibleStages[index] ? "opacity-100 translate-y-0" : "opacity-0 translate-y-20"
                }`}
              >
                <div className="grid md:grid-cols-2 gap-12 items-center">
                  {/* Content */}
                  <div className={`${index % 2 === 0 ? "md:order-1" : "md:order-2"} space-y-8`}>
                    <div className="flex items-center space-x-4">
                      <div className="w-12 h-12 bg-emerald-500 text-white rounded-full flex items-center justify-center font-bold text-lg">
                        {stage.id}
                      </div>
                      <div className="h-px bg-gradient-to-r from-emerald-500 to-transparent flex-1" />
                    </div>

                    <h2 className="text-4xl md:text-5xl font-light text-slate-800 mb-4">{stage.title}</h2>

                    <p className="text-lg text-slate-600 leading-relaxed mb-8">{stage.description}</p>

                    {/* Location and blockchain data */}
                    <div className="bg-white rounded-2xl p-6 shadow-lg border border-slate-100">
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div>
                          <h4 className="font-semibold text-slate-800 mb-2">Location</h4>
                          <p className="text-slate-600 text-sm">{stage.location}</p>
                          <p className="text-xs text-slate-500 mt-1">
                            {stage.coordinates.lat.toFixed(4)}, {stage.coordinates.lng.toFixed(4)}
                          </p>
                        </div>

                        <div>
                          <h4 className="font-semibold text-slate-800 mb-2">Blockchain Hash</h4>
                          <p className="text-slate-600 text-xs font-mono break-all">{stage.blockHash}</p>
                          <p className="text-xs text-slate-500 mt-1">{stage.timestamp}</p>
                        </div>
                      </div>

                      {/* Stats */}
                      <div className="mt-6 pt-6 border-t border-slate-100">
                        <div className="grid grid-cols-3 gap-4">
                          {Object.entries(stage.stats).map(([key, value]) => (
                            <div key={key} className="text-center">
                              <div className="text-2xl font-bold text-emerald-600">
                                {visibleStages[index] && <AnimatedCounter value={value} suffix="%" />}
                              </div>
                              <div className="text-xs text-slate-500 capitalize">{key}</div>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Image */}
                  <div className={`${index % 2 === 0 ? "md:order-2" : "md:order-1"} relative`}>
                    <div className="relative overflow-hidden rounded-3xl shadow-2xl">
                      <img
                        src={stage.image || "/placeholder.svg"}
                        alt={stage.title}
                        className="w-full h-96 object-cover transition-transform duration-700 hover:scale-105"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />

                      {/* Interactive map pin */}
                      <div className="absolute top-4 right-4 w-8 h-8 bg-emerald-500 rounded-full flex items-center justify-center text-white shadow-lg animate-pulse">
                        <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                          <path
                            fillRule="evenodd"
                            d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z"
                            clipRule="evenodd"
                          />
                        </svg>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Progress indicator */}
        <div className="fixed top-1/2 right-8 transform -translate-y-1/2 z-30">
          <div className="flex flex-col space-y-4">
            {stages.map((_, index) => (
              <div
                key={index}
                className={`w-3 h-3 rounded-full transition-all duration-300 ${
                  activeStage >= index ? "bg-emerald-500 scale-125" : "bg-slate-300"
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </>
  )
}