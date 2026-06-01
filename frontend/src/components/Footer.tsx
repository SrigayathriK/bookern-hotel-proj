import { Link } from "react-router-dom";
import { FaHotel, FaFacebook, FaTwitter, FaInstagram, FaLinkedin, FaEnvelope, FaPhone, FaMapMarkerAlt } from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-gray-300 mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="col-span-1">
            <div className="flex items-center gap-2 mb-4">
              <div className="bg-blue-600 p-1.5 rounded-lg">
                <FaHotel className="text-white" />
              </div>
              <span className="text-white text-xl font-bold">Bookern</span>
            </div>
            <p className="text-sm text-gray-400 leading-relaxed">
              Find and book your perfect hotel stay worldwide. Best prices guaranteed.
            </p>
            <div className="flex gap-3 mt-4">
              {[FaFacebook, FaTwitter, FaInstagram, FaLinkedin].map((Icon, i) => (
                <a key={i} href="#" className="text-gray-400 hover:text-blue-400 transition-colors text-lg">
                  <Icon />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-white font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-2 text-sm">
              {[
                { to: "/", label: "Home" },
                { to: "/search", label: "Search Hotels" },
                { to: "/my-bookings", label: "My Bookings" },
                { to: "/my-hotels", label: "My Hotels" },
                { to: "/add-hotel", label: "List Your Hotel" },
              ].map(({ to, label }) => (
                <li key={to}>
                  <Link to={to} className="hover:text-blue-400 transition-colors">
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Hotel Types */}
          <div>
            <h3 className="text-white font-semibold mb-4">Hotel Types</h3>
            <ul className="space-y-2 text-sm text-gray-400">
              {["Luxury Hotels", "Budget Hotels", "Beach Resorts", "City Hotels", "Boutique Hotels", "Family Hotels"].map((type) => (
                <li key={type}>
                  <Link to={`/search?types=${type.split(" ")[0]}`} className="hover:text-blue-400 transition-colors">
                    {type}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-white font-semibold mb-4">Contact Us</h3>
            <ul className="space-y-3 text-sm">
              <li className="flex items-center gap-2">
                <FaMapMarkerAlt className="text-blue-400 flex-shrink-0" />
                <span>123 Hotel Street, City, Country</span>
              </li>
              <li className="flex items-center gap-2">
                <FaPhone className="text-blue-400 flex-shrink-0" />
                <span>+1 (555) 123-4567</span>
              </li>
              <li className="flex items-center gap-2">
                <FaEnvelope className="text-blue-400 flex-shrink-0" />
                <span>support@bookern.com</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-10 pt-6 flex flex-col sm:flex-row justify-between items-center text-sm text-gray-500">
          <p>© 2025 Bookern. All rights reserved.</p>
          <div className="flex gap-4 mt-2 sm:mt-0">
            <a href="#" className="hover:text-blue-400 transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-blue-400 transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
