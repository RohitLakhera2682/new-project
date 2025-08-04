import { Phone, Mail, ArrowRight, CheckCircle, Shield, Award } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import Image from "next/image"
import Link from "next/link"

const services = [
  {
    title: "Home Theatre Supply & Install",
    description:
      "Transform your living space into a premium entertainment experience with our complete home theatre solutions.",
    icon: "🎬",
    image: "/images/home-theatre-service.jpg",
    features: [
      "Premium audio-visual equipment",
      "Professional installation and calibration",
      "Custom seating and lighting design",
      "Universal remote programming",
      "Ongoing support and maintenance",
    ],
  },
  {
    title: "Digital Signage",
    description: "Engage your customers with dynamic digital displays, menu boards, and interactive content solutions.",
    icon: "📺",
    image: "/images/digital-signage-service.jpg",
    features: [
      "Custom content creation and design",
      "Remote content management",
      "High-resolution display installation",
      "Scheduling and automation",
      "Multi-location management",
    ],
  },
  {
    title: "CCTV Installation",
    description:
      "Protect your property with professional security camera systems featuring remote monitoring and smart alerts.",
    icon: "📹",
    image: "/images/cctv-service.jpg",
    features: [
      "High-definition camera systems",
      "Night vision capabilities",
      "Mobile app remote viewing",
      "Motion detection alerts",
      "Cloud and local storage options",
    ],
  },
  {
    title: "Smart Home Automation",
    description:
      "Control your entire home with intelligent systems for lighting, climate, security, and entertainment.",
    icon: "🏠",
    image: "/images/smart-home-service.jpg",
    features: [
      "Intelligent lighting control",
      "Climate and HVAC automation",
      "Smart intercom systems",
      "Sensor-based security alarms",
      "Voice control integration",
    ],
  },
  {
    title: "Data/Network Cabling",
    description:
      "Ensure reliable connectivity throughout your property with professional structured cabling solutions.",
    icon: "🔌",
    image: "/images/network-cabling-service.jpg",
    features: [
      "Cat6 and fiber optic cabling",
      "Wireless network optimization",
      "Business-grade infrastructure",
      "Future-proof installations",
      "Testing and certification",
    ],
  },
]

export default function ServicesPage() {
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
                <Link href="/" className="text-gray-600 hover:text-blue-600 px-3 py-2 text-sm font-medium">
                  Home
                </Link>
                <Link href="/about" className="text-gray-600 hover:text-blue-600 px-3 py-2 text-sm font-medium">
                  About
                </Link>
                <Link href="/services" className="text-gray-900 hover:text-blue-600 px-3 py-2 text-sm font-medium">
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
          <div className="text-center">
            <h1 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-6">Our Services</h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Comprehensive technology solutions for modern homes and businesses. From telecommunications to smart
              automation, we deliver expertise you can trust.
            </p>
          </div>
        </div>
      </section>

      {/* Telecom Section */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center mb-20">
            <div>
              <div className="flex items-center space-x-3 mb-4">
                <div className="bg-blue-100 w-12 h-12 rounded-lg flex items-center justify-center">
                  <span className="text-2xl">📞</span>
                </div>
                <h2 className="text-3xl font-bold text-gray-900">Telecommunications</h2>
              </div>
              <p className="text-lg text-gray-600 mb-6">
                Stay connected with reliable, cost-effective phone and internet services. As a Telstra Wholesale
                partner, we provide competitive rates with the reliability of Australia&apos;s largest telecommunications
                network.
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
                  <span>Local Australian customer support</span>
                </div>
                <div className="flex items-center space-x-3">
                  <CheckCircle className="h-5 w-5 text-green-500" />
                  <span>Business and residential plans available</span>
                </div>
                <div className="flex items-center space-x-3">
                  <CheckCircle className="h-5 w-5 text-green-500" />
                  <span>No lock-in contracts</span>
                </div>
              </div>
              <div className="flex space-x-2 mb-6">
                <Badge variant="outline" className="px-3 py-1">
                  <Shield className="h-3 w-3 mr-1" />
                  Telstra Wholesale Partner
                </Badge>
                <Badge variant="outline" className="px-3 py-1">
                  <Award className="h-3 w-3 mr-1" />
                  Licensed Provider
                </Badge>
              </div>
              <Button size="lg" className="bg-blue-600 hover:bg-blue-700">
                Request Telecom Information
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
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Smart Home &amp; Tech Services</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Transform your space with cutting-edge technology solutions designed for modern living and business
              efficiency.
            </p>
          </div>

          <div className="space-y-20">
            {services.map((service, index) => (
              <div
                key={index}
                className={`grid lg:grid-cols-2 gap-12 items-center ${index % 2 === 1 ? "lg:grid-flow-col-dense" : ""}`}
              >
                <div className={index % 2 === 1 ? "lg:col-start-2" : ""}>
                  <div className="flex items-center space-x-3 mb-4">
                    <div className="bg-blue-100 w-12 h-12 rounded-lg flex items-center justify-center">
                      <span className="text-2xl">{service.icon}</span>
                    </div>
                    <h3 className="text-2xl font-bold text-gray-900">{service.title}</h3>
                  </div>
                  <p className="text-lg text-gray-600 mb-6">{service.description}</p>
                  <ul className="space-y-3 mb-8">
                    {service.features.map((feature, featureIndex) => (
                      <li key={featureIndex} className="flex items-center space-x-3">
                        <CheckCircle className="h-5 w-5 text-green-500 flex-shrink-0" />
                        <span className="text-gray-700">{feature}</span>
                      </li>
                    ))}
                  </ul>
                  <Button variant="outline" size="lg">
                    Learn More About {service.title}
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Button>
                </div>
                <div className={index % 2 === 1 ? "lg:col-start-1" : ""}>
                  <Image
                    src={service.image || "/placeholder.svg"}
                    alt={service.title}
                    width={500}
                    height={400}
                    className="rounded-lg shadow-lg"
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Our Process</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              From initial consultation to ongoing support, we ensure a smooth experience every step of the way.
            </p>
          </div>

          <div className="grid md:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="bg-blue-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl font-bold text-blue-600">1</span>
              </div>
              <h3 className="text-lg font-semibold mb-2">Consultation</h3>
              <p className="text-gray-600">
                We discuss your needs and provide expert recommendations tailored to your requirements.
              </p>
            </div>
            <div className="text-center">
              <div className="bg-blue-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl font-bold text-blue-600">2</span>
              </div>
              <h3 className="text-lg font-semibold mb-2">Design & Quote</h3>
              <p className="text-gray-600">
                We create a detailed plan and provide transparent pricing with no hidden costs.
              </p>
            </div>
            <div className="text-center">
              <div className="bg-blue-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl font-bold text-blue-600">3</span>
              </div>
              <h3 className="text-lg font-semibold mb-2">Installation</h3>
              <p className="text-gray-600">
                Our licensed technicians complete the installation with minimal disruption to your routine.
              </p>
            </div>
            <div className="text-center">
              <div className="bg-blue-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl font-bold text-blue-600">4</span>
              </div>
              <h3 className="text-lg font-semibold mb-2">Support</h3>
              <p className="text-gray-600">
                We provide training, documentation, and ongoing support to ensure your satisfaction.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-blue-600">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold text-white mb-4">Ready to Get Started?</h2>
          <p className="text-xl text-blue-100 mb-8 max-w-2xl mx-auto">
            Contact us today for a free consultation and quote. Let&apos;s discuss how we can enhance your technology
            experience.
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
