import { Navigation } from "@/components/navigation"
import { DashboardStats } from "@/components/dashboard-stats"
import { HarvestChart } from "@/components/harvest-chart"
import { QualityMetricsChart } from "@/components/quality-metrics-chart"
import { SustainabilityChart } from "@/components/sustainability-chart"
import { RecentBatches } from "@/components/recent-batches"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Download, RefreshCw, Filter, TrendingUp, Activity, Shield, Zap, Globe, Database, Users, Clock } from "lucide-react"
import { Footer } from "@/components/footer"

export default function DashboardPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50 relative overflow-hidden">
      {/* Floating Background Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-40 w-96 h-96 bg-gradient-to-r from-blue-400/10 to-purple-400/10 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute -bottom-40 -left-40 w-96 h-96 bg-gradient-to-r from-emerald-400/10 to-teal-400/10 rounded-full blur-3xl animate-pulse" style={{animationDelay: '2s'}}></div>
        <div className="absolute top-1/2 right-1/4 w-64 h-64 bg-gradient-to-r from-purple-400/10 to-pink-400/10 rounded-full blur-3xl animate-pulse" style={{animationDelay: '4s'}}></div>
        
        {/* Particle effects */}
        {Array.from({ length: 30 }).map((_, i) => (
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

      {/* Enhanced Header */}
      <section className="relative py-16 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-white/60 to-blue-50/60 backdrop-blur-sm border-b border-white/20"></div>
        
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between space-y-6 lg:space-y-0">
            <div className="space-y-4">
              <div className="inline-flex items-center space-x-2 bg-gradient-to-r from-emerald-500/10 to-blue-500/10 backdrop-blur-sm rounded-full px-4 py-2 border border-emerald-200/50">
                <Activity className="h-4 w-4 text-emerald-600" />
                <span className="text-sm font-medium text-gray-700">Live Analytics</span>
              </div>
              
              <h1 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-gray-900 via-blue-800 to-purple-800 bg-clip-text text-transparent">
                Analytics Dashboard
              </h1>
              
              <p className="text-xl text-gray-600 max-w-3xl leading-relaxed">
                Real-time insights into harvest volumes, quality metrics, and compliance reporting. 
                <span className="font-semibold text-blue-600"> Monitor your entire supply chain</span> with 
                precision and transparency.
              </p>
              
              {/* Quick Stats Bar */}
              <div className="flex items-center space-x-6 pt-4">
                <div className="flex items-center space-x-2 bg-white/50 rounded-full px-4 py-2">
                  <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                  <span className="text-sm font-medium text-gray-700">Live Data</span>
                </div>
                <div className="flex items-center space-x-2 bg-white/50 rounded-full px-4 py-2">
                  <TrendingUp className="h-4 w-4 text-blue-500" />
                  <span className="text-sm font-medium text-gray-700">Real-time Analytics</span>
                </div>
                <div className="flex items-center space-x-2 bg-white/50 rounded-full px-4 py-2">
                  <Shield className="h-4 w-4 text-purple-500" />
                  <span className="text-sm font-medium text-gray-700">Secure</span>
                </div>
              </div>
            </div>
            
            <div className="flex flex-col sm:flex-row space-y-3 sm:space-y-0 sm:space-x-3">
              <Button variant="outline" className="bg-white/60 backdrop-blur-sm border-white/20 hover:bg-white/80 transition-all duration-300">
                <Filter className="h-4 w-4 mr-2" />
                Advanced Filter
              </Button>
              <Button variant="outline" className="bg-white/60 backdrop-blur-sm border-white/20 hover:bg-white/80 transition-all duration-300">
                <RefreshCw className="h-4 w-4 mr-2" />
                Refresh Data
              </Button>
              <Button className="bg-gradient-to-r from-emerald-500 to-blue-600 hover:from-emerald-600 hover:to-blue-700 text-white shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105">
                <Download className="h-4 w-4 mr-2" />
                Export Report
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Dashboard Content */}
      <section className="relative py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          {/* Enhanced Stats Overview */}
          <div className="relative">
            <div className="absolute inset-0 bg-gradient-to-r from-white/40 to-blue-50/40 backdrop-blur-sm rounded-3xl border border-white/20"></div>
            <div className="relative p-8">
              <DashboardStats />
            </div>
          </div>

          {/* Charts Grid with Enhanced Cards */}
          <div className="grid lg:grid-cols-2 gap-8">
            <div className="group">
              <div className="bg-white/60 backdrop-blur-lg rounded-3xl border border-white/20 shadow-lg hover:shadow-2xl transition-all duration-500 transform hover:scale-[1.02] overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-br from-emerald-500/5 to-blue-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                <div className="relative p-6">
                  <HarvestChart />
                </div>
              </div>
            </div>
            
            <div className="group">
              <div className="bg-white/60 backdrop-blur-lg rounded-3xl border border-white/20 shadow-lg hover:shadow-2xl transition-all duration-500 transform hover:scale-[1.02] overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-br from-purple-500/5 to-pink-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                <div className="relative p-6">
                  <QualityMetricsChart />
                </div>
              </div>
            </div>
          </div>

          <div className="grid lg:grid-cols-3 gap-8">
            <div className="lg:col-span-1 group">
              <div className="bg-white/60 backdrop-blur-lg rounded-3xl border border-white/20 shadow-lg hover:shadow-2xl transition-all duration-500 transform hover:scale-[1.02] overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-br from-teal-500/5 to-cyan-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                <div className="relative p-6">
                  <SustainabilityChart />
                </div>
              </div>
            </div>
            
            <div className="lg:col-span-2 group">
              <div className="bg-white/60 backdrop-blur-lg rounded-3xl border border-white/20 shadow-lg hover:shadow-2xl transition-all duration-500 transform hover:scale-[1.02] overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-br from-orange-500/5 to-red-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                <div className="relative p-6">
                  <RecentBatches />
                </div>
              </div>
            </div>
          </div>

          {/* Enhanced Compliance Reports */}
          <Card className="bg-white/60 backdrop-blur-lg border-white/20 shadow-xl rounded-3xl overflow-hidden">
            <div className="bg-gradient-to-r from-emerald-500 to-blue-600 p-6">
              <CardHeader className="p-0">
                <CardTitle className="text-2xl font-bold text-white flex items-center">
                  <Shield className="h-6 w-6 mr-3" />
                  Compliance Reports
                </CardTitle>
                <CardDescription className="text-white/90 text-lg">
                  AYUSH and regulatory compliance status with real-time monitoring
                </CardDescription>
              </CardHeader>
            </div>
            
            <CardContent className="p-8">
              <div className="grid md:grid-cols-3 gap-8 mb-8">
                <div className="group">
                  <div className="text-center p-8 bg-gradient-to-br from-green-50 to-emerald-50 rounded-2xl border border-green-200/50 hover:shadow-lg transition-all duration-300 transform hover:scale-105">
                    <div className="w-16 h-16 bg-gradient-to-r from-green-400 to-emerald-600 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-300">
                      <Shield className="h-8 w-8 text-white" />
                    </div>
                    <div className="text-3xl font-bold text-green-600 mb-2">99.8%</div>
                    <p className="text-lg font-semibold text-green-700 mb-1">AYUSH Compliance</p>
                    <p className="text-sm text-green-600">All requirements met</p>
                    <div className="mt-3">
                      <div className="h-2 bg-green-200 rounded-full overflow-hidden">
                        <div className="h-full bg-gradient-to-r from-green-400 to-emerald-500 rounded-full" style={{width: '99.8%'}}></div>
                      </div>
                    </div>
                  </div>
                </div>
                
                <div className="group">
                  <div className="text-center p-8 bg-gradient-to-br from-blue-50 to-indigo-50 rounded-2xl border border-blue-200/50 hover:shadow-lg transition-all duration-300 transform hover:scale-105">
                    <div className="w-16 h-16 bg-gradient-to-r from-blue-400 to-indigo-600 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-300">
                      <Globe className="h-8 w-8 text-white" />
                    </div>
                    <div className="text-3xl font-bold text-blue-600 mb-2">100%</div>
                    <p className="text-lg font-semibold text-blue-700 mb-1">Geo-fencing Valid</p>
                    <p className="text-sm text-blue-600">All collections verified</p>
                    <div className="mt-3">
                      <div className="h-2 bg-blue-200 rounded-full overflow-hidden">
                        <div className="h-full bg-gradient-to-r from-blue-400 to-indigo-500 rounded-full" style={{width: '100%'}}></div>
                      </div>
                    </div>
                  </div>
                </div>
                
                <div className="group">
                  <div className="text-center p-8 bg-gradient-to-br from-purple-50 to-violet-50 rounded-2xl border border-purple-200/50 hover:shadow-lg transition-all duration-300 transform hover:scale-105">
                    <div className="w-16 h-16 bg-gradient-to-r from-purple-400 to-violet-600 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-300">
                      <TrendingUp className="h-8 w-8 text-white" />
                    </div>
                    <div className="text-3xl font-bold text-purple-600 mb-2">98.5%</div>
                    <p className="text-lg font-semibold text-purple-700 mb-1">Quality Standards</p>
                    <p className="text-sm text-purple-600">Above industry average</p>
                    <div className="mt-3">
                      <div className="h-2 bg-purple-200 rounded-full overflow-hidden">
                        <div className="h-full bg-gradient-to-r from-purple-400 to-violet-500 rounded-full" style={{width: '98.5%'}}></div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              
              <div className="text-center bg-gradient-to-r from-gray-50 to-blue-50 p-6 rounded-2xl border border-gray-200/50">
                <Button size="lg" className="bg-gradient-to-r from-emerald-500 to-blue-600 hover:from-emerald-600 hover:to-blue-700 text-white px-8 py-3 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105">
                  <Download className="h-5 w-5 mr-2" />
                  Download Compliance Report (PDF)
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* Enhanced System Health & Performance */}
          <div className="grid md:grid-cols-2 gap-8">
            <Card className="bg-white/60 backdrop-blur-lg border-white/20 shadow-xl rounded-3xl overflow-hidden group hover:shadow-2xl transition-all duration-500">
              <div className="bg-gradient-to-r from-cyan-500 to-blue-600 p-6">
                <CardHeader className="p-0">
                  <CardTitle className="text-2xl font-bold text-white flex items-center">
                    <Activity className="h-6 w-6 mr-3" />
                    System Health
                  </CardTitle>
                  <CardDescription className="text-white/90">
                    Blockchain network and system status monitoring
                  </CardDescription>
                </CardHeader>
              </div>
              
              <CardContent className="p-6 space-y-6">
                {[
                  { label: 'Blockchain Network', status: 'Online', color: 'green', icon: Globe },
                  { label: 'IoT Sensors', status: '1,234 Active', color: 'green', icon: Zap },
                  { label: 'API Endpoints', status: 'All Operational', color: 'green', icon: Database },
                  { label: 'Data Sync', status: '2 min delay', color: 'yellow', icon: Clock }
                ].map((item, index) => (
                  <div key={index} className="flex items-center justify-between p-4 bg-gray-50/50 rounded-xl hover:bg-white/60 transition-all duration-300">
                    <div className="flex items-center space-x-3">
                      <div className={`w-10 h-10 bg-gradient-to-r from-${item.color === 'green' ? 'green' : 'yellow'}-400 to-${item.color === 'green' ? 'emerald' : 'orange'}-600 rounded-lg flex items-center justify-center`}>
                        <item.icon className="h-5 w-5 text-white" />
                      </div>
                      <span className="font-medium text-gray-900">{item.label}</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <div className={`w-3 h-3 bg-${item.color}-500 rounded-full animate-pulse`}></div>
                      <span className={`font-semibold text-${item.color}-600`}>{item.status}</span>
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>

            <Card className="bg-white/60 backdrop-blur-lg border-white/20 shadow-xl rounded-3xl overflow-hidden group hover:shadow-2xl transition-all duration-500">
              <div className="bg-gradient-to-r from-purple-500 to-pink-600 p-6">
                <CardHeader className="p-0">
                  <CardTitle className="text-2xl font-bold text-white flex items-center">
                    <TrendingUp className="h-6 w-6 mr-3" />
                    Performance Metrics
                  </CardTitle>
                  <CardDescription className="text-white/90">
                    System performance and usage statistics
                  </CardDescription>
                </CardHeader>
              </div>
              
              <CardContent className="p-6 space-y-6">
                {[
                  { label: 'Transaction Throughput', value: '1,247 TPS', icon: Zap, color: 'blue' },
                  { label: 'Average Response Time', value: '0.8s', icon: Clock, color: 'emerald' },
                  { label: 'Data Storage Used', value: '2.4 TB / 10 TB', icon: Database, color: 'purple' },
                  { label: 'Active Users (24h)', value: '3,456', icon: Users, color: 'orange' }
                ].map((item, index) => (
                  <div key={index} className="flex items-center justify-between p-4 bg-gray-50/50 rounded-xl hover:bg-white/60 transition-all duration-300">
                    <div className="flex items-center space-x-3">
                      <div className={`w-10 h-10 bg-gradient-to-r from-${item.color}-400 to-${item.color}-600 rounded-lg flex items-center justify-center`}>
                        <item.icon className="h-5 w-5 text-white" />
                      </div>
                      <span className="font-medium text-gray-900">{item.label}</span>
                    </div>
                    <span className="font-bold text-gray-800 bg-white/60 px-3 py-1 rounded-lg">
                      {item.value}
                    </span>
                  </div>
                ))}
              </CardContent>
            </Card>
          </div>

          {/* Additional Insights Section */}
          <div className="bg-gradient-to-r from-slate-900 to-blue-900 rounded-3xl overflow-hidden shadow-2xl">
            <div className="relative p-12 text-white">
              <div className="absolute inset-0 overflow-hidden">
                <div className="absolute top-20 left-20 w-32 h-32 bg-gradient-to-r from-blue-400/20 to-purple-400/20 rounded-full blur-2xl"></div>
                <div className="absolute bottom-20 right-20 w-32 h-32 bg-gradient-to-r from-emerald-400/20 to-teal-400/20 rounded-full blur-2xl"></div>
              </div>
              
              <div className="relative text-center">
                <h3 className="text-3xl font-bold mb-4">
                  Powered by <span className="bg-gradient-to-r from-emerald-400 to-blue-400 bg-clip-text text-transparent">Blockchain Technology</span>
                </h3>
                <p className="text-xl text-white/80 max-w-4xl mx-auto mb-8">
                  Every metric, every data point, every compliance record is secured by our immutable blockchain infrastructure. 
                  Trust through transparency, verified through cryptography.
                </p>
                
                <div className="grid md:grid-cols-4 gap-6 max-w-4xl mx-auto">
                  {[
                    { icon: Shield, label: 'Immutable Records', value: '100%' },
                    { icon: Globe, label: 'Global Network', value: '24/7' },
                    { icon: Zap, label: 'Real-time Updates', value: '<1s' },
                    { icon: Users, label: 'Trusted Partners', value: '500+' }
                  ].map((item, index) => (
                    <div key={index} className="text-center">
                      <div className="w-16 h-16 bg-white/10 rounded-2xl flex items-center justify-center mx-auto mb-4 backdrop-blur-sm border border-white/20">
                        <item.icon className="h-8 w-8 text-white" />
                      </div>
                      <div className="text-2xl font-bold text-emerald-400 mb-1">{item.value}</div>
                      <div className="text-white/80 text-sm">{item.label}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}