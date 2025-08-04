import { Phone, Mail, ArrowRight, ExternalLink } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import Image from "next/image"
import Link from "next/link"

const projects = [
  {
    title: "Luxury Home Theatre Installation",
    category: "Home Theatre",
    location: "Toorak, VIC",
    description: "Complete home cinema setup with 4K projector, 7.2 surround sound, and automated lighting control.",
    image: "/images/project-luxury-cinema.jpg",
    features: ["4K Laser Projector", "Dolby Atmos Sound", "Automated Seating", "Smart Lighting"],
  },
  {
    title: "Restaurant Digital Menu System",
    category: "Digital Signage",
    location: "South Yarra, VIC",
    description: "Dynamic digital menu boards with remote content management for a busy restaurant chain.",
    image: "/images/project-restaurant-signage.jpg",
    features: ['55" 4K Displays', "Cloud Management", "Real-time Updates", "Multi-location Control"],
  },
  {
    title: "Smart Home Automation",
    category: "Smart Home",
    location: "Brighton, VIC",
    description: "Comprehensive smart home system integrating lighting, climate, security, and entertainment.",
    image: "/images/project-smart-home.jpg",
    features: ["Lighting Control", "Climate Automation", "Security Integration", "Voice Control"],
  },
  {
    title: "Office Security System",
    category: "CCTV",
    location: "Melbourne CBD, VIC",
    description: "Multi-camera security system with facial recognition and mobile monitoring for corporate office.",
    image: "/images/project-office-security.jpg",
    features: ["16 Camera System", "Facial Recognition", "Mobile Monitoring", "Cloud Storage"],
  },
  {
    title: "Retail Network Infrastructure",
    category: "Network Cabling",
    location: "Chadstone, VIC",
    description: "Complete network cabling solution for large retail store with POS and inventory systems.",
    image: "/images/project-retail-network.jpg",
    features: ["Cat6A Cabling", "Fiber Backbone", "Wireless Coverage", "POS Integration"],
  },
  {
    title: "Residential Telecommunications",
    category: "Telecommunications",
    location: "Hawthorn, VIC",
    description: "High-speed internet and phone service installation for family home with home office needs.",
    image: "/images/project-residential-telecom.jpg",
    features: ["NBN Connection", "VoIP Phone System", "Wi-Fi Optimization", "Home Office Setup"],
  },
]

export default function ProjectsPage() {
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
                <Link href="/services" className="text-gray-600 hover:text-blue-600 px-3 py-2 text-sm font-medium">
                  Services
                </Link>
                <Link href="/projects" className="text-gray-900 hover:text-blue-600 px-3 py-2 text-sm font-medium">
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
            <h1 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-6">Our Projects</h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Explore our recent installations and see how we&apos;ve helped homes and businesses across Melbourne embrace
              modern technology solutions.
            </p>
          </div>
        </div>
      </section>

      {/* Projects Grid */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {projects.map((project, index) => (
              <Card key={index} className="group hover:shadow-lg transition-shadow duration-300">
                <div className="relative h-48 overflow-hidden rounded-t-lg">
                  <Image
                    src={project.image || "/placeholder.svg"}
                    alt={project.title}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute top-4 left-4">
                    <Badge className="bg-blue-600 text-white">{project.category}</Badge>
                  </div>
                </div>
                <CardHeader>
                  <div className="flex items-start justify-between">
                    <div>
                      <CardTitle className="text-lg mb-1">{project.title}</CardTitle>
                      <p className="text-sm text-gray-500">{project.location}</p>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-gray-600 mb-4">{project.description}</CardDescription>
                  <div className="space-y-2 mb-4">
                    <h4 className="font-semibold text-sm text-gray-900">Key Features:</h4>
                    <div className="flex flex-wrap gap-1">
                      {project.features.map((feature, featureIndex) => (
                        <Badge key={featureIndex} variant="outline" className="text-xs">
                          {feature}
                        </Badge>
                      ))}
                    </div>
                  </div>
                  <Button
                    variant="outline"
                    className="w-full group-hover:bg-blue-600 group-hover:text-white transition-colors bg-transparent"
                  >
                    View Details
                    <ExternalLink className="ml-2 h-4 w-4" />
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Our Track Record</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Numbers that speak to our experience and commitment to excellence.
            </p>
          </div>

          <div className="grid md:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="text-4xl font-bold text-blue-600 mb-2">500+</div>
              <p className="text-gray-600">Projects Completed</p>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-blue-600 mb-2">98%</div>
              <p className="text-gray-600">Customer Satisfaction</p>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-blue-600 mb-2">10+</div>
              <p className="text-gray-600">Years Experience</p>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-blue-600 mb-2">24/7</div>
              <p className="text-gray-600">Support Available</p>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">What Our Clients Say</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Don&apos;t just take our word for it - hear from satisfied customers across Melbourne.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <Card>
              <CardContent className="pt-6">
                <div className="flex items-center mb-4">
                  <div className="flex text-yellow-400">{"★".repeat(5)}</div>
                </div>
                <p className="text-gray-600 mb-4">
                  &quot;Sabrtel transformed our living room into an incredible home theatre. The team was professional,
                  punctual, and the quality of work exceeded our expectations.&quot;
                </p>
                <div>
                  <p className="font-semibold">Sarah Mitchell</p>
                  <p className="text-sm text-gray-500">Toorak Homeowner</p>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="pt-6">
                <div className="flex items-center mb-4">
                  <div className="flex text-yellow-400">{"★".repeat(5)}</div>
                </div>
                <p className="text-gray-600 mb-4">
                  &quot;The digital signage solution has revolutionized how we communicate with customers. Easy to update and
                  looks fantastic. Highly recommended!&quot;
                </p>
                <div>
                  <p className="font-semibold">Mark Thompson</p>
                  <p className="text-sm text-gray-500">Restaurant Owner</p>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="pt-6">
                <div className="flex items-center mb-4">
                  <div className="flex text-yellow-400">{"★".repeat(5)}</div>
                </div>
                <p className="text-gray-600 mb-4">
                  &quot;Our smart home system is amazing! Everything works seamlessly together, and the support from Sabrtel
                  has been outstanding.&quot;
                </p>
                <div>
                  <p className="font-semibold">Jennifer Lee</p>
                  <p className="text-sm text-gray-500">Brighton Resident</p>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-blue-600">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold text-white mb-4">Ready for Your Project?</h2>
          <p className="text-xl text-blue-100 mb-8 max-w-2xl mx-auto">
            Join our satisfied customers and experience the Sabrtel difference. Contact us today to discuss your
            technology needs.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" variant="secondary">
              Start Your Project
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
