import React from 'react';
import { Phone, Mail, MapPin, QrCode, Twitter, Instagram, Linkedin, Facebook, Youtube } from 'lucide-react';

interface FooterLink {
  name: string;
  href: string;
}

interface FooterSections {
  explore: FooterLink[];
  services: FooterLink[];
  connect: FooterLink[];
  resources: FooterLink[];
  legal: FooterLink[];
}

const Footer: React.FC = () => {
  const footerSections: FooterSections = {
    explore: [
      { name: 'Projects', href: '#projects' },
      { name: 'Collections', href: '#collections' },
      { name: 'Curated Spaces', href: '#spaces' },
      { name: 'Collaborations', href: '#collaborations' }
    ],
    services: [
      { name: 'Design Consultation', href: '#consultation' },
      { name: 'Custom Solutions', href: '#custom' },
      { name: 'Green Integration', href: '#integration' },
      { name: 'Project Support', href: '#support' }
    ],
    connect: [
      { name: 'About Verde', href: '#about' },
      { name: 'Contact', href: '#contact' },
      { name: 'Partnerships', href: '#partnerships' },
      { name: 'Careers', href: '#careers' }
    ],
    resources: [
      { name: 'Insights', href: '#insights' },
      { name: 'Sustainability', href: '#sustainability' },
      { name: 'Materials', href: '#materials' },
      { name: 'FAQs', href: '#faqs' }
    ],
    legal: [
      { name: 'Privacy Policy', href: '#privacy' },
      { name: 'Terms & Conditions', href: '#terms' }
    ]
  };

  const paymentMethods = [
    { name: 'Mada', src: '/payment-logos/mada.svg' },
    { name: 'Atheer', src: '/payment-logos/atheer.svg' },
    { name: 'Visa', src: '/payment-logos/visa.svg' },
    { name: 'Mastercard', src: '/payment-logos/mastercard.svg' },
    { name: 'Apple Pay', src: '/payment-logos/apple-pay.svg' }
  ];

  return (
    <footer className="bg-warm-beige-50 border-t border-warm-beige-200">
      {/* Main Footer Content */}
      <div className="pt-12 px-4 md:px-8">
        <div className="container-max">
          {/* Brand Section */}
          <div className="mb-12">
            <div className="flex flex-col lg:flex-row lg:items-start lg:space-x-20">
              {/* Logo Section */}
              <div className="text-center lg:text-left lg:flex-shrink-0 mb-8 lg:mb-0">
                <img 
                  src="/logo.png" 
                  alt="Verde Logo" 
                  className="w-25 h-20 object-contain mx-auto lg:mx-0 mb-4"
                />
                <div className="text-sm font-semibold text-charcoal-900">
                  DESIGNING WITH<br />
                  <span className="text-verde-600">NATURE IN MIND</span>
                </div>
              </div>
              
              {/* Company Description */}
              <div className="lg:flex-1 mt-8 lg:mt-2">
                <p className="text-sm text-charcoal-600 leading-relaxed mb-4">
                  <span className="font-bold">VERDI IS A LEADING SAUDI COMPANY, ESTABLISHED IN 2019.</span> IT IS THE PREMIER DESTINATION FOR GARDEN 
                  & OUTDOOR LIVING SOLUTIONS, OFFERING A WIDE RANGE OF PLANTERS, ARTIFICIAL TREES, FOUNTAINS, FIRE 
                  FEATURES, SCULPTURES, OUTDOOR FURNITURE, ACCESSORIES, AND MORE.
                </p>
                
                <p className="text-sm text-charcoal-600 leading-relaxed">
                  VERDI IS A DESIGN-LED PLATFORM FOCUSED ON SUSTAINABLE LIVING SOLUTIONS AND ENVIRONMENTAL 
                  RESPONSIBILITY. WE CURATE PRODUCTS, SPACES, AND IDEAS THAT BALANCE MODERN DESIGN WITH ENVIRONMENTAL 
                  RESPONSIBILITY.
                </p>
              </div>
            </div>
          </div>

          {/* Footer Navigation Sections */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-x-4 gap-y-2 lg:gap-x-6 lg:gap-y-3">
            {/* First Row - Explore */}
            <div>
              <h4 className="font-display font-semibold text-charcoal-900 mb-2">Explore</h4>
              <ul className="space-y-1">
                {footerSections.explore.map((item) => (
                  <li key={item.name}>
                    <a 
                      href={item.href} 
                      className="text-charcoal-600 hover:text-verde-600 transition-colors duration-200 text-sm"
                    >
                      {item.name}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* First Row - Connect */}
            <div>
              <h4 className="font-display font-semibold text-charcoal-900 mb-2">Connect</h4>
              <ul className="space-y-1">
                {footerSections.connect.map((item) => (
                  <li key={item.name}>
                    <a 
                      href={item.href} 
                      className="text-charcoal-600 hover:text-verde-600 transition-colors duration-200 text-sm"
                    >
                      {item.name}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* First Row - Legal */}
            <div>
              <h4 className="font-display font-semibold text-charcoal-900 mb-2">Legal</h4>
              <ul className="space-y-1">
                {footerSections.legal.map((item) => (
                  <li key={item.name}>
                    <a 
                      href={item.href} 
                      className="text-charcoal-600 hover:text-verde-600 transition-colors duration-200 text-sm"
                    >
                      {item.name}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* App & QR Code - Spans both rows */}
            <div className="row-span-2">
              <div className="mb-6">
                <div className="text-sm font-semibold text-charcoal-900 mb-2">Working hours</div>
                <div className="text-sm text-charcoal-600">10 am to 11 pm</div>
              </div>

              <div className="mb-6 mt-12">
                <div className="text-lg text-charcoal-900 mb-4"><span className="font-bold">Download</span> Verde APP Now</div>
                <div className="flex items-start space-x-3">
                  {/* App Store Buttons */}
                  <div className="flex flex-col space-y-3">
                    {/* App Store Button */}
                    <button className="flex items-center space-x-2 bg-white border border-gray-300 text-charcoal-900 px-2 py-1.5 rounded-md hover:bg-gray-50 transition-colors duration-200 w-28">
                      <div className="flex-shrink-0">
                        {/* Apple Logo SVG */}
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                          <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z"/>
                        </svg>
                      </div>
                      <div className="text-left">
                        <div className="text-xs text-gray-600" style={{fontSize: '9px'}}>Download on</div>
                        <div className="text-xs font-semibold">App Store</div>
                      </div>
                    </button>
                    
                    {/* Google Play Button */}
                    <button className="flex items-center space-x-2 bg-white border border-gray-300 text-charcoal-900 px-2 py-1.5 rounded-md hover:bg-gray-50 transition-colors duration-200 w-28">
                      <div className="flex-shrink-0">
                        {/* Google Play Logo SVG with colors */}
                        <svg width="16" height="16" viewBox="0 0 24 24">
                          <path d="M3,20.5V3.5C3,2.91 3.34,2.39 3.84,2.15L13.69,12L3.84,21.85C3.34,21.6 3,21.09 3,20.5" fill="#32BBFF"/>
                          <path d="M16.81,15.12L6.05,21.34L14.54,12.85L16.81,15.12" fill="#32BBFF"/>
                          <path d="M20.16,10.81C20.5,11.08 20.75,11.5 20.75,12C20.75,12.5 20.53,12.9 20.18,13.18L17.89,14.5L15.39,12L17.89,9.5L20.16,10.81" fill="#FFBC00"/>
                          <path d="M6.05,2.66L16.81,8.88L14.54,11.15L6.05,2.66" fill="#E74C3C"/>
                        </svg>
                      </div>
                      <div className="text-left">
                        <div className="text-xs text-gray-600" style={{fontSize: '9px'}}>GET IT ON</div>
                        <div className="text-xs font-semibold">Google Play</div>
                      </div>
                    </button>
                  </div>

                  {/* QR Code */}
                  <div className="bg-white rounded-lg w-24 h-24 flex items-center justify-center overflow-hidden">
                    <img 
                      src="/qr.png" 
                      alt="QR Code" 
                      className="w-full h-full object-cover"
                    />
                  </div>
                </div>
                
                {/* Social Media Icons */}
                <div className="mt-6">
                  <div className="flex items-center space-x-3">
                    <a 
                      href="https://twitter.com/verde" 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="w-8 h-8 bg-white border border-gray-300 rounded-full flex items-center justify-center hover:border-blue-400 transition-all duration-200 group"
                    >
                      <Twitter size={14} className="text-gray-500 group-hover:text-blue-400" />
                    </a>
                    <a 
                      href="https://instagram.com/verde" 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="w-8 h-8 bg-white border border-gray-300 rounded-full flex items-center justify-center hover:border-pink-500 transition-all duration-200 group"
                    >
                      <Instagram size={14} className="text-gray-500 group-hover:text-pink-500" />
                    </a>
                    <a 
                      href="https://linkedin.com/company/verde" 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="w-8 h-8 bg-white border border-gray-300 rounded-full flex items-center justify-center hover:border-blue-600 transition-all duration-200 group"
                    >
                      <Linkedin size={14} className="text-gray-500 group-hover:text-blue-600" />
                    </a>
                    <a 
                      href="https://facebook.com/verde" 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="w-8 h-8 bg-white border border-gray-300 rounded-full flex items-center justify-center hover:border-blue-500 transition-all duration-200 group"
                    >
                      <Facebook size={14} className="text-gray-500 group-hover:text-blue-500" />
                    </a>
                    <a 
                      href="https://youtube.com/verde" 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="w-8 h-8 bg-white border border-gray-300 rounded-full flex items-center justify-center hover:border-red-500 transition-all duration-200 group"
                    >
                      <Youtube size={14} className="text-gray-500 group-hover:text-red-500" />
                    </a>
                  </div>
                </div>
              </div>
            </div>

            {/* Second Row - Services */}
            <div>
              <h4 className="font-display font-semibold text-charcoal-900 mb-2">Services</h4>
              <ul className="space-y-1">
                {footerSections.services.map((item) => (
                  <li key={item.name}>
                    <a 
                      href={item.href} 
                      className="text-charcoal-600 hover:text-verde-600 transition-colors duration-200 text-sm"
                    >
                      {item.name}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Second Row - Resources */}
            <div>
              <h4 className="font-display font-semibold text-charcoal-900 mb-2">Resources</h4>
              <ul className="space-y-1">
                {footerSections.resources.map((item) => (
                  <li key={item.name}>
                    <a 
                      href={item.href} 
                      className="text-charcoal-600 hover:text-verde-600 transition-colors duration-200 text-sm"
                    >
                      {item.name}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Second Row - Contact */}
            <div>
              <h4 className="font-display font-semibold text-charcoal-900 mb-2">Contact</h4>
              <div className="space-y-2">
                <div className="flex items-center space-x-3">
                  <Phone size={16} className="text-verde-600" />
                  <div>
                    <div className="text-sm font-semibold text-charcoal-900">UNIFIED NUMBER</div>
                    <div className="text-lg font-bold text-charcoal-900">0559333166</div>
                  </div>
                </div>
                
                <div className="flex items-center space-x-3">
                  <Mail size={16} className="text-verde-600" />
                  <div className="text-sm text-charcoal-600">customercare@verde.sa</div>
                </div>
                
                <div className="flex items-center space-x-3">
                  <MapPin size={16} className="text-verde-600" />
                  <div className="text-sm text-charcoal-600">verde.sa</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Footer */}
      <div className="border-t border-warm-beige-200 py-6">
        <div className="container-max px-4 md:px-8">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <div className="flex items-center space-x-3">
              {paymentMethods.map((method, index) => (
                <img 
                  key={index} 
                  src={method.src} 
                  alt={method.name}
                  className="h-6 w-auto object-contain"
                />
              ))}
            </div>
            
            <div className="text-xs text-charcoal-600 text-center">
              <div>CR Number: 1010594623 | Tax Number: 310492986900003</div>
              <div className="mt-1">© Verde. All rights reserved. | Thoughtfully designed for a greener future</div>
            </div>
          </div>
          
         
        </div>
      </div>
    </footer>
  );
};

export default Footer;