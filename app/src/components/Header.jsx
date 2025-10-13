import { Link, NavLink } from "react-router-dom";
import { SignedIn, SignedOut, UserButton } from "@clerk/clerk-react";
import { Menu, X } from "lucide-react";
import { useState } from "react";

const Header = () => {
  const [isOpen, setIsOpen] = useState(false);
  const navLinkClass = ({ isActive }) =>
    `py-2 px-3 rounded-md text-sm font-medium ${
      isActive
        ? "bg-slate-900 text-white"
        : "text-gray-300 hover:bg-slate-700 hover:text-white"
    }`;

  return (
    <header className="bg-slate-800 shadow-md">
      <nav className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center">
            <Link
              to="/"
              className="text-white font-bold text-xl flex items-center gap-2"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="text-indigo-400"
              >
                <path d="M12 2a10 10 0 1 0 10 10H12V2z" />
                <path d="M12 12a10 10 0 0 0-5 8.66" />
                <path d="M22 12a10 10 0 0 1-8.66-5" />
              </svg>
              Lost & Found
            </Link>
          </div>
          <div className="hidden md:block">
            <div className="ml-10 flex items-center space-x-4">
              <NavLink to="/browse" className={navLinkClass}>
                Browse
              </NavLink>
              <SignedIn>
                <NavLink to="/add-item" className={navLinkClass}>
                  Post an Item
                </NavLink>
                <NavLink to="/my-listings" className={navLinkClass}>
                  My Listings
                </NavLink>
                <NavLink to="/my-claims" className={navLinkClass}>
                  My Claims
                </NavLink>{" "}
                {/* ADD THIS */}
                {/* You might want to hide the Admin link behind an admin role check in a real app */}
                <NavLink to="/admin/report" className={navLinkClass}>
                  Admin Report
                </NavLink>{" "}
                {/* ADD THIS */}
              </SignedIn>
              <SignedOut>
                <Link
                  to="/sign-in"
                  className="bg-indigo-500 text-white px-3 py-2 rounded-md text-sm font-medium hover:bg-indigo-600"
                >
                  Sign In
                </Link>
              </SignedOut>
              <SignedIn>
                <UserButton afterSignOutUrl="/" />
              </SignedIn>
            </div>
          </div>
          <div className="md:hidden flex items-center">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-gray-300 hover:text-white focus:outline-none"
            >
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
        {isOpen && (
          <div className="md:hidden pb-3 space-y-1">
            <NavLink to="/browse" className={`${navLinkClass({})} block`}>
              Browse
            </NavLink>
            <SignedIn>
              <NavLink to="/add-item" className={`${navLinkClass({})} block`}>
                Post an Item
              </NavLink>
              <NavLink
                to="/my-listings"
                className={`${navLinkClass({})} block`}
              >
                My Listings
              </NavLink>
              <div className="p-3">
                <UserButton afterSignOutUrl="/" />
              </div>
            </SignedIn>
            <SignedOut>
              <Link
                to="/sign-in"
                className="bg-indigo-500 text-white block w-full text-center px-3 py-2 rounded-md text-sm font-medium hover:bg-indigo-600"
              >
                Sign In
              </Link>
            </SignedOut>
          </div>
        )}
      </nav>
    </header>
  );
};

export default Header;
