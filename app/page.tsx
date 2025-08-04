import { Phone, Mail, ArrowRight, CheckCircle, Shield, Award } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import Image from "next/image"
import Link from "next/link"

const services = [
  {
    title: "Home Theatre Supply & Install",
    description:
      "Complete home entertainment solutions with premium audio-visual equipment and professional installation.",
    icon: "🎬",
    image: "/images/home-theatre-installation.jpg",
  },
  {
    title: "Digital Signage",
    description: "Dynamic digital displays, menu boards, and content creation for businesses and hospitality venues.",
    icon: "📺",
    image: "/images/digital-signage-restaurant.jpg",
  },
  {
    title: "CCTV Installation",
    description: "Professional security camera systems for homes and businesses with remote monitoring capabilities.",
    icon: "📹",
    image: "/images/cctv-security-system.jpg",
  },
  {
    title: "Smart Home Automation",
    description: "Intelligent lighting, climate control, intercom systems, and sensor alarms for modern living.",
    icon: "🏠",
    image: "/images/smart-home-automation.jpg",
  },
  {
    title: "Data/Network Cabling",
    description:
      "Structured cabling solutions for reliable internet, phone, and data connectivity throughout your property.",
    icon: "🔌",
    image: "/images/network-cabling-installation.jpg",
  },
]

export default function HomePage() {
  return (
    <div className="min-h-screen bg-white">
      {/* Navigation */}
      <nav className="bg-white border-b border-gray-200 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center">
              <Link href="/" className="text-2xl font-bold text-gray-900">
                Sabrtel
              </Link>
            </div>
            <div className="hidden md:block">
              <div className="ml-10 flex items-baseline space-x-8">
                <Link href="/" className="text-gray-900 hover:text-blue-600 px-3 py-2 text-sm font-medium">
                  Home
                </Link>
                <Link href="/about" className="text-gray-600 hover:text-blue-600 px-3 py-2 text-sm font-medium">
                  About
                </Link>
                <Link href="/services" className="text-gray-600 hover:text-blue-600 px-3 py-2 text-sm font-medium">
                  Services
                </Link>
                <Link href="/projects" className="text-gray-600 hover:text-blue-600 px-3 py-2 text-sm font-medium">
                  Projects
                </Link>
                <Link href="/contact" className="text-gray-600 hover:text-blue-600 px-3 py-2 text-sm font-medium">
                  Contact
                </Link>
              </div>
            </div>
            <div className="flex items-center space-x-4">
              <div className="hidden lg:flex items-center space-x-4 text-sm">
                <div className="flex items-center space-x-1">
                  <Phone className="h-4 w-4 text-blue-600" />
                  <span className="text-gray-600">1300 SABRTEL</span>
                </div>
                <div className="flex items-center space-x-1">
                  <Mail className="h-4 w-4 text-blue-600" />
                  <span className="text-gray-600">info@sabrtel.com.au</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="bg-gradient-to-br from-blue-50 to-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h1 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
                Your Technology Partner for Modern Living &amp; Business
              </h1>
              <p className="text-xl text-gray-600 mb-8">
                From telecommunications to smart home automation, we deliver cutting-edge technology solutions that
                enhance your lifestyle and business operations.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Button size="lg" className="bg-blue-600 hover:bg-blue-700">
                  Get Free Quote
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
                <Button size="lg" variant="outline">
                  View Our Work
                </Button>
              </div>
            </div>
            <div className="relative">
              <Image
                src="/images/hero-smart-home.jpg"
                alt="Modern smart home technology"
                width={600}
                height={500}
                className="rounded-lg shadow-xl"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Trust Badges */}
      <section className="py-12 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap justify-center items-center gap-8">
            <Badge variant="outline" className="px-4 py-2 text-sm font-medium">
              <Shield className="h-4 w-4 mr-2" />
              Licensed Installer
            </Badge>
            <Badge variant="outline" className="px-4 py-2 text-sm font-medium">
              <Award className="h-4 w-4 mr-2" />
              Telstra Wholesale Partner
            </Badge>
            <Badge variant="outline" className="px-4 py-2 text-sm font-medium">
              <CheckCircle className="h-4 w-4 mr-2" />
              Fully Insured
            </Badge>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">About Sabrtel</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              We&apos;re your trusted technology partner, specializing in telecommunications and smart home solutions. From
              residential installations to commercial projects, we help families and businesses embrace modern
              technology with confidence and ease.
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="bg-blue-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl">🏠</span>
              </div>
              <h3 className="text-lg font-semibold mb-2">Residential Solutions</h3>
              <p className="text-gray-600">
                Smart homes, entertainment systems, and reliable connectivity for modern families.
              </p>
            </div>
            <div className="text-center">
              <div className="bg-blue-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl">🏢</span>
              </div>
              <h3 className="text-lg font-semibold mb-2">Business Services</h3>
              <p className="text-gray-600">
                Professional installations, digital signage, and network infrastructure for businesses.
              </p>
            </div>
            <div className="text-center">
              <div className="bg-blue-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl">🔧</span>
              </div>
              <h3 className="text-lg font-semibold mb-2">Expert Installation</h3>
              <p className="text-gray-600">
                Licensed professionals with years of experience in telecommunications and automation.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Telecom Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-6">Telecommunications Solutions</h2>
              <p className="text-lg text-gray-600 mb-6">
                Stay connected with reliable phone and internet services. As a Telstra Wholesale partner, we provide
                competitive rates and exceptional service for both residential and business customers.
              </p>
              <div className="space-y-4 mb-8">
                <div className="flex items-center space-x-3">
                  <CheckCircle className="h-5 w-5 text-green-500" />
                  <span>Competitive rates on phone and internet plans</span>
                </div>
                <div className="flex items-center space-x-3">
                  <CheckCircle className="h-5 w-5 text-green-500" />
                  <span>Telstra Wholesale network reliability</span>
                </div>
                <div className="flex items-center space-x-3">
                  <CheckCircle className="h-5 w-5 text-green-500" />
                  <span>Local Australian support</span>
                </div>
                <div className="flex items-center space-x-3">
                  <CheckCircle className="h-5 w-5 text-green-500" />
                  <span>Business and residential plans available</span>
                </div>
              </div>
              <Button size="lg" className="bg-blue-600 hover:bg-blue-700">
                Request Telecom Info
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </div>
            <div>
              <Image
                src="/images/telecommunications-service.jpg"
                alt="Telecommunications services"
                width={500}
                height={400}
                className="rounded-lg shadow-lg"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Smart Home Services */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Smart Home &amp; Tech Services</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Transform your space with cutting-edge technology solutions designed for modern living and business
              efficiency.
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <Card key={index} className="group hover:shadow-lg transition-shadow duration-300">
                <CardHeader className="pb-4">
                  <div className="relative h-48 mb-4 rounded-lg overflow-hidden">
                    <Image
                      src={service.image || "/placeholder.svg"}
                      alt={service.title}
                      fill
                      className="object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                  </div>
                  <div className="flex items-center space-x-3">
                    <div className="text-2xl">{service.icon}</div>
                    <CardTitle className="text-lg">{service.title}</CardTitle>
                  </div>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-gray-600 mb-4">{service.description}</CardDescription>
                  <Button
                    variant="outline"
                    className="w-full group-hover:bg-blue-600 group-hover:text-white transition-colors bg-transparent"
                  >
                    Learn More
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-blue-600">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold text-white mb-4">Ready to Upgrade Your Technology?</h2>
          <p className="text-xl text-blue-100 mb-8 max-w-2xl mx-auto">
            Get in touch with our team for a free consultation and quote on your next technology project.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" variant="secondary">
              Get Free Quote
              <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="border-white text-white hover:bg-white hover:text-blue-600 bg-transparent"
            >
              Call 1300 SABRTEL
            </Button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-4 gap-8">
            <div>
              <h3 className="text-xl font-bold mb-4">Sabrtel</h3>
              <p className="text-gray-400 mb-4">
                Your trusted technology partner for telecommunications and smart home solutions.
              </p>
              <div className="flex space-x-2">
                <Badge variant="outline" className="text-xs text-white">
                  Licensed
                </Badge>
                <Badge variant="outline" className="text-xs text-white">
                  Insured
                </Badge>
              </div>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Services</h4>
              <ul className="space-y-2 text-gray-400">
                <li>
                  <Link href="/services" className="hover:text-white">
                    Telecommunications
                  </Link>
                </li>
                <li>
                  <Link href="/services" className="hover:text-white">
                    Home Theatre
                  </Link>
                </li>
                <li>
                  <Link href="/services" className="hover:text-white">
                    Smart Home
                  </Link>
                </li>
                <li>
                  <Link href="/services" className="hover:text-white">
                    CCTV Security
                  </Link>
                </li>
                <li>
                  <Link href="/services" className="hover:text-white">
                    Network Cabling
                  </Link>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Company</h4>
              <ul className="space-y-2 text-gray-400">
                <li>
                  <Link href="/about" className="hover:text-white">
                    About Us
                  </Link>
                </li>
                <li>
                  <Link href="/projects" className="hover:text-white">
                    Projects
                  </Link>
                </li>
                <li>
                  <Link href="/contact" className="hover:text-white">
                    Contact
                  </Link>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Contact</h4>
              <div className="space-y-2 text-gray-400">
                <div className="flex items-center space-x-2">
                  <Phone className="h-4 w-4" />
                  <span>1300 SABRTEL</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Mail className="h-4 w-4" />
                  <span>info@sabrtel.com.au</span>
                </div>
              </div>
            </div>
          </div>
          <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-400">
            <p>&copy; 2024 Sabrtel. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}
