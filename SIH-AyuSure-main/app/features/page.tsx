"use client"

import { Navigation } from "@/components/navigation"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Shield, MapPin, Smartphone, BarChart3, Users, Database, Wifi, FileText, Zap, Globe, Lock, ChevronDown, Star, Cpu, CheckCircle2, Activity } from "lucide-react"
import { Footer } from "@/components/footer"
import { useState, useEffect } from "react"

export default function FeaturesPage() {
  const [scrollY, setScrollY] = useState(0)
  const [hoveredFeature, setHoveredFeature] = useState<number | null>(null)
  const [visibleCards, setVisibleCards] = useState<boolean[]>([])

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY)
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  const coreFeatures = [
    {
      icon: Shield,
      title: "Permissioned Blockchain Network",
      description: "Built on Hyperledger Fabric/Corda for enterprise-grade security and scalability",
      details: [
        "Immutable transaction records",
        "Multi-party consensus mechanism",
        "Role-based access control",
        "Cryptographic data integrity",
      ],
      category: "Blockchain",
      gradient: "from-blue-500 to-indigo-600",
      bgGradient: "from-blue-50 to-indigo-50",
      stats: { transactions: "1M+", uptime: "99.99%" },
    },
    {
      icon: MapPin,
      title: "Geo-Tagged Data Capture",
      description: "IoT sensors and GPS integration for precise location and environmental tracking",
      details: [
        "Real-time GPS coordinates",
        "Environmental sensor data",
        "SMS-over-blockchain sync",
        "Offline data collection",
      ],
      category: "IoT",
      gradient: "from-emerald-500 to-green-600",
      bgGradient: "from-emerald-50 to-green-50",
      stats: { sensors: "500+", accuracy: "99.8%" },
    },
    {
      icon: Zap,
      title: "Smart Contracts",
      description: "Automated enforcement of compliance rules and quality standards",
      details: [
        "Geo-fencing validation",
        "Seasonal collection rules",
        "Species-specific limits",
        "Quality threshold checks",
      ],
      category: "Automation",
      gradient: "from-yellow-500 to-orange-600",
      bgGradient: "from-yellow-50 to-orange-50",
      stats: { contracts: "50+", automation: "95%" },
    },
    {
      icon: Smartphone,
      title: "Smart Labeling & Consumer Portal",
      description: "Unique QR codes providing instant access to complete provenance data",
      details: [
        "Batch-specific QR codes",
        "Web-based scanning",
        "Mobile-optimized interface",
        "Multi-language support",
      ],
      category: "Consumer",
      gradient: "from-purple-500 to-pink-600",
      bgGradient: "from-purple-50 to-pink-50",
      stats: { scans: "50k+", languages: "12" },
    },
    {
      icon: Database,
      title: "ERP/Quality System Integration",
      description: "Seamless integration with existing enterprise systems via RESTful APIs",
      details: ["FHIR-style metadata", "Real-time data sync", "Legacy system compatibility", "Custom API endpoints"],
      category: "Integration",
      gradient: "from-teal-500 to-cyan-600",
      bgGradient: "from-teal-50 to-cyan-50",
      stats: { integrations: "25+", apis: "100+" },
    },
    {
      icon: Wifi,
      title: "Low-Bandwidth Rural Mobile App",
      description: "Designed for rural areas with limited connectivity and offline capabilities",
      details: ["Offline data capture", "SMS synchronization", "Low-data usage design", "Multi-device support"],
      category: "Mobile",
      gradient: "from-rose-500 to-red-600",
      bgGradient: "from-rose-50 to-red-50",
      stats: { users: "1000+", offline: "72hrs" },
    },
    {
      icon: FileText,
      title: "Automated Compliance Reporting",
      description: "Generate reports aligned with AYUSH and international regulatory requirements",
      details: [
        "AYUSH compliance reports",
        "Sustainability certificates",
        "Audit trail generation",
        "Regulatory submissions",
      ],
      category: "Compliance",
      gradient: "from-indigo-500 to-purple-600",
      bgGradient: "from-indigo-50 to-purple-50",
      stats: { reports: "500+", compliance: "100%" },
    },
    {
      icon: BarChart3,
      title: "Real-Time Analytics Dashboard",
      description: "Comprehensive insights into supply chain performance and sustainability metrics",
      details: ["Harvest volume tracking", "Quality trend analysis", "Sustainability scoring", "Performance KPIs"],
      category: "Analytics",
      gradient: "from-green-500 to-emerald-600",
      bgGradient: "from-green-50 to-emerald-50",
      stats: { metrics: "200+", realtime: "24/7" },
    },
  ]

  const qualityValidations = [
    { 
      name: "Moisture Content", 
      threshold: "< 12%", 
      method: "Gravimetric analysis",
      icon: Activity,
      color: "text-blue-600",
      bgColor: "from-blue-50 to-cyan-50"
    },
    { 
      name: "Pesticide Residue", 
      threshold: "Below detection limit", 
      method: "LC-MS/MS",
      icon: Shield,
      color: "text-red-600",
      bgColor: "from-red-50 to-pink-50"
    },
    { 
      name: "Heavy Metals", 
      threshold: "WHO limits", 
      method: "ICP-MS",
      icon: Zap,
      color: "text-yellow-600",
      bgColor: "from-yellow-50 to-orange-50"
    },
    { 
      name: "DNA Barcoding", 
      threshold: "Species verification", 
      method: "PCR sequencing",
      icon: Database,
      color: "text-purple-600",
      bgColor: "from-purple-50 to-violet-50"
    },
    { 
      name: "Microbial Load", 
      threshold: "Pharmacopoeia standards", 
      method: "Culture methods",
      icon: Globe,
      color: "text-green-600",
      bgColor: "from-green-50 to-emerald-50"
    },
    { 
      name: "Active Compounds", 
      threshold: "Monograph specs", 
      method: "HPLC/UPLC",
      icon: Cpu,
      color: "text-indigo-600",
      bgColor: "from-indigo-50 to-blue-50"
    },
  ]

  const securityFeatures = [
    { 
      icon: Lock, 
      title: "Data Encryption", 
      description: "End-to-end encryption for all data transmission",
      gradient: "from-blue-500 to-indigo-600"
    },
    { 
      icon: Shield, 
      title: "AYUSH Compliant", 
      description: "Aligned with regulatory requirements",
      gradient: "from-emerald-500 to-green-600"
    },
    { 
      icon: Globe, 
      title: "Global Standards", 
      description: "WHO and international quality guidelines",
      gradient: "from-purple-500 to-pink-600"
    },
    { 
      icon: Users, 
      title: "Access Control", 
      description: "Role-based permissions and audit trails",
      gradient: "from-orange-500 to-red-600"
    },
  ]

  return (
    <main className="min-h-screen overflow-x-hidden">
      <Navigation />

      {/* Enhanced Hero Section */}
      <section className="relative py-32 overflow-hidden">
        {/* Dynamic Background */}
        <div 
          className="absolute inset-0 bg-gradient-to-br from-slate-900 via-purple-900 to-indigo-900"
          style={{ transform: `translateY(${scrollY * 0.5}px)` }}
        />
        
        {/* Animated Tech Pattern */}
        <div className="absolute inset-0 opacity-10">
          <svg className="w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
            <defs>
              <pattern id="techGrid" x="0" y="0" width="20" height="20" patternUnits="userSpaceOnUse">
                <path d="M20 0L0 0 0 20" stroke="currentColor" strokeWidth="0.5" fill="none" />
                <circle cx="0" cy="0" r="1" fill="currentColor" />
                <circle cx="20" cy="20" r="1" fill="currentColor" />
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#techGrid)" />
          </svg>
        </div>

        {/* Floating Tech Elements */}
        <div className="absolute inset-0">
          <div className="absolute top-1/4 left-1/6 w-4 h-4 bg-blue-400/30 rounded-full animate-pulse" />
          <div className="absolute top-1/3 right-1/4 w-2 h-2 bg-purple-400/40 rounded-full animate-ping" />
          <div className="absolute bottom-1/3 left-1/3 w-3 h-3 bg-indigo-400/20 rounded-full animate-bounce" />
          <div className="absolute top-2/3 right-1/6 w-1 h-1 bg-cyan-400/60 rounded-full animate-pulse" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            {/* Animated Central Icon */}
            <div className="inline-flex items-center justify-center w-32 h-32 mb-12 relative">
              <div className="absolute inset-0 bg-gradient-to-r from-blue-500 via-purple-500 to-indigo-600 rounded-full animate-spin" style={{ animationDuration: '12s' }} />
              <div className="absolute inset-2 bg-slate-900 rounded-full flex items-center justify-center">
                <div className="absolute inset-4 bg-gradient-to-r from-purple-400 to-blue-400 rounded-full animate-pulse" />
                <Star className="w-12 h-12 text-white z-10 animate-pulse" />
              </div>
            </div>

            <h1 className="text-5xl md:text-7xl font-bold mb-8">
              <span className="text-white">Comprehensive</span>
              <br />
              <span className="bg-gradient-to-r from-purple-400 via-pink-400 to-indigo-400 bg-clip-text text-transparent">
                Feature Set
              </span>
            </h1>
            
            <p className="text-xl md:text-2xl text-slate-300 max-w-4xl mx-auto mb-16 leading-relaxed">
              Our blockchain-based traceability platform combines cutting-edge technology with practical solutions for
              the Ayurvedic herb industry.
            </p>

            {/* Feature Categories Preview */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-4xl mx-auto">
              {[
                { name: "Blockchain", count: "8", icon: Shield },
                { name: "IoT Integration", count: "12", icon: MapPin },
                { name: "Analytics", count: "15", icon: BarChart3 },
                { name: "Security", count: "20", icon: Lock },
              ].map((category, index) => (
                <div key={index} className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 border border-white/20 transform hover:scale-105 transition-all duration-300">
                  <category.icon className="w-8 h-8 text-purple-300 mx-auto mb-3" />
                  <div className="text-2xl font-bold text-white mb-1">{category.count}+</div>
                  <div className="text-sm text-slate-300">{category.name}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Scroll Indicator */}
          <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
            <ChevronDown className="w-6 h-6 text-purple-300" />
          </div>
        </div>
      </section>

      {/* Enhanced Core Features */}
      <section className="py-24 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-white via-slate-50 to-gray-100" />
        
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-20">
            <div className="inline-block bg-purple-100 text-purple-800 px-4 py-2 rounded-full text-sm font-medium mb-6">
              Core Features
            </div>
            <h2 className="text-4xl md:text-5xl font-bold text-slate-800 mb-6">
              Enterprise-Grade 
              <span className="bg-gradient-to-r from-purple-600 to-indigo-600 bg-clip-text text-transparent"> Capabilities</span>
            </h2>
            <p className="text-xl text-slate-600 max-w-3xl mx-auto">
              Designed specifically for the unique needs of herbal supply chains with cutting-edge technology
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {coreFeatures.map((feature, index) => (
              <Card 
                key={index} 
                className={`group border-0 shadow-xl hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-3 bg-gradient-to-br ${feature.bgGradient} overflow-hidden relative cursor-pointer`}
                onMouseEnter={() => setHoveredFeature(index)}
                onMouseLeave={() => setHoveredFeature(null)}
              >
                {/* Animated Background */}
                <div className={`absolute inset-0 bg-gradient-to-br ${feature.gradient} opacity-0 group-hover:opacity-10 transition-opacity duration-500`} />
                
                {/* Floating Particles */}
                <div className="absolute top-4 right-4 w-2 h-2 bg-current opacity-20 rounded-full animate-ping" />
                <div className="absolute bottom-8 left-6 w-1 h-1 bg-current opacity-30 rounded-full animate-pulse" />
                
                <CardHeader className="relative z-10">
                  <div className="flex items-center justify-between mb-6">
                    <div className={`p-4 bg-white/90 backdrop-blur-sm rounded-2xl shadow-lg group-hover:scale-110 transition-transform duration-300`}>
                      <feature.icon className="h-12 w-12 text-slate-700" />
                    </div>
                    <div className="text-right">
                      <Badge 
                        variant="secondary" 
                        className={`bg-gradient-to-r ${feature.gradient} text-white border-0 group-hover:scale-105 transition-transform duration-300`}
                      >
                        {feature.category}
                      </Badge>
                    </div>
                  </div>
                  
                  <CardTitle className="text-xl font-bold text-slate-800 group-hover:text-slate-900 mb-4 leading-tight">
                    {feature.title}
                  </CardTitle>
                  <CardDescription className="text-base text-slate-600 leading-relaxed">
                    {feature.description}
                  </CardDescription>
                </CardHeader>
                
                <CardContent className="relative z-10">
                  {/* Feature Details */}
                  <div className="space-y-3 mb-6">
                    {feature.details.map((detail, detailIndex) => (
                      <div key={detailIndex} className="flex items-center space-x-3 group/item">
                        <div className={`w-2 h-2 bg-gradient-to-r ${feature.gradient} rounded-full group-hover/item:scale-125 transition-transform duration-200`} />
                        <span className="text-sm text-slate-700 group-hover/item:text-slate-900 transition-colors">
                          {detail}
                        </span>
                      </div>
                    ))}
                  </div>

                  {/* Stats */}
                  <div className="grid grid-cols-2 gap-4 pt-4 border-t border-slate-200">
                    {Object.entries(feature.stats).map(([key, value]) => (
                      <div key={key} className="text-center">
                        <div className={`text-lg font-bold bg-gradient-to-r ${feature.gradient} bg-clip-text text-transparent`}>
                          {value}
                        </div>
                        <div className="text-xs text-slate-500 capitalize">{key}</div>
                      </div>
                    ))}
                  </div>
                </CardContent>

                {/* Progress Indicator */}
                <div className="absolute bottom-0 left-0 right-0 h-1 bg-slate-200 overflow-hidden">
                  <div 
                    className={`h-full bg-gradient-to-r ${feature.gradient} transition-all duration-700 ${
                      hoveredFeature === index ? 'w-full' : 'w-0'
                    }`}
                  />
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Enhanced Quality Validations */}
      <section className="py-24 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-slate-100 to-gray-200" />
        
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-20">
            <div className="inline-block bg-green-100 text-green-800 px-4 py-2 rounded-full text-sm font-medium mb-6">
              Quality Assurance
            </div>
            <h2 className="text-4xl md:text-5xl font-bold text-slate-800 mb-6">
              Validation 
              <span className="bg-gradient-to-r from-green-600 to-emerald-600 bg-clip-text text-transparent"> Parameters</span>
            </h2>
            <p className="text-xl text-slate-600 max-w-3xl mx-auto">
              Comprehensive testing protocols ensure herb quality and safety standards meet international requirements
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {qualityValidations.map((validation, index) => (
              <Card key={index} className={`group border-0 shadow-lg hover:shadow-xl transition-all duration-500 transform hover:-translate-y-2 bg-gradient-to-br ${validation.bgColor} overflow-hidden relative`}>
                {/* Icon Background */}
                <div className="absolute top-4 right-4 opacity-10">
                  <validation.icon className="w-16 h-16" />
                </div>
                
                <CardContent className="p-8 relative z-10">
                  <div className="flex items-start space-x-4 mb-6">
                    <div className={`p-3 bg-white/90 backdrop-blur-sm rounded-xl shadow-md group-hover:scale-110 transition-transform duration-300`}>
                      <validation.icon className={`h-8 w-8 ${validation.color}`} />
                    </div>
                    <div className="flex-1">
                      <h3 className="font-bold text-xl text-slate-800 mb-2 group-hover:text-slate-900 transition-colors">
                        {validation.name}
                      </h3>
                    </div>
                  </div>
                  
                  <div className="space-y-4">
                    <div className="flex justify-between items-center p-3 bg-white/60 backdrop-blur-sm rounded-xl">
                      <span className="text-sm font-medium text-slate-700">Threshold:</span>
                      <Badge 
                        variant="outline" 
                        className="bg-white/80 border-slate-300 text-slate-700 font-semibold"
                      >
                        {validation.threshold}
                      </Badge>
                    </div>
                    <div className="flex justify-between items-center p-3 bg-white/60 backdrop-blur-sm rounded-xl">
                      <span className="text-sm font-medium text-slate-700">Method:</span>
                      <span className="text-sm font-bold text-slate-800">{validation.method}</span>
                    </div>
                  </div>

                  {/* Status Indicator */}
                  <div className="flex items-center justify-center mt-6 pt-4 border-t border-white/40">
                    <div className="flex items-center space-x-2">
                      <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
                      <span className="text-xs font-medium text-slate-600">Validated</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Enhanced Security & Compliance */}
      <section className="py-24 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-indigo-900 via-purple-900 to-pink-900" />
        
        {/* Animated Security Grid */}
        <div className="absolute inset-0 opacity-10">
          <svg className="w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
            <defs>
              <pattern id="securityGrid" x="0" y="0" width="25" height="25" patternUnits="userSpaceOnUse">
                <path d="M25 0H0V25" stroke="currentColor" strokeWidth="0.5" fill="none" />
                <path d="M12.5 0v25M0 12.5h25" stroke="currentColor" strokeWidth="0.25" fill="none" opacity="0.5" />
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#securityGrid)" />
          </svg>
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <div className="inline-block bg-purple-100 text-purple-800 px-4 py-2 rounded-full text-sm font-medium mb-6">
                Security & Compliance
              </div>
              
              <h2 className="text-4xl md:text-5xl font-bold text-white mb-8 leading-tight">
                Enterprise-Grade 
                <span className="bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">Security</span>
              </h2>
              
              <p className="text-xl text-purple-100 mb-12 leading-relaxed">
                Our platform meets the highest standards for data security, regulatory compliance, and industry best
                practices with military-grade encryption and international certifications.
              </p>

              <div className="grid grid-cols-2 gap-6">
                {securityFeatures.map((security, index) => (
                  <div key={index} className="group">
                    <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 border border-white/20 hover:bg-white/20 transition-all duration-300 transform hover:scale-105">
                      <div className={`p-3 bg-gradient-to-r ${security.gradient} rounded-xl mb-4 mx-auto w-fit group-hover:scale-110 transition-transform duration-300`}>
                        <security.icon className="h-8 w-8 text-white" />
                      </div>
                      <h3 className="font-bold text-white text-lg mb-2 group-hover:text-purple-100 transition-colors">
                        {security.title}
                      </h3>
                      <p className="text-purple-200 text-sm leading-relaxed group-hover:text-purple-100 transition-colors">
                        {security.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>

              {/* Compliance Badges */}
              <div className="flex flex-wrap gap-4 mt-12">
                {['ISO 27001', 'GDPR', 'SOC 2', 'HIPAA'].map((standard) => (
                  <div key={standard} className="bg-white/10 backdrop-blur-sm rounded-full px-4 py-2 border border-white/20">
                    <span className="text-sm font-medium text-white">{standard} Compliant</span>
                  </div>
                ))}
              </div>
            </div>
            
            <div className="relative">
              {/* Enhanced Security Visualization */}
              <div className="relative bg-white/10 backdrop-blur-sm rounded-3xl p-8 border border-white/20">
                <div className="aspect-square relative">
                  {/* Central Shield */}
                  <div className="absolute inset-1/4 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full flex items-center justify-center animate-pulse">
                    <Shield className="w-16 h-16 text-white" />
                  </div>
                  
                  {/* Orbiting Security Elements */}
                  <div className="absolute inset-0">
                    {securityFeatures.map((item, idx) => (
                      <div 
                        key={idx}
                        className="absolute w-12 h-12 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center animate-spin"
                        style={{ 
                          top: `${20 + idx * 15}%`, 
                          right: `${10 + idx * 20}%`,
                          animationDuration: `${8 + idx * 2}s`,
                          animationDirection: idx % 2 ? 'reverse' : 'normal'
                        }}
                      >
                        <item.icon className="w-6 h-6 text-white" />
                      </div>
                    ))}
                  </div>
                </div>

                {/* Security Stats */}
                <div className="grid grid-cols-3 gap-4 mt-8">
                  {[
                    { label: 'Uptime', value: '99.99%' },
                    { label: 'Encryption', value: '256-bit' },
                    { label: 'Audits', value: 'Daily' },
                  ].map((stat, idx) => (
                    <div key={idx} className="text-center p-3 bg-white/10 backdrop-blur-sm rounded-xl">
                      <div className="text-white font-bold text-lg">{stat.value}</div>
                      <div className="text-purple-200 text-xs">{stat.label}</div>
                    </div>
                  ))}
                </div>
              </div>
              
              {/* Floating Security Icons */}
              <div className="absolute -top-6 -right-6 w-16 h-16 bg-purple-400/20 rounded-full blur-xl animate-pulse" />
              <div className="absolute -bottom-4 -left-4 w-12 h-12 bg-pink-400/30 rounded-full blur-lg animate-bounce" />
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  )
}