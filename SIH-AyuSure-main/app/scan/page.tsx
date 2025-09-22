"use client"

import { useState } from "react"
import { Navigation } from "@/components/navigation"
import { QRScanner } from "@/components/qr-scanner"
import { ProvenanceDisplay } from "@/components/provenance-display"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { QrCode, Shield, Leaf, TrendingUp, Scan, CheckCircle, Clock, Smartphone } from "lucide-react"
import { Footer } from "@/components/footer"

// Mock API function to simulate fetching batch data
const fetchBatchData = async (batchId: string) => {
  // Simulate API delay
  await new Promise((resolve) => setTimeout(resolve, 1000))

  // Mock data - in real implementation, this would come from blockchain API
  const mockData = {
    "BATCH-ASHWA-20250905-001": {
      batch_id: "BATCH-ASHWA-20250905-001",
      species: "Ashwagandha (Withania somnifera)",
      collector: {
        id: "FARMER123",
        name: "Ramesh Sharma",
        location: "Neemuch, Madhya Pradesh",
        coordinates: { lat: 23.4567, lng: 77.1234 },
      },
      collection_event: {
        date: "2025-09-01",
        condition: "Sunny, 32°C",
        moisture: "11%",
      },
      processing_step: {
        facility: "Ayush Herbal Processing Unit, Indore",
        date: "2025-09-02",
        method: "Drying & Grinding",
      },
      lab_test: {
        lab: "Central Herbal Testing Lab, Bhopal",
        date: "2025-09-03",
        results: {
          moisture: "9.8%",
          pesticide_residue: "Below Detection Limit",
          DNA_barcode: "Verified",
        },
      },
      compliance: {
        geo_fencing: "Valid",
        sustainability_certificate: "NMPB Verified",
      },
    },
    "BATCH-BRAHMI-20250910-002": {
      batch_id: "BATCH-BRAHMI-20250910-002",
      species: "Brahmi (Bacopa monnieri)",
      collector: {
        id: "FARMER456",
        name: "Priya Patel",
        location: "Udaipur, Rajasthan",
        coordinates: { lat: 24.5854, lng: 73.7125 },
      },
      collection_event: {
        date: "2025-09-10",
        condition: "Cloudy, 29°C",
        moisture: "13%",
      },
      processing_step: {
        facility: "Rajasthan Herbal Processing Center",
        date: "2025-09-11",
        method: "Steam distillation & drying",
      },
      lab_test: {
        lab: "Rajasthan State Testing Lab",
        date: "2025-09-12",
        results: {
          moisture: "10.2%",
          pesticide_residue: "Not Detected",
          DNA_barcode: "Verified",
        },
      },
      compliance: {
        geo_fencing: "Valid",
        sustainability_certificate: "Organic India Certified",
      },
    },
  }

  return mockData[batchId as keyof typeof mockData] || null
}

export default function ScanPage() {
  const [scannedData, setScannedData] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState("")

  const handleScan = async (batchId: string) => {
    setLoading(true)
    setError("")
    setScannedData(null)

    try {
      const data = await fetchBatchData(batchId)
      if (data) {
        setScannedData(data)
      } else {
        setError("Batch not found. Please check the batch ID and try again.")
      }
    } catch (err) {
      setError("Failed to fetch batch data. Please try again.")
    } finally {
      setLoading(false)
    }
  }

  const handleClose = () => {
    setScannedData(null)
    setError("")
  }

  const stats = [
    {
      icon: QrCode,
      title: "Batches Tracked",
      value: "12,847",
      description: "Total batches in system",
      color: "emerald",
      gradient: "from-emerald-400 to-teal-600"
    },
    {
      icon: Shield,
      title: "Verified Farmers",
      value: "1,234",
      description: "Registered collectors",
      color: "blue",
      gradient: "from-blue-400 to-indigo-600"
    },
    {
      icon: Leaf,
      title: "Herb Species",
      value: "89",
      description: "Different varieties tracked",
      color: "green",
      gradient: "from-green-400 to-emerald-600"
    },
    {
      icon: TrendingUp,
      title: "Success Rate",
      value: "99.8%",
      description: "Successful verifications",
      color: "purple",
      gradient: "from-purple-400 to-violet-600"
    },
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50 relative overflow-hidden">
      {/* Floating Background Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-40 w-96 h-96 bg-gradient-to-r from-blue-400/10 to-purple-400/10 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute -bottom-40 -left-40 w-96 h-96 bg-gradient-to-r from-emerald-400/10 to-teal-400/10 rounded-full blur-3xl animate-pulse" style={{animationDelay: '2s'}}></div>
        <div className="absolute top-1/2 right-1/4 w-64 h-64 bg-gradient-to-r from-purple-400/10 to-pink-400/10 rounded-full blur-3xl animate-pulse" style={{animationDelay: '4s'}}></div>
        
        {/* Particle effects */}
        {Array.from({ length: 40 }).map((_, i) => (
          <div
            key={i}
            className="absolute w-1 h-1 bg-blue-400/20 rounded-full animate-pulse"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 3}s`,
              animationDuration: `${2 + Math.random() * 2}s`,
            }}
          ></div>
        ))}
      </div>

      <Navigation />

      {/* Enhanced Hero Section */}
      <section className="relative py-32 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-white/40 to-blue-50/40 backdrop-blur-sm"></div>
        
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <div className="inline-flex items-center space-x-2 bg-gradient-to-r from-emerald-500/10 to-blue-500/10 backdrop-blur-sm rounded-full px-6 py-3 mb-8 border border-emerald-200/50 shadow-lg">
              <Scan className="h-4 w-4 text-emerald-600" />
              <span className="text-sm font-medium text-gray-700">Consumer Verification Portal</span>
            </div>
            
            <h1 className="text-5xl md:text-7xl font-bold mb-8 leading-tight">
              <span className="bg-gradient-to-r from-emerald-600 via-blue-600 to-purple-600 bg-clip-text text-transparent">
                Verify Your
              </span>
              <br />
              <span className="text-gray-900">
                Ayurvedic Products
              </span>
            </h1>
            
            <p className="text-xl md:text-2xl text-gray-600 max-w-4xl mx-auto leading-relaxed mb-12 font-light">
              Scan the QR code on your Ayurvedic herb product to access complete traceability information. 
              From <span className="font-semibold text-emerald-600">farm to your hands</span>, every step is 
              <span className="font-semibold text-blue-600"> verified and transparent</span>.
            </p>

            {/* Trust Indicators */}
            <div className="flex flex-wrap justify-center items-center gap-4 mb-12">
              <div className="flex items-center space-x-2 bg-white/60 backdrop-blur-sm rounded-full px-4 py-2 border border-white/20">
                <CheckCircle className="h-4 w-4 text-green-500" />
                <span className="text-sm font-medium text-gray-700">100% Authentic</span>
              </div>
              <div className="flex items-center space-x-2 bg-white/60 backdrop-blur-sm rounded-full px-4 py-2 border border-white/20">
                <Shield className="h-4 w-4 text-blue-500" />
                <span className="text-sm font-medium text-gray-700">Blockchain Secured</span>
              </div>
              <div className="flex items-center space-x-2 bg-white/60 backdrop-blur-sm rounded-full px-4 py-2 border border-white/20">
                <Clock className="h-4 w-4 text-purple-500" />
                <span className="text-sm font-medium text-gray-700">Instant Verification</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content with Enhanced Design */}
      <section className="relative py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {loading && (
            <div className="text-center mb-12">
              <div className="relative">
                <div className="w-20 h-20 border-4 border-blue-200 border-t-blue-600 rounded-full animate-spin mx-auto mb-6"></div>
                <div className="absolute inset-0 w-20 h-20 border-4 border-transparent border-t-purple-600 rounded-full animate-spin mx-auto" style={{animationDirection: 'reverse', animationDuration: '0.8s'}}></div>
              </div>
              <div className="bg-white/60 backdrop-blur-sm rounded-2xl p-6 border border-white/20 max-w-md mx-auto">
                <p className="text-lg font-medium text-gray-900 mb-2">Fetching batch information...</p>
                <p className="text-gray-600">Connecting to blockchain network</p>
              </div>
            </div>
          )}

          {error && (
            <div className="max-w-lg mx-auto mb-12">
              <Card className="border-red-200 bg-gradient-to-r from-red-50 to-pink-50 shadow-xl">
                <CardContent className="p-8 text-center">
                  <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <QrCode className="h-8 w-8 text-red-600" />
                  </div>
                  <p className="text-red-800 font-semibold text-lg mb-2">Verification Failed</p>
                  <p className="text-red-700">{error}</p>
                </CardContent>
              </Card>
            </div>
          )}

          {!scannedData && !loading && (
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-r from-white/40 to-blue-50/40 backdrop-blur-sm rounded-3xl border border-white/20"></div>
              <div className="relative p-8">
                <QRScanner onScan={handleScan} />
              </div>
            </div>
          )}

          {scannedData && <ProvenanceDisplay data={scannedData} onClose={handleClose} />}
        </div>
      </section>

      {/* Enhanced Statistics Section */}
      {!scannedData && (
        <section className="relative py-32 bg-gradient-to-br from-gray-50 to-blue-50">
          <div className="absolute inset-0 overflow-hidden">
            <div className="absolute top-20 left-20 w-64 h-64 bg-gradient-to-r from-emerald-200/20 to-blue-200/20 rounded-full blur-3xl"></div>
            <div className="absolute bottom-20 right-20 w-64 h-64 bg-gradient-to-r from-purple-200/20 to-pink-200/20 rounded-full blur-3xl"></div>
          </div>
          
          <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-20">
              <div className="inline-flex items-center space-x-2 bg-white/60 backdrop-blur-sm rounded-full px-6 py-3 mb-8 border border-white/20">
                <TrendingUp className="h-4 w-4 text-blue-600" />
                <span className="text-sm font-medium text-gray-700">Platform Statistics</span>
              </div>
              
              <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
                Trusted by <span className="bg-gradient-to-r from-emerald-600 to-blue-600 bg-clip-text text-transparent">Thousands</span>
              </h2>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                Real-time insights into our blockchain traceability network and consumer trust
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
              {stats.map((stat, index) => (
                <div key={index} className="group">
                  <Card className="bg-white/60 backdrop-blur-lg border-white/20 shadow-lg hover:shadow-2xl transition-all duration-500 transform hover:scale-105 overflow-hidden">
                    <div className="absolute inset-0 bg-gradient-to-br from-gray-50/50 to-blue-50/50 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                    
                    <CardHeader className="relative text-center p-8">
                      <div className={`w-20 h-20 bg-gradient-to-r ${stat.gradient} rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform duration-300 shadow-lg`}>
                        <stat.icon className="h-10 w-10 text-white" />
                      </div>
                      
                      <CardTitle className="text-4xl font-bold text-gray-900 mb-2">
                        {stat.value}
                      </CardTitle>
                      
                      <CardDescription className="text-lg font-semibold text-gray-700 mb-2">
                        {stat.title}
                      </CardDescription>
                    </CardHeader>
                    
                    <CardContent className="relative px-8 pb-8">
                      <p className="text-gray-600 text-center">{stat.description}</p>
                    </CardContent>
                  </Card>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Enhanced How to Use Section */}
      {!scannedData && (
        <section className="relative py-32">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-20">
              <div className="inline-flex items-center space-x-2 bg-gradient-to-r from-purple-500/10 to-pink-500/10 backdrop-blur-sm rounded-full px-6 py-3 mb-8 border border-purple-200/50">
                <Smartphone className="h-4 w-4 text-purple-600" />
                <span className="text-sm font-medium text-gray-700">Simple Process</span>
              </div>
              
              <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
                How to <span className="bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">Verify</span>
              </h2>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                Three simple steps to verify your Ayurvedic herb products and ensure authenticity
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-12">
              {[
                {
                  step: "1",
                  title: "Find the QR Code",
                  description: "Look for the unique QR code on your Ayurvedic herb product packaging. It's usually located on the label or box.",
                  icon: QrCode,
                  color: "emerald",
                  gradient: "from-emerald-400 to-teal-600"
                },
                {
                  step: "2", 
                  title: "Scan or Enter Code",
                  description: "Use your phone camera to scan the QR code or manually enter the batch ID in the field above.",
                  icon: Scan,
                  color: "blue",
                  gradient: "from-blue-400 to-indigo-600"
                },
                {
                  step: "3",
                  title: "View Traceability",
                  description: "Access complete information about the herb's journey from farm to your hands with full transparency.",
                  icon: Shield,
                  color: "purple",
                  gradient: "from-purple-400 to-violet-600"
                }
              ].map((item, index) => (
                <div key={index} className="group">
                  <Card className="bg-white/60 backdrop-blur-lg border-white/20 shadow-lg hover:shadow-2xl transition-all duration-500 transform hover:scale-105 overflow-hidden">
                    <div className="absolute inset-0 bg-gradient-to-br from-gray-50/50 to-blue-50/50 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                    
                    <CardHeader className="relative text-center p-8">
                      {/* Step Number */}
                      <div className={`w-16 h-16 bg-gradient-to-r ${item.gradient} rounded-full flex items-center justify-center mx-auto mb-6 shadow-lg group-hover:scale-110 transition-transform duration-300`}>
                        <span className="text-2xl font-bold text-white">{item.step}</span>
                      </div>
                      
                      {/* Icon */}
                      <div className="w-12 h-12 bg-gray-100 rounded-xl flex items-center justify-center mx-auto mb-4">
                        <item.icon className={`h-6 w-6 text-${item.color}-600`} />
                      </div>
                      
                      <CardTitle className="text-2xl font-bold text-gray-900 mb-4">
                        {item.title}
                      </CardTitle>
                    </CardHeader>
                    
                    <CardContent className="relative px-8 pb-8">
                      <p className="text-gray-600 leading-relaxed text-center">
                        {item.description}
                      </p>
                    </CardContent>
                  </Card>
                </div>
              ))}
            </div>

            {/* Connection Lines */}
            <div className="hidden md:block absolute inset-0 pointer-events-none">
              <svg className="w-full h-full">
                <defs>
                  <linearGradient id="connectionGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                    <stop offset="0%" stopColor="#10b981" />
                    <stop offset="50%" stopColor="#3b82f6" />
                    <stop offset="100%" stopColor="#8b5cf6" />
                  </linearGradient>
                </defs>
                <path
                  d="M 300 50% L 700 50%"
                  stroke="url(#connectionGradient)"
                  strokeWidth="2"
                  fill="none"
                  strokeDasharray="10,5"
                  className="animate-pulse opacity-30"
                />
              </svg>
            </div>
          </div>
        </section>
      )}

      {/* Trust Section */}
      {!scannedData && (
        <section className="relative py-32 bg-gradient-to-r from-slate-900 to-blue-900 text-white overflow-hidden">
          <div className="absolute inset-0">
            <div className="absolute top-20 left-20 w-96 h-96 bg-gradient-to-r from-blue-400/10 to-purple-400/10 rounded-full blur-3xl"></div>
            <div className="absolute bottom-20 right-20 w-96 h-96 bg-gradient-to-r from-emerald-400/10 to-teal-400/10 rounded-full blur-3xl"></div>
          </div>
          
          <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <div className="inline-flex items-center space-x-2 bg-white/10 backdrop-blur-sm rounded-full px-6 py-3 mb-8 border border-white/20">
              <Shield className="h-4 w-4 text-emerald-400" />
              <span className="text-sm font-medium text-white/90">Blockchain Security</span>
            </div>
            
            <h2 className="text-4xl md:text-5xl font-bold mb-8">
              Every Product <span className="bg-gradient-to-r from-emerald-400 to-blue-400 bg-clip-text text-transparent">Verified</span>
            </h2>
            
            <p className="text-xl text-white/80 max-w-4xl mx-auto mb-12 leading-relaxed">
              Our blockchain technology ensures that every herb, every batch, and every claim is verified and immutable. 
              When you scan, you're accessing cryptographically secured truth.
            </p>
            
            <div className="grid md:grid-cols-3 gap-8 max-w-4xl mx-auto">
              {[
                { icon: Shield, title: 'Immutable Records', desc: 'Cannot be altered or faked' },
                { icon: CheckCircle, title: 'Instant Verification', desc: 'Results in under 2 seconds' },
                { icon: Leaf, title: 'Complete Transparency', desc: 'From seed to shelf tracking' }
              ].map((item, index) => (
                <div key={index} className="text-center">
                  <div className="w-16 h-16 bg-white/10 rounded-2xl flex items-center justify-center mx-auto mb-4 backdrop-blur-sm border border-white/20">
                    <item.icon className="h-8 w-8 text-white" />
                  </div>
                  <h3 className="text-xl font-bold mb-2">{item.title}</h3>
                  <p className="text-white/70">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      <Footer />
    </div>
  )
}