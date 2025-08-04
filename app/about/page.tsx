import { Phone, Mail, CheckCircle, Users, Award, Clock } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import Image from "next/image"
import Link from "next/link"

export default function AboutPage() {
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
                <Link href="/about" className="text-gray-900 hover:text-blue-600 px-3 py-2 text-sm font-medium">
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
          <div className="text-center">
            <h1 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-6">About Sabrtel</h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Your trusted technology partner, delivering innovative telecommunications and smart home solutions across
              Australia with expertise, reliability, and exceptional service.
            </p>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center mb-20">
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-6">Who We Are</h2>
              <p className="text-lg text-gray-600 mb-6">
                Sabrtel is a leading technology solutions provider specializing in telecommunications and smart home
                automation. We bridge the gap between cutting-edge technology and everyday living, making advanced
                systems accessible and reliable for homes and businesses across Australia.
              </p>
              <p className="text-lg text-gray-600 mb-8">
                As a licensed installer and Telstra Wholesale partner, we combine technical expertise with genuine care
                for our customers, ensuring every project is completed to the highest standards with ongoing support.
              </p>
              <div className="flex flex-wrap gap-2">
                <Badge variant="outline" className="px-3 py-1">
                  Licensed Installer
                </Badge>
                <Badge variant="outline" className="px-3 py-1">
                  Telstra Wholesale Partner
                </Badge>
                <Badge variant="outline" className="px-3 py-1">
                  Fully Insured
                </Badge>
              </div>
            </div>
            <div>
              <Image
                src="/images/professional-installation-team.jpg"
                alt="Professional installation service"
                width={500}
                height={400}
                className="rounded-lg shadow-lg"
              />
            </div>
          </div>

          {/* Values */}
          <div className="grid md:grid-cols-3 gap-8 mb-20">
            <Card>
              <CardHeader>
                <div className="bg-blue-100 w-12 h-12 rounded-lg flex items-center justify-center mb-4">
                  <Award className="h-6 w-6 text-blue-600" />
                </div>
                <CardTitle>Quality First</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription>
                  We use only premium equipment and follow industry best practices to ensure every installation meets
                  the highest standards of quality and reliability.
                </CardDescription>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <div className="bg-blue-100 w-12 h-12 rounded-lg flex items-center justify-center mb-4">
                  <Users className="h-6 w-6 text-blue-600" />
                </div>
                <CardTitle>Customer Focused</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription>
                  Your satisfaction is our priority. We listen to your needs, provide honest advice, and deliver
                  solutions that truly enhance your lifestyle or business operations.
                </CardDescription>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <div className="bg-blue-100 w-12 h-12 rounded-lg flex items-center justify-center mb-4">
                  <Clock className="h-6 w-6 text-blue-600" />
                </div>
                <CardTitle>Reliable Support</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription>
                  From initial consultation to ongoing maintenance, we&apos;re here when you need us. Our local team provides
                  prompt, professional support you can count on.
                </CardDescription>
              </CardContent>
            </Card>
          </div>

          {/* What We Do */}
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">What We Do</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto mb-12">
              We specialize in two core areas that are essential for modern living and business success.
            </p>

            <div className="grid lg:grid-cols-2 gap-12">
              <div className="text-left">
                <div className="bg-blue-100 w-16 h-16 rounded-full flex items-center justify-center mb-6">
                  <span className="text-2xl">📞</span>
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-4">Telecommunications</h3>
                <p className="text-gray-600 mb-6">
                  Stay connected with reliable, cost-effective phone and internet services. As a Telstra Wholesale
                  partner, we offer competitive rates with the reliability of Australia&apos;s largest network.
                </p>
                <ul className="space-y-2">
                  <li className="flex items-center space-x-2">
                    <CheckCircle className="h-4 w-4 text-green-500" />
                    <span className="text-gray-600">Residential and business plans</span>
                  </li>
                  <li className="flex items-center space-x-2">
                    <CheckCircle className="h-4 w-4 text-green-500" />
                    <span className="text-gray-600">Competitive pricing</span>
                  </li>
                  <li className="flex items-center space-x-2">
                    <CheckCircle className="h-4 w-4 text-green-500" />
                    <span className="text-gray-600">Local Australian support</span>
                  </li>
                </ul>
              </div>

              <div className="text-left">
                <div className="bg-blue-100 w-16 h-16 rounded-full flex items-center justify-center mb-6">
                  <span className="text-2xl">🏠</span>
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-4">Smart Home &amp; Tech Services</h3>
                <p className="text-gray-600 mb-6">
                  Transform your space with intelligent technology solutions. From entertainment systems to security, we
                  make your property smarter, safer, and more efficient.
                </p>
                <ul className="space-y-2">
                  <li className="flex items-center space-x-2">
                    <CheckCircle className="h-4 w-4 text-green-500" />
                    <span className="text-gray-600">Home theatre and audio-visual</span>
                  </li>
                  <li className="flex items-center space-x-2">
                    <CheckCircle className="h-4 w-4 text-green-500" />
                    <span className="text-gray-600">Security and CCTV systems</span>
                  </li>
                  <li className="flex items-center space-x-2">
                    <CheckCircle className="h-4 w-4 text-green-500" />
                    <span className="text-gray-600">Smart home automation</span>
                  </li>
                  <li className="flex items-center space-x-2">
                    <CheckCircle className="h-4 w-4 text-green-500" />
                    <span className="text-gray-600">Network and data cabling</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-blue-600">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold text-white mb-4">Ready to Work with Us?</h2>
          <p className="text-xl text-blue-100 mb-8 max-w-2xl mx-auto">
            Experience the Sabrtel difference. Contact us today for a free consultation and discover how we can enhance
            your technology experience.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" variant="secondary">
              Get Free Consultation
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
                    Contact Us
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
