import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="bg-surface-container-high border-t border-outline-variant mt-xl">
      <div className="flex flex-col md:flex-row justify-between items-start px-margin-mobile md:px-margin-desktop py-lg w-full max-w-[1280px] mx-auto gap-8">
        <div className="space-y-4">
          <Link to="/" className="block text-headline-md font-bold text-primary font-brand">
            Circle
          </Link>
          <p className="text-body-md text-on-surface-variant max-w-sm">
            Empowering parents to find high-quality, verified educational experiences for their children in a safe and playful environment.
          </p>
        </div>
        <div className="flex flex-col gap-2">
          <p className="text-label-md font-bold text-on-surface-variant mb-1">Platform</p>
          <Link to="/" className="text-body-md text-on-surface-variant hover:text-primary transition-colors">
            Browse Activities
          </Link>
          <Link to="/login" className="text-body-md text-on-surface-variant hover:text-primary transition-colors">
            Teacher Login
          </Link>
          <Link to="/register" className="text-body-md text-on-surface-variant hover:text-primary transition-colors">
            Become a Teacher
          </Link>
        </div>
      </div>
      <div className="px-margin-mobile md:px-margin-desktop py-4 border-t border-outline-variant/30 text-center">
        <p className="text-label-sm text-on-surface-variant">© 2026 Circle. All rights reserved.</p>
      </div>
    </footer>
  );
}
