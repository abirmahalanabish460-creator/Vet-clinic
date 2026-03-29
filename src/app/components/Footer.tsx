import { Link } from "react-router";
import { Phone, Mail, MapPin, Clock, Facebook, Instagram, Twitter } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* About Section */}
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-green-500 rounded-full flex items-center justify-center">
                <span className="text-xl">🐾</span>
              </div>
              <h3 className="font-bold text-xl text-white">PawCare Clinic</h3>
            </div>
            <p className="text-sm text-gray-400 mb-4">
              Kolkata's most trusted veterinary clinic, providing compassionate care for your beloved pets since 2010.
            </p>
            <div className="flex gap-3">
              <a href="#" className="w-8 h-8 bg-gray-800 rounded-full flex items-center justify-center hover:bg-blue-600 transition-colors">
                <Facebook className="w-4 h-4" />
              </a>
              <a href="#" className="w-8 h-8 bg-gray-800 rounded-full flex items-center justify-center hover:bg-pink-600 transition-colors">
                <Instagram className="w-4 h-4" />
              </a>
              <a href="#" className="w-8 h-8 bg-gray-800 rounded-full flex items-center justify-center hover:bg-blue-400 transition-colors">
                <Twitter className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-bold text-white mb-4">Quick Links</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link to="/" className="hover:text-blue-400 transition-colors">Home</Link>
              </li>
              <li>
                <Link to="/services" className="hover:text-blue-400 transition-colors">Services</Link>
              </li>
              <li>
                <Link to="/about" className="hover:text-blue-400 transition-colors">About Us</Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-blue-400 transition-colors">Contact</Link>
              </li>
              <li>
                <Link to="/appointment" className="hover:text-blue-400 transition-colors">Book Appointment</Link>
              </li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-bold text-white mb-4">Our Services</h4>
            <ul className="space-y-2 text-sm">
              <li className="hover:text-blue-400 transition-colors cursor-pointer">General Checkup</li>
              <li className="hover:text-blue-400 transition-colors cursor-pointer">Vaccinations</li>
              <li className="hover:text-blue-400 transition-colors cursor-pointer">Surgery</li>
              <li className="hover:text-blue-400 transition-colors cursor-pointer">Dental Care</li>
              <li className="hover:text-blue-400 transition-colors cursor-pointer">Grooming</li>
              <li className="hover:text-blue-400 transition-colors cursor-pointer">Emergency Care</li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="font-bold text-white mb-4">Contact Us</h4>
            <ul className="space-y-3 text-sm">
              <li className="flex items-start gap-2">
                <MapPin className="w-4 h-4 mt-1 flex-shrink-0 text-blue-400" />
                <span>123 Park Street, Kolkata, West Bengal 700016</span>
              </li>
              <li className="flex items-center gap-2">
                <Phone className="w-4 h-4 flex-shrink-0 text-blue-400" />
                <a href="tel:+913312345678" className="hover:text-blue-400 transition-colors">
                  +91 33 1234 5678
                </a>
              </li>
              <li className="flex items-center gap-2">
                <Mail className="w-4 h-4 flex-shrink-0 text-blue-400" />
                <a href="mailto:info@pawcareclinic.com" className="hover:text-blue-400 transition-colors">
                  info@pawcareclinic.com
                </a>
              </li>
              <li className="flex items-start gap-2">
                <Clock className="w-4 h-4 mt-1 flex-shrink-0 text-blue-400" />
                <div>
                  <div>Mon-Sat: 9:00 AM - 8:00 PM</div>
                  <div>Sun: 10:00 AM - 6:00 PM</div>
                </div>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-8 pt-8 text-center text-sm text-gray-500">
          <p>&copy; 2026 PawCare Clinic. All rights reserved. | Caring for Kolkata's pets with love.</p>
        </div>
      </div>
    </footer>
  );
}
