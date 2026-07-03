import Link from 'next/link'
import Image from 'next/image'

export default function Footer() {
  return (
    <footer className="bg-surface border-t-[0.5px] border-on-surface/10" id="contact">
      <div className="max-w-[1265px] mx-auto px-margin-mobile md:px-margin-desktop py-section-gap flex flex-col gap-stack-lg">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-stack-lg">
          {/* Brand Col */}
          <div className="flex flex-col items-start">
            <Link
              href="/"
              className="flex items-center mb-6"
            >
              <Image
                src="/Logo-01-dark.png"
                alt="CobraCut Logo"
                width={320}
                height={270}
                className="h-20 md:h-24 w-auto object-contain"
              />
            </Link>
            <p className="font-body-md text-body-md text-on-surface-variant max-w-[300px]">
              Precision marketing for brands that demand asymmetric growth.
            </p>
          </div>

          {/* Links Col 1 */}
          <div className="flex flex-col space-y-3">
            <h5 className="font-label-bold text-label-bold text-on-surface mb-2 uppercase tracking-widest">
              Navigation
            </h5>
            <Link
              href="/services"
              className="font-body-md text-body-md text-on-surface-variant hover:text-primary transition-colors duration-200"
            >
              Services
            </Link>
            <Link
              href="/work"
              className="font-body-md text-body-md text-on-surface-variant hover:text-primary transition-colors duration-200"
            >
              Work
            </Link>
            <Link
              href="/about"
              className="font-body-md text-body-md text-on-surface-variant hover:text-primary transition-colors duration-200"
            >
              About
            </Link>
            <Link
              href="/contact"
              className="font-body-md text-body-md text-on-surface-variant hover:text-primary transition-colors duration-200"
            >
              Contact
            </Link>
          </div>

          {/* Links Col 2 */}
          <div className="flex flex-col space-y-3">
            <h5 className="font-label-bold text-label-bold text-on-surface mb-2 uppercase tracking-widest">
              Legal
            </h5>
            <Link
              href="#"
              className="font-body-md text-body-md text-on-surface-variant hover:text-primary transition-colors duration-200"
            >
              Privacy Policy
            </Link>
            <Link
              href="#"
              className="font-body-md text-body-md text-on-surface-variant hover:text-primary transition-colors duration-200"
            >
              Terms of Service
            </Link>
            <div className="mt-6 flex space-x-4">
              <a
                href="mailto:ops@cobracut.agency"
                className="text-on-surface-variant hover:text-primary transition-colors"
                aria-label="Email us"
              >
                <span className="material-symbols-outlined">alternate_email</span>
              </a>
              <a
                href="https://twitter.com"
                target="_blank"
                rel="noreferrer"
                className="text-on-surface-variant hover:text-primary transition-colors"
                aria-label="Public website"
              >
                <span className="material-symbols-outlined">public</span>
              </a>
            </div>
          </div>
        </div>

        <div className="cobra-divider w-full"></div>

        <div className="flex justify-between items-center flex-col md:flex-row text-center md:text-left gap-4">
          <p className="font-body-md text-body-md text-on-surface-variant text-sm">
            © {new Date().getFullYear()} CobraCut Agency. All rights reserved. Precision in every cut.
          </p>
          <div className="text-sm font-label-bold text-on-surface-variant flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></span> Systems Operational
          </div>
        </div>
      </div>
    </footer>
  )
}
