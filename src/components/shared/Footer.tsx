// /src/components/shared/Footer.tsx

import Link from 'next/link';
import { Facebook, Instagram, Twitter } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="mt-16 border-t border-gray-200 dark:border-gray-800 bg-card-light dark:bg-card-dark">
      <div className="max-w-7xl mx-auto py-12 px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          
          {/* Section 1: Brand */}
          <div className="col-span-2 md:col-span-1">
            <Link href="/" className="text-3xl font-serif font-extrabold tracking-tight text-primary">
              MUSE
            </Link>
            <p className="mt-4 text-sm text-gray-600 dark:text-gray-400">
              Designing spaces that inspire and elevate living.
            </p>
          </div>

          {/* Section 2: Navigation */}
          <div>
            <h3 className="text-lg font-semibold font-serif mb-4">Quick Links</h3>
            <ul className="space-y-2 text-sm text-gray-700 dark:text-gray-300">
              <li><Link href="/projects" className="hover:text-primary transition">Projects</Link></li>
              <li><Link href="/#services" className="hover:text-primary transition">Services</Link></li>
              <li><Link href="/quote" className="hover:text-primary transition">Request a Quote</Link></li>
            </ul>
          </div>

          {/* Section 3: Legal/Info */}
          <div>
            <h3 className="text-lg font-semibold font-serif mb-4">Information</h3>
            <ul className="space-y-2 text-sm text-gray-700 dark:text-gray-300">
              <li><a href="#" className="hover:text-primary transition">Privacy Policy</a></li>
              <li><a href="#" className="hover:text-primary transition">Terms of Service</a></li>
            </ul>
          </div>

          {/* Section 4: Social */}
          <div>
            <h3 className="text-lg font-semibold font-serif mb-4">Connect</h3>
            <div className="flex space-x-4">
              <a href="#" aria-label="Facebook" className="text-gray-600 dark:text-gray-400 hover:text-primary transition"><Facebook className="h-6 w-6" /></a>
              <a href="#" aria-label="Instagram" className="text-gray-600 dark:text-gray-400 hover:text-primary transition"><Instagram className="h-6 w-6" /></a>
              <a href="#" aria-label="Twitter" className="text-gray-600 dark:text-gray-400 hover:text-primary transition"><Twitter className="h-6 w-6" /></a>
            </div>
          </div>
        </div>
        
        {/* Copyright */}
        <div className="mt-12 pt-8 border-t border-gray-300 dark:border-gray-700 text-center">
          <p className="text-sm text-gray-500 dark:text-gray-400">
            &copy; 2025 MUSE Interior Design. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;