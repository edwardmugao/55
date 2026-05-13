import { Link } from "@tanstack/react-router";
import { Facebook, Instagram, Twitter, Youtube, Mail, MapPin, Phone, Clock } from "lucide-react";
import logo from "@/assets/logo.png";

export function Footer() {
  return (
    <footer className="mt-24 bg-primary text-primary-foreground">
      <div className="mx-auto max-w-7xl container-px py-16 grid gap-10 md:grid-cols-2 lg:grid-cols-4">
        <div>
          <div className="flex items-center gap-3">
            <img src={logo} alt="" className="size-10 bg-white rounded-md p-1" width={40} height={40} />
            <div>
              <div className="font-display font-bold">St Orsola Hospital</div>
              <div className="text-xs opacity-80">Matiri · Mission Healthcare</div>
            </div>
          </div>
          <p className="mt-4 text-sm opacity-85 leading-relaxed">
            Compassionate, faith-based healthcare delivering international standards of medicine to our community.
          </p>
          <div className="mt-5 flex gap-3">
            {[Facebook, Instagram, Twitter, Youtube].map((Icon, i) => (
              <a key={i} href="#" className="size-9 rounded-full bg-white/10 hover:bg-white/20 grid place-items-center transition-colors" aria-label="social">
                <Icon className="size-4" />
              </a>
            ))}
          </div>
        </div>

        <div>
          <h4 className="font-display font-semibold mb-4">Quick Links</h4>
          <ul className="space-y-2 text-sm opacity-90">
            <li><Link to="/about" className="hover:underline">About Us</Link></li>
            <li><Link to="/departments" className="hover:underline">Departments</Link></li>
            <li><Link to="/doctors" className="hover:underline">Our Doctors</Link></li>
            <li><Link to="/services/surgery" className="hover:underline">Surgery</Link></li>
            <li><Link to="/services/laboratory" className="hover:underline">Lab & Diagnostics</Link></li>
            <li><Link to="/appointment" className="hover:underline">Book Appointment</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="font-display font-semibold mb-4">Contact</h4>
          <ul className="space-y-3 text-sm opacity-90">
            <li className="flex gap-2"><MapPin className="size-4 shrink-0 mt-0.5" /><span>Matiri, Tharaka-Nithi</span></li>
            <li className="flex gap-2"><Phone className="size-4 shrink-0 mt-0.5" /><span>+255 070 000 123</span></li>
            <li className="flex gap-2"><Mail className="size-4 shrink-0 mt-0.5" /><span>info@storsola-matiri.org</span></li>
            <li className="flex gap-2"><Clock className="size-4 shrink-0 mt-0.5" /><span>Open 24 Hours, 7 Days</span></li>
          </ul>
        </div>

        <div>
          <h4 className="font-display font-semibold mb-4">Newsletter</h4>
          <p className="text-sm opacity-85 mb-3">Health tips and hospital updates straight to your inbox.</p>
          <form className="flex gap-2" onSubmit={(e) => e.preventDefault()}>
            <input
              type="email"
              required
              placeholder="Your email"
              className="min-w-0 flex-1 rounded-full bg-white/10 px-4 py-2 text-sm placeholder-white/60 outline-none focus:bg-white/15"
            />
            <button className="rounded-full bg-accent text-accent-foreground px-4 py-2 text-sm font-semibold hover:opacity-90">
              Join
            </button>
          </form>
          <div className="mt-6 rounded-xl overflow-hidden ring-1 ring-white/15">
            <iframe
              title="Hospital map"
              src="https://www.google.com/maps?q=Matiri%20Tanzania&output=embed"
              className="w-full h-32 border-0"
              loading="lazy"
            />
          </div>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="mx-auto max-w-7xl container-px py-5 text-xs flex flex-wrap justify-between gap-3 opacity-80">
          <span>© {new Date().getFullYear()} St Orsola Hospital, Matiri. All rights reserved.</span>
          <span>Mission · Compassion · Excellence</span>
        </div>
      </div>
    </footer>
  );
}
