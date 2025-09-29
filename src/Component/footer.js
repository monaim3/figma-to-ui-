import { FaMapMarkerAlt, FaPhone, FaRegEnvelope, FaTwitter,FaInstagram } from "react-icons/fa";

export default function Footer() {
  return (
    <footer className="bg-white border-t border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 lg:py-12">
        
        {/* Desktop Layout */}
        <div className="hidden lg:block">
          <div className="grid grid-cols-6 gap-8">
            {/* Logo and Social Icons */}
            <div className="col-span-1">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Business Logo</h3>
              <div className="flex space-x-2">
                <a href="#" className="w-6 h-6 bg-black text-white rounded-full flex items-center justify-center text-xs hover:bg-gray-700">
                  <span>f</span>
                </a>
                <a href="#" className="w-6 h-6 bg-black text-white rounded-full flex items-center justify-center text-xs hover:bg-gray-700">
                  <span>in</span>
                </a>
                <a href="#" className="w-6 h-6 bg-black text-white rounded-full flex items-center justify-center text-xs hover:bg-gray-700">
                  <span><FaTwitter /></span>
                </a>
                <a href="#" className="w-6 h-6 bg-black text-white rounded-full flex items-center justify-center text-xs hover:bg-gray-700">
                  <span><FaInstagram /></span>
                </a>
              </div>
            </div>

            {/* Our Services */}
            <div className="col-span-1">
              <h4 className="text-sm font-semibold text-gray-900 mb-3">Our Services</h4>
              <ul className="space-y-2 text-sm text-gray-600">
                <li><a href="#" className="hover:text-gray-900">Plumbing</a></li>
                <li><a href="#" className="hover:text-gray-900">Drainage</a></li>
                <li><a href="#" className="hover:text-gray-900">Bathrooms</a></li>
                <li><a href="#" className="hover:text-gray-900">Commercial</a></li>
              </ul>
            </div>

            {/* Useful Links */}
            <div className="col-span-1">
              <h4 className="text-sm font-semibold text-gray-900 mb-3">Useful Links</h4>
              <ul className="space-y-2 text-sm text-gray-600">
                <li><a href="#" className="hover:text-gray-900">Contact Us</a></li>
                <li><a href="#" className="hover:text-gray-900">Updates</a></li>
                <li><a href="#" className="hover:text-gray-900">About Us</a></li>
                <li><a href="#" className="hover:text-gray-900">Rates</a></li>
              </ul>
            </div>

            {/* Customer Services */}
            <div className="col-span-1">
              <h4 className="text-sm font-semibold text-gray-900 mb-3">Customer Services</h4>
              <ul className="space-y-2 text-sm text-gray-600">
                <li><a href="#" className="hover:text-gray-900">Updates</a></li>
                <li><a href="#" className="hover:text-gray-900">Locations</a></li>
                <li><a href="#" className="hover:text-gray-900">Sitemap</a></li>
              </ul>
            </div>

            {/* Contact Info */}
            <div className="col-span-2">
              <div className="rounded-lg max-w-xs">
                <h4 className="text-sm font-semibold text-gray-900 mb-3">
                  Contact Info
                </h4>
                <div className="space-y-2">
                  <div className="flex items-start text-sm text-gray-800">
                    <span className="text-black mr-2 mt-0.5 flex-shrink-0"><FaMapMarkerAlt /></span>
                    <span>1 Bell Street, London, SE11 6HQ</span>
                  </div>
                  <div className="flex items-center text-sm text-gray-800">
                    <span className="text-black mr-2"><FaRegEnvelope /></span>
                    <span>enquiries@plumbingfirst.com</span>
                  </div>
                  <div className="flex items-center text-sm text-gray-800">
                    <span className="text-black mr-2"><FaPhone /></span>
                    <span>020 4527 6474</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Tablet Layout */}
        <div className="hidden md:block lg:hidden">
          <div className="grid grid-cols-4 gap-6">
            {/* Logo and Social Icons */}
            <div className="col-span-4 mb-4">
              <h3 className="text-xl font-bold text-gray-900 mb-3">Business Logo</h3>
              <div className="flex space-x-2">
                <a href="#" className="w-6 h-6 bg-black text-white rounded-full flex items-center justify-center text-xs">f</a>
                <a href="#" className="w-6 h-6 bg-black text-white rounded-full flex items-center justify-center text-xs">in</a>
                <a href="#" className="w-6 h-6 bg-black text-white rounded-full flex items-center justify-center text-xs">@</a>
                <a href="#" className="w-6 h-6 bg-black text-white rounded-full flex items-center justify-center text-xs">ig</a>
              </div>
            </div>

            {/* Our Services */}
            <div>
              <h4 className="text-sm font-semibold text-gray-900 mb-3">Our Services</h4>
              <ul className="space-y-2 text-sm text-gray-600">
                <li><a href="#">Plumbing</a></li>
                <li><a href="#">Drainage</a></li>
                <li><a href="#">Bathrooms</a></li>
                <li><a href="#">Commercial</a></li>
              </ul>
            </div>

            {/* Useful Links */}
            <div>
              <h4 className="text-sm font-semibold text-gray-900 mb-3">Useful Links</h4>
              <ul className="space-y-2 text-sm text-gray-600">
                <li><a href="#">Contact Us</a></li>
                <li><a href="#">Updates</a></li>
                <li><a href="#">About Us</a></li>
                <li><a href="#">Rates</a></li>
              </ul>
            </div>

            {/* Customer Services */}
            <div>
              <h4 className="text-sm font-semibold text-gray-900 mb-3">Customer Services</h4>
              <ul className="space-y-2 text-sm text-gray-600">
                <li><a href="#">Updates</a></li>
                <li><a href="#">Locations</a></li>
                <li><a href="#">Sitemap</a></li>
              </ul>
            </div>

            {/* Contact Info */}
            <div>
              <h4 className="text-sm font-semibold text-gray-900 mb-3">Contact Info</h4>
              <div className="space-y-2">
                <div className="flex items-center text-sm text-gray-700">
                  <span className="text-black mr-2"><FaMapMarkerAlt /></span>
                  <span>1 Bell Street, London, SE11 6HQ</span>
                </div>
                <div className="flex items-center text-sm text-gray-700">
                  <span className="text-black mr-2"><FaRegEnvelope /></span>
                  <span>enquiries@plumbingfirst.com</span>
                </div>
                <div className="flex items-center text-sm text-gray-700">
                  <span className="text-black mr-2"><FaPhone /></span>
                  <span>020 4527 6474</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Mobile Layout */}
        <div className="md:hidden">
          {/* Logo and Social Icons */}
          <div className="mb-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-3">Business Logo</h3>
            <div className="flex space-x-2 mb-6">
              <a href="#" className="w-6 h-6 bg-black text-white rounded-full flex items-center justify-center text-xs">f</a>
              <a href="#" className="w-6 h-6 bg-black text-white rounded-full flex items-center justify-center text-xs">in</a>
              <a href="#" className="w-6 h-6 bg-black text-white rounded-full flex items-center justify-center text-xs">@</a>
              <a href="#" className="w-6 h-6 bg-black text-white rounded-full flex items-center justify-center text-xs">ig</a>
            </div>
          </div>

          {/* Links Grid */}
          <div className="grid grid-cols-2 gap-6 mb-6">
            <div>
              <h4 className="text-sm font-semibold text-gray-900 mb-3">Our Services</h4>
              <ul className="space-y-2 text-sm text-gray-600">
                <li><a href="#">Plumbing</a></li>
                <li><a href="#">Drainage</a></li>
                <li><a href="#">Bathrooms</a></li>
                <li><a href="#">Commercial</a></li>
              </ul>
            </div>

            <div>
              <h4 className="text-sm font-semibold text-gray-900 mb-3">Useful Links</h4>
              <ul className="space-y-2 text-sm text-gray-600">
                <li><a href="#">Contact Us</a></li>
                <li><a href="#">Updates</a></li>
                <li><a href="#">About Us</a></li>
                <li><a href="#">Rates</a></li>
              </ul>
            </div>

            <div>
              <h4 className="text-sm font-semibold text-gray-900 mb-3">Customer Services</h4>
              <ul className="space-y-2 text-sm text-gray-600">
                <li><a href="#">Updates</a></li>
                <li><a href="#">Locations</a></li>
                <li><a href="#">Sitemap</a></li>
              </ul>
            </div>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-sm font-semibold text-gray-900 mb-3">Contact Info</h4>
            <div className="space-y-2">
              <div className="flex items-center text-sm text-gray-700">
                <span className="text-black mr-2"><FaMapMarkerAlt /></span>
                <span>1 Bell Street, London, SE11 6HQ</span>
              </div>
              <div className="flex items-center text-sm text-gray-700">
                <span className="text-black mr-2"><FaRegEnvelope /></span>
                <span>enquiries@plumbingfirst.com</span>
              </div>
              <div className="flex items-center text-sm text-gray-700">
                <span className="text-black mr-2"><FaPhone />
</span>
                <span>020 4527 6474</span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Copyright */}
        <div className="pt-6 border-t border-gray-200 mt-8">
          <div className="flex flex-col sm:flex-row justify-between items-center text-xs text-gray-500 space-y-2 sm:space-y-0">
            <p>© Plumbing First. All Rights Reserved.</p>
            <p>Website by IH Adventure And Creative</p>
          </div>
        </div>
      </div>
    </footer>
  );
}