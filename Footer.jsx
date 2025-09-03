import React from 'react'
import { Heart, Mail, Phone, MapPin, Facebook, Twitter, Instagram, Linkedin, ArrowUp } from 'lucide-react'
import { Button } from './ui/button'

const Footer = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const footerLinks = {
    'About ReCAO': [
      { name: 'Our Story', href: '#about' },
      { name: 'Mission & Vision', href: '#about' },
      { name: 'Leadership Team', href: '#' },
      { name: 'Annual Reports', href: '#' },
      { name: 'Transparency', href: '#' }
    ],
    'Our Programs': [
      { name: 'EQUIP - Education', href: '#projects' },
      { name: 'CHAMP - Health', href: '#projects' },
      { name: 'WASH - Water', href: '#projects' },
      { name: 'SAFE - Agriculture', href: '#projects' },
      { name: 'RISE - Economic', href: '#projects' },
      { name: 'GOP - Girls Education', href: '#projects' }
    ],
    'Get Involved': [
      { name: 'Donate Now', href: '#donation' },
      { name: 'Volunteer', href: '#contact' },
      { name: 'Corporate Partners', href: '#contact' },
      { name: 'Fundraise for Us', href: '#' },
      { name: 'Sponsor a Child', href: '#' }
    ],
    'Resources': [
      { name: 'News & Updates', href: '#news' },
      { name: 'Impact Stories', href: '#' },
      { name: 'Photo Gallery', href: '#' },
      { name: 'Research & Data', href: '#' },
      { name: 'Media Kit', href: '#' }
    ]
  }

  const socialLinks = [
    { icon: Facebook, href: '#', label: 'Facebook' },
    { icon: Twitter, href: '#', label: 'Twitter' },
    { icon: Instagram, href: '#', label: 'Instagram' },
    { icon: Linkedin, href: '#', label: 'LinkedIn' }
  ]

  return (
    <footer className="bg-recao-charcoal text-white">
      {/* Main Footer Content */}
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid lg:grid-cols-6 gap-8">
          {/* Brand Section */}
          <div className="lg:col-span-2">
            <div className="flex items-center space-x-3 mb-6">
              <div className="w-12 h-12 bg-recao-orange rounded-full flex items-center justify-center">
                <Heart className="w-6 h-6 text-white" />
              </div>
              <div>
                <h3 className="text-2xl font-bold">ReCAO</h3>
                <p className="text-gray-300 text-sm">Empowering Communities</p>
              </div>
            </div>
            <p className="text-gray-300 mb-6 leading-relaxed">
              Resilient Communities Aid Organisation is dedicated to empowering rural 
              communities in Uganda through sustainable development programs in education, 
              health, water, agriculture, and economic empowerment.
            </p>
            
            {/* Contact Info */}
            <div className="space-y-3">
              <div className="flex items-center space-x-3">
                <MapPin className="w-4 h-4 text-recao-orange flex-shrink-0" />
                <span className="text-sm text-gray-300">Kampala, Uganda</span>
              </div>
              <div className="flex items-center space-x-3">
                <Phone className="w-4 h-4 text-recao-orange flex-shrink-0" />
                <span className="text-sm text-gray-300">+256 XXX XXX XXX</span>
              </div>
              <div className="flex items-center space-x-3">
                <Mail className="w-4 h-4 text-recao-orange flex-shrink-0" />
                <span className="text-sm text-gray-300">info@recao.org</span>
              </div>
            </div>
          </div>

          {/* Footer Links */}
          {Object.entries(footerLinks).map(([category, links]) => (
            <div key={category}>
              <h4 className="text-lg font-semibold mb-4">{category}</h4>
              <ul className="space-y-2">
                {links.map((link) => (
                  <li key={link.name}>
                    <a 
                      href={link.href}
                      className="text-gray-300 hover:text-recao-orange transition-colors text-sm"
                    >
                      {link.name}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Newsletter Signup */}
        <div className="mt-12 pt-8 border-t border-gray-600">
          <div className="grid md:grid-cols-2 gap-8 items-center">
            <div>
              <h4 className="text-xl font-semibold mb-2">Stay Connected</h4>
              <p className="text-gray-300">
                Subscribe to our newsletter for updates on our impact and ways to get involved.
              </p>
            </div>
            <div className="flex space-x-4">
              <input
                type="email"
                placeholder="Enter your email"
                className="flex-1 px-4 py-2 bg-gray-700 border border-gray-600 rounded-lg text-white placeholder-gray-400 focus:ring-2 focus:ring-recao-orange focus:border-transparent"
              />
              <Button className="bg-recao-orange hover:bg-recao-orange/90 text-white px-6">
                Subscribe
              </Button>
            </div>
          </div>
        </div>

        {/* Social Media */}
        <div className="mt-8 pt-8 border-t border-gray-600">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="mb-4 md:mb-0">
              <h4 className="text-lg font-semibold mb-2">Follow Our Journey</h4>
              <div className="flex space-x-4">
                {socialLinks.map((social) => (
                  <a
                    key={social.label}
                    href={social.href}
                    className="w-10 h-10 bg-gray-700 rounded-full flex items-center justify-center hover:bg-recao-orange transition-colors"
                    aria-label={social.label}
                  >
                    <social.icon className="w-5 h-5" />
                  </a>
                ))}
              </div>
            </div>
            
            {/* Back to Top */}
            <button
              onClick={scrollToTop}
              className="flex items-center space-x-2 text-gray-300 hover:text-recao-orange transition-colors"
            >
              <span className="text-sm">Back to Top</span>
              <ArrowUp className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="bg-gray-800 py-6">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-center text-sm text-gray-400">
            <div className="mb-4 md:mb-0">
              <p>&copy; 2024 Resilient Communities Aid Organisation (ReCAO). All rights reserved.</p>
            </div>
            <div className="flex space-x-6">
              <a href="#" className="hover:text-recao-orange transition-colors">Privacy Policy</a>
              <a href="#" className="hover:text-recao-orange transition-colors">Terms of Service</a>
              <a href="#" className="hover:text-recao-orange transition-colors">Cookie Policy</a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer

