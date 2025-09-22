"use client"

import { Navigation } from "@/components/navigation"
import { TimelineStep } from "@/components/timeline-step"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { MapPin, FlaskConical, Package, QrCode, CheckCircle, Zap, Shield, Smartphone, ChevronDown, ArrowRight } from "lucide-react"
import { Footer } from "@/components/footer"
import { useState, useEffect } from "react"

export default function HowItWorksPage() {
  const [scrollY, setScrollY] = useState(0)
  const [activeStep, setActiveStep] = useState(0)

  useEffect(() => {
    const handleScroll = () => {
      setScrollY(window.scrollY)
      
      // Determine active step based on scroll position
      const scrollProgress = window.scrollY / (document.documentElement.scrollHeight - window.innerHeight)
      const newActiveStep = Math.min(Math.floor(scrollProgress * steps.length * 1.2), steps.length - 1)
      setActiveStep(newActiveStep)
    }
    
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  const steps = [
    {
      step: 1,
      title: "Collection Event",
      description: "Farmers collect herbs with GPS coordinates, environmental data, and timestamps recorded on blockchain. IoT sensors capture soil conditions, weather, and moisture levels.",
      icon: <MapPin className="h-6 w-6" />,
      color: "from-green-500 to-emerald-600",
      bgColor: "from-green-50 to-emerald-50",
      stats: { accuracy: "99.8%", sensors: "24/7" },
    },
    {
      step: 2,
      title: "Processing Step",
      description: "Herbs undergo processing at certified facilities. Each step including drying, grinding, and preparation is recorded with facility details, methods used, and quality parameters.",
      icon: <FlaskConical className="h-6 w-6" />,
      color: "from-blue-500 to-cyan-600",
      bgColor: "from-blue-50 to-cyan-50",
      stats: { facilities: "50+", uptime: "99.9%" },
    },
    {
      step: 3,
      title: "Quality Testing",
      description: "Comprehensive lab testing for moisture content, pesticide residue, heavy metals, and DNA barcoding. All results are cryptographically signed and stored on blockchain.",
      icon: <CheckCircle className="h-6 w-6" />,
      color: "from-purple-500 to-violet-600",
      bgColor: "from-purple-50 to-violet-50",
      stats: { tests: "15+", precision: "99.99%" },
    },
    {
      step: 4,
      title: "Packaging & QR Label",
      description: "Each batch receives a unique QR code containing the complete provenance data. Smart contracts ensure only verified batches receive QR codes for consumer access.",
      icon: <Package className="h-6 w-6" />,
      color: "from-orange-500 to-red-600",
      bgColor: "from-orange-50 to-red-50",
      stats: { batches: "1000+", security: "256-bit" },
    },
    {
      step: 5,
      title: "Consumer Scan",
      description: "Consumers scan QR codes to access complete traceability information including farm location, processing details, lab results, and sustainability certificates.",
      icon: <QrCode className="h-6 w-6" />,
      color: "from-teal-500 to-green-600",
      bgColor: "from-teal-50 to-green-50",
      stats: { scans: "50k+", response: "<1sec" },
    },
  ]

  const technologies = [
    {
      title: "Permissioned Blockchain",
      description: "Hyperledger Fabric ensures data integrity and controlled access",
      features: ["Immutable records", "Smart contracts", "Multi-party consensus"],
      icon: Shield,
      color: "text-blue-600",
      gradient: "from-blue-500 to-indigo-600",
      bgGradient: "from-blue-50 to-indigo-50",
    },
    {
      title: "IoT & GPS Integration",
      description: "Real-time data capture from field to facility",
      features: ["Environmental sensors", "GPS coordinates", "Automated data sync"],
      icon: Zap,
      color: "text-emerald-600",
      gradient: "from-emerald-500 to-green-600",
      bgGradient: "from-emerald-50 to-green-50",
    },
    {
      title: "Mobile Applications",
      description: "User-friendly interfaces for all stakeholders",
      features: ["Offline capability", "SMS integration", "Multi-language support"],
      icon: Smartphone,
      color: "text-purple-600",
      gradient: "from-purple-500 to-pink-600",
      bgGradient: "from-purple-50 to-pink-50",
    },
  ]

  const benefits = [
    { title: "100% Transparency", value: "Complete traceability", icon: CheckCircle },
    { title: "Real-time Tracking", value: "Live updates", icon: Zap },
    { title: "Immutable Records", value: "Blockchain secured", icon: Shield },
    { title: "Global Access", value: "Worldwide scanning", icon: QrCode },
  ]

  return (
    <main className="min-h-screen overflow-x-hidden">
      <Navigation />

      {/* Enhanced Hero Section with Animation */}
      <section className="relative py-32 overflow-hidden">
        {/* Dynamic Background */}
        <div 
          className="absolute inset-0 bg-gradient-to-br from-slate-900 via-blue-900 to-indigo-900"
          style={{ transform: `translateY(${scrollY * 0.5}px)` }}
        />
        
        {/* Animated Particles */}
        <div className="absolute inset-0">
          <div className="absolute top-20 left-1/4 w-2 h-2 bg-blue-400 rounded-full animate-ping" style={{ animationDelay: '0s' }} />
          <div className="absolute top-1/3 right-1/4 w-1 h-1 bg-indigo-400 rounded-full animate-pulse" style={{ animationDelay: '1s' }} />
          <div className="absolute bottom-1/3 left-1/6 w-3 h-3 bg-cyan-400/30 rounded-full animate-bounce" style={{ animationDelay: '2s' }} />
          <div className="absolute top-1/2 right-1/6 w-1 h-1 bg-blue-300 rounded-full animate-ping" style={{ animationDelay: '1.5s' }} />
        </div>

        {/* Circuit Board Pattern */}
        <div className="absolute inset-0 opacity-10">
          <svg className="w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
            <defs>
              <pattern id="circuit" x="0" y="0" width="20" height="20" patternUnits="userSpaceOnUse">
                <path d="M10 0v20M0 10h20" stroke="currentColor" strokeWidth="0.5" fill="none" />
                <circle cx="10" cy="10" r="1.5" fill="currentColor" />
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#circuit)" />
          </svg>
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            {/* Animated Icon */}
            <div className="inline-flex items-center justify-center w-32 h-32 mb-8 relative">
              <div className="absolute inset-0 bg-gradient-to-r from-blue-500 to-indigo-600 rounded-full animate-spin" style={{ animationDuration: '8s' }} />
              <div className="absolute inset-2 bg-slate-900 rounded-full flex items-center justify-center">
                <Zap className="w-16 h-16 text-blue-400 animate-pulse" />
              </div>
            </div>

            <h1 className="text-5xl md:text-7xl font-bold mb-8">
              <span className="text-white">How Our</span>
              <br />
              <span className="bg-gradient-to-r from-blue-400 via-cyan-400 to-indigo-400 bg-clip-text text-transparent">
                System Works
              </span>
            </h1>
            
            <p className="text-xl md:text-2xl text-slate-300 max-w-4xl mx-auto mb-12 leading-relaxed">
              Follow the complete journey of Ayurvedic herbs from collection to consumer through our 
              blockchain-powered traceability system.
            </p>

            {/* Benefits Grid */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-16 max-w-4xl mx-auto">
              {benefits.map((benefit, index) => (
                <div key={index} className="bg-white/10 backdrop-blur-sm rounded-2xl p-4 border border-white/20 transform hover:scale-105 transition-all duration-300">
                  <benefit.icon className="w-6 h-6 text-blue-400 mx-auto mb-2" />
                  <div className="text-sm font-bold text-white mb-1">{benefit.title}</div>
                  <div className="text-xs text-slate-300">{benefit.value}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Scroll Indicator */}
          <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
            <ChevronDown className="w-6 h-6 text-blue-300" />
          </div>
        </div>
      </section>

      {/* Enhanced Interactive Timeline */}
      <section className="py-24 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-white via-slate-50 to-gray-100" />
        
        {/* Timeline Progress Bar */}
        <div className="fixed top-0 left-0 w-full h-1 bg-slate-200 z-50">
          <div 
            className="h-full bg-gradient-to-r from-blue-500 to-indigo-600 transition-all duration-300"
            style={{ width: `${(scrollY / (document.documentElement.scrollHeight - window.innerHeight)) * 100}%` }}
          />
        </div>

        <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-20">
            <div className="inline-block bg-blue-100 text-blue-800 px-4 py-2 rounded-full text-sm font-medium mb-6">
              Step-by-Step Process
            </div>
            <h2 className="text-4xl md:text-5xl font-bold text-slate-800 mb-6">
              Blockchain 
              <span className="bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent"> Journey</span>
            </h2>
            <p className="text-xl text-slate-600 max-w-3xl mx-auto">
              Each step is recorded immutably on the blockchain, creating an unbreakable chain of trust
            </p>
          </div>

          <div className="space-y-12">
            {steps.map((step, index) => (
              <div key={step.step} className="relative">
                {/* Connection Line */}
                {index < steps.length - 1 && (
                  <div className="absolute left-1/2 top-32 w-1 h-20 transform -translate-x-1/2 z-0">
                    <div className={`w-full h-full bg-gradient-to-b ${step.color} opacity-30 rounded-full`} />
                  </div>
                )}
                
                <div className={`relative bg-gradient-to-br ${step.bgColor} rounded-3xl p-8 shadow-xl hover:shadow-2xl transform transition-all duration-500 ${
                  activeStep >= index ? 'scale-100 opacity-100' : 'scale-95 opacity-60'
                } hover:scale-105`}>
                  
                  {/* Step Number Badge */}
                  <div className="absolute -top-4 left-8">
                    <div className={`w-12 h-12 bg-gradient-to-r ${step.color} rounded-full flex items-center justify-center shadow-lg`}>
                      <span className="text-white font-bold text-lg">{step.step}</span>
                    </div>
                  </div>

                  <div className="grid md:grid-cols-3 gap-8 items-center">
                    {/* Icon Section */}
                    <div className="text-center md:text-left">
                      <div className={`inline-flex p-6 bg-white/80 backdrop-blur-sm rounded-2xl shadow-lg mb-4 transform transition-transform duration-300 hover:scale-110`}>
                        <div className={`w-16 h-16 bg-gradient-to-r ${step.color} rounded-xl flex items-center justify-center`}>
                          {step.icon}
                        </div>
                      </div>
                      <h3 className="text-2xl font-bold text-slate-800 mb-2">{step.title}</h3>
                      
                      {/* Stats */}
                      <div className="flex justify-center md:justify-start space-x-4 mt-4">
                        {Object.entries(step.stats).map(([key, value]) => (
                          <div key={key} className="text-center">
                            <div className="text-lg font-bold text-slate-700">{value}</div>
                            <div className="text-xs text-slate-500 capitalize">{key}</div>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Description */}
                    <div className="md:col-span-2">
                      <p className="text-lg text-slate-700 leading-relaxed mb-6">
                        {step.description}
                      </p>
                      
                      {/* Feature Pills */}
                      <div className="flex flex-wrap gap-2">
                        {step.title.split(' ').map((word, idx) => (
                          <span key={idx} className={`px-3 py-1 bg-gradient-to-r ${step.color} text-white text-xs font-medium rounded-full opacity-80`}>
                            {word}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Progress Indicator */}
                  <div className="absolute bottom-0 left-0 right-0 h-1 bg-slate-200 rounded-b-3xl overflow-hidden">
                    <div 
                      className={`h-full bg-gradient-to-r ${step.color} transition-all duration-1000 ${
                        activeStep >= index ? 'w-full' : 'w-0'
                      }`}
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Enhanced Technology Stack */}
      <section className="py-24 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-slate-50 to-gray-100" />
        
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-20">
            <div className="inline-block bg-indigo-100 text-indigo-800 px-4 py-2 rounded-full text-sm font-medium mb-6">
              Technology Stack
            </div>
            <h2 className="text-4xl md:text-5xl font-bold text-slate-800 mb-6">
              Cutting-Edge 
              <span className="bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent"> Technologies</span>
            </h2>
            <p className="text-xl text-slate-600 max-w-3xl mx-auto">
              Our platform combines cutting-edge technologies to ensure reliability, scalability, and accessibility
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {technologies.map((tech, index) => (
              <Card key={index} className={`group border-0 shadow-xl hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-3 bg-gradient-to-br ${tech.bgGradient} overflow-hidden relative`}>
                {/* Animated Background */}
                <div className={`absolute inset-0 bg-gradient-to-br ${tech.gradient} opacity-0 group-hover:opacity-10 transition-opacity duration-500`} />
                
                {/* Floating Icon */}
                <div className="absolute -top-6 -right-6 w-16 h-16 bg-white/20 rounded-full blur-xl" />
                
                <CardHeader className="relative z-10">
                  <div className="flex items-center justify-between mb-6">
                    <div className={`p-4 bg-white/90 backdrop-blur-sm rounded-2xl shadow-lg group-hover:scale-110 transition-transform duration-300`}>
                      <tech.icon className={`h-12 w-12 ${tech.color}`} />
                    </div>
                    <div className="text-right">
                      <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse" />
                      <span className="text-xs text-slate-500 mt-1">Active</span>
                    </div>
                  </div>
                  
                  <CardTitle className="text-2xl font-bold text-slate-800 group-hover:text-slate-900 mb-4">
                    {tech.title}
                  </CardTitle>
                  <CardDescription className="text-base text-slate-600 leading-relaxed">
                    {tech.description}
                  </CardDescription>
                </CardHeader>
                
                <CardContent className="relative z-10">
                  <div className="space-y-3">
                    {tech.features.map((feature, featureIndex) => (
                      <div key={featureIndex} className="flex items-center space-x-3 group/item">
                        <div className={`p-1 rounded-full bg-gradient-to-r ${tech.gradient} group-hover/item:scale-110 transition-transform duration-200`}>
                          <CheckCircle className="h-4 w-4 text-white" />
                        </div>
                        <span className="text-sm text-slate-700 group-hover/item:text-slate-900 transition-colors">
                          {feature}
                        </span>
                      </div>
                    ))}
                  </div>
                  
                  {/* Learn More Button */}
                  <div className="mt-6 pt-4 border-t border-slate-200">
                    <button className="flex items-center text-sm font-medium text-slate-600 hover:text-slate-800 group-hover:translate-x-1 transition-all duration-200">
                      Learn More <ArrowRight className="w-4 h-4 ml-1" />
                    </button>
                  </div>
                </CardContent>

                {/* Animated Border */}
                <div className={`absolute inset-0 rounded-lg border-2 border-transparent bg-gradient-to-r ${tech.gradient} opacity-0 group-hover:opacity-100 transition-opacity duration-500`} style={{ mask: 'linear-gradient(#fff 0 0) padding-box, linear-gradient(#fff 0 0)', maskComposite: 'exclude' }} />
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Enhanced Smart Contracts Section */}
      <section className="py-24 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-indigo-900 via-purple-900 to-pink-900" />
        
        {/* Animated Grid Background */}
        <div className="absolute inset-0 opacity-10">
          <svg className="w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
            <defs>
              <pattern id="grid" x="0" y="0" width="10" height="10" patternUnits="userSpaceOnUse">
                <path d="M10 0H0V10" stroke="currentColor" strokeWidth="0.5" fill="none" />
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#grid)" />
          </svg>
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <div className="inline-block bg-purple-100 text-purple-800 px-4 py-2 rounded-full text-sm font-medium mb-6">
                Smart Contracts
              </div>
              
              <h2 className="text-4xl md:text-5xl font-bold text-white mb-8">
                Automated 
                <span className="bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent"> Enforcement</span>
              </h2>
              
              <p className="text-xl text-purple-100 mb-12 leading-relaxed">
                Our smart contracts automatically enforce compliance rules and quality standards, ensuring that only
                authentic, properly sourced herbs enter the supply chain.
              </p>

              <div className="space-y-6">
                {[
                  { title: "Geo-fencing Rules", desc: "Ensures herbs are collected from approved regions", icon: MapPin, color: "from-green-400 to-emerald-500" },
                  { title: "Seasonal Restrictions", desc: "Validates collection timing for optimal potency", icon: CheckCircle, color: "from-blue-400 to-cyan-500" },
                  { title: "Quality Validations", desc: "Automated checks for moisture, pesticides, and purity", icon: Shield, color: "from-purple-400 to-pink-500" },
                ].map((item, index) => (
                  <div key={index} className="group flex items-start space-x-4 p-6 bg-white/10 backdrop-blur-sm rounded-2xl border border-white/20 hover:bg-white/20 transition-all duration-300">
                    <div className={`p-3 bg-gradient-to-r ${item.color} rounded-xl group-hover:scale-110 transition-transform duration-300`}>
                      <item.icon className="h-6 w-6 text-white" />
                    </div>
                    <div>
                      <h3 className="font-bold text-white text-lg mb-2 group-hover:text-purple-100 transition-colors">
                        {item.title}
                      </h3>
                      <p className="text-purple-200 group-hover:text-purple-100 transition-colors">
                        {item.desc}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            
            <div className="relative">
              {/* Enhanced Image Container */}
              <div className="relative overflow-hidden rounded-3xl shadow-2xl transform hover:scale-105 transition-all duration-700">
                <img
                  src="/blockchain-network-diagram-with-smart-contracts.jpg"
                  alt="Smart Contract Network"
                  className="w-full h-96 object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                
                {/* Overlay Stats */}
                <div className="absolute bottom-6 left-6 right-6">
                  <div className="grid grid-cols-3 gap-4">
                    {[
                      { label: "Contracts", value: "50+" },
                      { label: "Uptime", value: "99.9%" },
                      { label: "Security", value: "256bit" },
                    ].map((stat, idx) => (
                      <div key={idx} className="bg-white/20 backdrop-blur-sm rounded-lg p-3 text-center">
                        <div className="text-white font-bold text-lg">{stat.value}</div>
                        <div className="text-purple-200 text-xs">{stat.label}</div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
              
              {/* Floating Elements */}
              <div className="absolute -top-8 -right-8 w-20 h-20 bg-purple-400/20 rounded-full blur-2xl animate-pulse" />
              <div className="absolute -bottom-4 -left-4 w-16 h-16 bg-pink-400/30 rounded-full blur-xl animate-bounce" />
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  )
}