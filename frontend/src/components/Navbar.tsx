import { Link } from "react-router-dom";
import { Linkedin, User } from "lucide-react";

const Navbar = () => {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-background/95 backdrop-blur-lg border-b border-border/50 shadow-lg">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-3 group">
            <div className="p-2 rounded-xl bg-gradient-to-br from-elevate-500 to-elevate-600 group-hover:from-elevate-600 group-hover:to-elevate-700 transition-all duration-300 shadow-lg group-hover:shadow-xl">
              <Linkedin className="w-8 h-8 text-white" />
            </div>
            <span className="text-2xl font-bold bg-gradient-to-r from-elevate-700 to-elevate-500 bg-clip-text text-transparent">LinkElevate</span>
          </Link>

          {/* Right side - Navigation Links + Auth Links */}
          <div className="flex items-center space-x-8">
            {/* Navigation Links */}
            <div className="hidden md:flex items-center space-x-8">
              <Link
                to="/about"
                className="text-base font-medium text-foreground hover:text-elevate-500 transition-all duration-300 hover:scale-105 relative group"
              >
                About
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-elevate-500 group-hover:w-full transition-all duration-300"></span>
              </Link>
              <Link
                to="/testimonials"
                className="text-base font-medium text-foreground hover:text-elevate-500 transition-all duration-300 hover:scale-105 relative group"
              >
                Testimonials
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-elevate-500 group-hover:w-full transition-all duration-300"></span>
              </Link>
              <Link
                to="/pricing"
                className="text-base font-medium text-foreground hover:text-elevate-500 transition-all duration-300 hover:scale-105 relative group"
              >
                Pricing
                <span className="absolute -bottom-1 left-1 w-0 h-0.5 bg-elevate-500 group-hover:w-full transition-all duration-300"></span>
              </Link>
            </div>

            {/* Auth Links */}
            <div className="flex items-center space-x-2">
              <Link
                to="/login"
                className="inline-flex items-center px-5 py-2.5 text-base font-medium text-elevate-500 hover:text-elevate-600 transition-all duration-300 hover:scale-105"
              >
                <User className="w-5 h-5 mr-2" />
                Sign In
              </Link>
              <Link
                to="/signup"
                className="inline-flex items-center px-6 py-2.5 text-base font-medium text-white bg-gradient-to-r from-elevate-500 to-elevate-600 rounded-xl hover:from-elevate-600 hover:to-elevate-700 transition-all duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-0.5"
              >
                Sign Up
              </Link>
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
