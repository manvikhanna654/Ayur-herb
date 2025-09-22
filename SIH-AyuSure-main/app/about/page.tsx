"use client"

import { Navigation } from "@/components/navigation"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Leaf, Users, Shield, Globe, Award, Heart, ChevronDown, Sparkles } from "lucide-react"
import { Footer } from "@/components/footer"
import { useState, useEffect } from "react"

export default function AboutPage() {
  const [scrollY, setScrollY] = useState(0)
  const [visibleCards, setVisibleCards] = useState<boolean[]>([])

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY)
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  const challenges = [
    {
      icon: Shield,
      title: "Mislabeling & Adulteration",
      description: "Up to 30% of herbal products in the market contain incorrect or adulterated ingredients",
      color: "text-red-500",
      bgGradient: "from-red-50 to-orange-50",
      stat: "30%",
    },
    {
      icon: Globe,
      title: "Fragmented Supply Chains",
      description: "Complex networks with multiple intermediaries make tracking origins nearly impossible",
      color: "text-orange-500",
      bgGradient: "from-orange-50 to-yellow-50",
      stat: "85%",
    },
    {
      icon: Users,
      title: "Lack of Farmer Recognition",
      description: "Traditional farmers receive minimal compensation despite being the foundation of the industry",
      color: "text-yellow-600",
      bgGradient: "from-yellow-50 to-amber-50",
      stat: "60%",
    },
  ]

  const solutions = [
    {
      icon: Leaf,
      title: "Blockchain Transparency",
      description: "Immutable records of every transaction and process in the supply chain",
      color: "text-emerald-500",
      bgGradient: "from-emerald-50 to-green-50",
      feature: "100% Traceable",
    },
    {
      icon: Award,
      title: "IoT Integration",
      description: "Real-time data capture from sensors monitoring environmental conditions",
      color: "text-blue-500",
      bgGradient: "from-blue-50 to-cyan-50",
      feature: "Real-time Monitoring",
    },
    {
      icon: Heart,
      title: "Sustainable Practices",
      description: "Promoting eco-friendly farming and fair compensation for farmers",
      color: "text-pink-500",
      bgGradient: "from-pink-50 to-rose-50",
      feature: "Eco-Friendly",
    },
  ]

  const stats = [
    { number: "500+", label: "Farmers Connected", icon: Users },
    { number: "1000+", label: "Herbs Tracked", icon: Leaf },
    { number: "99.9%", label: "Accuracy Rate", icon: Award },
    { number: "24/7", label: "Monitoring", icon: Globe },
  ]

  return (
    <main className="min-h-screen overflow-x-hidden">
      <Navigation />

      {/* Enhanced Hero Section with Parallax */}
      <section className="relative py-32 overflow-hidden">
        {/* Animated Background */}
        <div 
          className="absolute inset-0 bg-gradient-to-br from-emerald-900 via-teal-800 to-green-900"
          style={{ transform: `translateY(${scrollY * 0.5}px)` }}
        />
        
        {/* Floating Elements */}
        <div className="absolute inset-0">
          <div className="absolute top-20 left-10 w-16 h-16 bg-emerald-400/20 rounded-full blur-xl animate-pulse" />
          <div className="absolute top-40 right-20 w-12 h-12 bg-teal-400/30 rounded-full blur-lg animate-bounce" />
          <div className="absolute bottom-32 left-1/4 w-20 h-20 bg-green-400/10 rounded-full blur-2xl animate-pulse" />
          <div className="absolute top-1/3 right-1/3 w-8 h-8 bg-emerald-300/40 rounded-full blur-md animate-ping" />
        </div>

        {/* Pattern Overlay */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute inset-0" style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
          }} />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            {/* Animated Icon */}
            <div className="inline-flex items-center justify-center w-24 h-24 bg-white/10 backdrop-blur-sm rounded-full mb-8 animate-bounce">
              <Sparkles className="w-12 h-12 text-emerald-300" />
            </div>
            
            <h1 className="text-5xl md:text-7xl font-bold text-white mb-8 animate-fade-in">
              <span className="bg-gradient-to-r from-emerald-300 to-teal-200 bg-clip-text text-transparent">
                Revolutionizing
              </span>
              <br />
              <span className="text-white/90">Ayurvedic Heritage</span>
            </h1>
            
            <p className="text-xl md:text-2xl text-emerald-100 max-w-4xl mx-auto mb-12 leading-relaxed">
              Bridging ancient wisdom with cutting-edge technology to ensure authenticity, 
              sustainability, and transparency of Ayurvedic herbs from farm to consumer.
            </p>

            {/* Animated Stats */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-16">
              {stats.map((stat, index) => (
                <div 
                  key={index}
                  className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 border border-white/20 transform hover:scale-105 transition-all duration-300"
                  style={{ animationDelay: `${index * 200}ms` }}
                >
                  <stat.icon className="w-8 h-8 text-emerald-300 mx-auto mb-2" />
                  <div className="text-3xl font-bold text-white mb-1">{stat.number}</div>
                  <div className="text-sm text-emerald-200">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Scroll Indicator */}
          <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
            <ChevronDown className="w-6 h-6 text-emerald-300" />
          </div>
        </div>
      </section>

      {/* Enhanced Mission Section with Split Animation */}
      <section className="py-24 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-white via-emerald-50/30 to-teal-50/50" />
        
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div className="transform transition-all duration-1000 hover:scale-105">
              <div className="inline-block bg-emerald-100 text-emerald-800 px-4 py-2 rounded-full text-sm font-medium mb-6">
                Our Mission
              </div>
              
              <h2 className="text-4xl md:text-5xl font-bold text-slate-800 mb-8 leading-tight">
                Creating a 
                <span className="bg-gradient-to-r from-emerald-600 to-teal-600 bg-clip-text text-transparent"> Transparent </span>
                Ecosystem
              </h2>
              
              <div className="space-y-6">
                <p className="text-lg text-slate-600 leading-relaxed">
                  To create a transparent, sustainable, and trustworthy ecosystem for Ayurvedic herbs by leveraging
                  blockchain technology, IoT sensors, and geo-tagging to track every herb from its natural habitat to the
                  consumer's hands.
                </p>
                
                <div className="bg-gradient-to-r from-emerald-50 to-teal-50 p-6 rounded-2xl border border-emerald-100">
                  <p className="text-lg text-slate-700 leading-relaxed font-medium">
                    We believe consumers deserve transparency, farmers deserve fair compensation, 
                    and Ayurveda deserves protection from adulteration.
                  </p>
                </div>
              </div>

              {/* Mission Features */}
              <div className="grid grid-cols-3 gap-4 mt-8">
                <div className="text-center p-4 bg-white rounded-xl shadow-sm hover:shadow-md transition-shadow">
                  <div className="w-12 h-12 bg-emerald-100 rounded-full flex items-center justify-center mx-auto mb-2">
                    <Shield className="w-6 h-6 text-emerald-600" />
                  </div>
                  <div className="text-sm font-medium text-slate-700">Authentic</div>
                </div>
                <div className="text-center p-4 bg-white rounded-xl shadow-sm hover:shadow-md transition-shadow">
                  <div className="w-12 h-12 bg-teal-100 rounded-full flex items-center justify-center mx-auto mb-2">
                    <Leaf className="w-6 h-6 text-teal-600" />
                  </div>
                  <div className="text-sm font-medium text-slate-700">Sustainable</div>
                </div>
                <div className="text-center p-4 bg-white rounded-xl shadow-sm hover:shadow-md transition-shadow">
                  <div className="w-12 h-12 bg-emerald-100 rounded-full flex items-center justify-center mx-auto mb-2">
                    <Heart className="w-6 h-6 text-emerald-600" />
                  </div>
                  <div className="text-sm font-medium text-slate-700">Ethical</div>
                </div>
              </div>
            </div>
            
            <div className="relative">
              {/* Image with enhanced styling */}
              <div className="relative overflow-hidden rounded-3xl shadow-2xl transform hover:scale-105 transition-all duration-700">
                <img
                  src="/ayurvedic-herbs-being-harvested-by-farmers-in-trad.jpg"
                  alt="Farmers harvesting Ayurvedic herbs"
                  className="w-full h-96 object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />
                
                {/* Overlay Badge */}
                <div className="absolute bottom-6 left-6 bg-white/90 backdrop-blur-sm rounded-2xl p-4">
                  <div className="flex items-center space-x-3">
                    <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse" />
                    <span className="text-sm font-medium text-slate-800">Live from Kerala Farms</span>
                  </div>
                </div>
              </div>
              
              {/* Floating Elements */}
              <div className="absolute -top-6 -right-6 w-16 h-16 bg-emerald-400/20 rounded-full blur-xl animate-pulse" />
              <div className="absolute -bottom-4 -left-4 w-12 h-12 bg-teal-400/30 rounded-full blur-lg animate-bounce" />
            </div>
          </div>
        </div>
      </section>

      {/* Enhanced Challenges Section */}
      <section className="py-24 relative">
        <div className="absolute inset-0 bg-gradient-to-br from-slate-50 to-gray-100" />
        
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-20">
            <div className="inline-block bg-red-100 text-red-800 px-4 py-2 rounded-full text-sm font-medium mb-6">
              Current Challenges
            </div>
            <h2 className="text-4xl md:text-5xl font-bold text-slate-800 mb-6">
              Problems We're 
              <span className="bg-gradient-to-r from-red-600 to-orange-600 bg-clip-text text-transparent"> Solving</span>
            </h2>
            <p className="text-xl text-slate-600 max-w-3xl mx-auto">
              The Ayurvedic herb industry faces significant challenges that compromise quality and trust
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {challenges.map((challenge, index) => (
              <Card key={index} className={`group border-0 shadow-lg hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2 bg-gradient-to-br ${challenge.bgGradient} overflow-hidden relative`}>
                {/* Animated Background */}
                <div className="absolute inset-0 bg-gradient-to-br from-white/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                
                <CardHeader className="relative z-10">
                  <div className="flex items-center justify-between mb-4">
                    <challenge.icon className={`h-14 w-14 ${challenge.color} group-hover:scale-110 transition-transform duration-300`} />
                    <div className={`text-3xl font-bold ${challenge.color} opacity-60`}>{challenge.stat}</div>
                  </div>
                  <CardTitle className="text-xl font-bold text-slate-800 group-hover:text-slate-900">{challenge.title}</CardTitle>
                </CardHeader>
                <CardContent className="relative z-10">
                  <CardDescription className="text-base text-slate-600 leading-relaxed">{challenge.description}</CardDescription>
                </CardContent>
                
                {/* Floating Particles */}
                <div className="absolute top-4 right-4 w-2 h-2 bg-current opacity-20 rounded-full animate-ping" />
                <div className="absolute bottom-8 left-4 w-1 h-1 bg-current opacity-30 rounded-full animate-pulse" />
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Enhanced Solutions Section */}
      <section className="py-24 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-emerald-50 via-white to-teal-50" />
        
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-20">
            <div className="inline-block bg-emerald-100 text-emerald-800 px-4 py-2 rounded-full text-sm font-medium mb-6">
              Our Solutions
            </div>
            <h2 className="text-4xl md:text-5xl font-bold text-slate-800 mb-6">
              Technology That 
              <span className="bg-gradient-to-r from-emerald-600 to-teal-600 bg-clip-text text-transparent"> Transforms</span>
            </h2>
            <p className="text-xl text-slate-600 max-w-3xl mx-auto">
              Combining blockchain, IoT, and traditional knowledge to create a comprehensive traceability system
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {solutions.map((solution, index) => (
              <Card key={index} className={`group border-0 shadow-lg hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-3 bg-gradient-to-br ${solution.bgGradient} overflow-hidden relative`}>
                {/* Animated Background */}
                <div className="absolute inset-0 bg-gradient-to-br from-white/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                
                <CardHeader className="relative z-10">
                  <div className="flex items-center justify-between mb-4">
                    <div className={`p-3 rounded-2xl bg-white/80 backdrop-blur-sm shadow-lg group-hover:scale-110 transition-transform duration-300`}>
                      <solution.icon className={`h-10 w-10 ${solution.color}`} />
                    </div>
                    <div className="bg-white/90 backdrop-blur-sm rounded-full px-3 py-1">
                      <span className={`text-xs font-bold ${solution.color}`}>{solution.feature}</span>
                    </div>
                  </div>
                  <CardTitle className="text-xl font-bold text-slate-800 group-hover:text-slate-900">{solution.title}</CardTitle>
                </CardHeader>
                <CardContent className="relative z-10">
                  <CardDescription className="text-base text-slate-600 leading-relaxed">{solution.description}</CardDescription>
                </CardContent>
                
                {/* Progress Bar */}
                <div className="absolute bottom-0 left-0 h-1 bg-gradient-to-r from-transparent via-current to-transparent opacity-20 w-full group-hover:opacity-40 transition-opacity duration-500" />
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Enhanced Team Section */}
      <section className="py-24 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-slate-900 via-slate-800 to-emerald-900" />
        
        {/* Animated Background Pattern */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute inset-0" style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='100' height='100' viewBox='0 0 100 100' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.1'%3E%3Ccircle cx='50' cy='50' r='4'/%3E%3Ccircle cx='20' cy='20' r='2'/%3E%3Ccircle cx='80' cy='20' r='2'/%3E%3Ccircle cx='20' cy='80' r='2'/%3E%3Ccircle cx='80' cy='80' r='2'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
          }} />
        </div>
        
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <div className="inline-block bg-emerald-100 text-emerald-800 px-4 py-2 rounded-full text-sm font-medium mb-6">
              Research Excellence
            </div>
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
              Developed at 
              <span className="bg-gradient-to-r from-emerald-400 to-teal-300 bg-clip-text text-transparent"> AIIA</span>
            </h2>
            <p className="text-xl text-slate-300 max-w-3xl mx-auto">
              This project is developed at the All India Institute of Ayurveda (AIIA), combining traditional Ayurvedic
              knowledge with cutting-edge technology to preserve and protect our herbal heritage.
            </p>
          </div>

          <Card className="max-w-5xl mx-auto bg-white/10 backdrop-blur-sm border-white/20 overflow-hidden">
            <CardContent className="p-0">
              <div className="grid md:grid-cols-2 gap-0">
                <div className="relative overflow-hidden">
                  <img
                    src="/all-india-institute-of-ayurveda-building.jpg"
                    alt="AIIA Building"
                    className="w-full h-80 md:h-full object-cover transform hover:scale-110 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-r from-transparent to-black/30" />
                </div>
                
                <div className="p-12 flex flex-col justify-center">
                  <h3 className="text-3xl font-bold mb-6 text-white">All India Institute of Ayurveda</h3>
                  <p className="text-slate-300 mb-8 leading-relaxed">
                    A premier institute dedicated to advancing Ayurvedic education, research, and healthcare through
                    innovative approaches that honor traditional wisdom while embracing modern technology.
                  </p>
                  
                  <div className="grid grid-cols-2 gap-4">
                    <div className="text-center p-4 bg-white/10 rounded-xl">
                      <div className="text-2xl font-bold text-emerald-400">50+</div>
                      <div className="text-xs text-slate-400">Research Projects</div>
                    </div>
                    <div className="text-center p-4 bg-white/10 rounded-xl">
                      <div className="text-2xl font-bold text-teal-400">100+</div>
                      <div className="text-xs text-slate-400">Expert Researchers</div>
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      <Footer />

      <style jsx>{`
        @keyframes fade-in {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-fade-in {
          animation: fade-in 1s ease-out forwards;
        }
      `}</style>
    </main>
  )
}