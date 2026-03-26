import { Cross } from "lucide-react";
import { SiFacebook, SiInstagram, SiX, SiYoutube } from "react-icons/si";
import { useGetChurchInfo } from "../hooks/useQueries";

const quickLinks = [
  { label: "About Us", href: "#about" },
  { label: "Worship", href: "#worship" },
  { label: "Ministries", href: "#ministries" },
  { label: "Events", href: "#events" },
  { label: "Sermons", href: "#sermons" },
  { label: "Give Online", href: "#give" },
  { label: "Prayer Request", href: "#visit" },
];

export default function Footer() {
  const year = new Date().getFullYear();
  const utm = encodeURIComponent(window.location.hostname);
  const { data: churchInfo } = useGetChurchInfo();

  const addr1 = churchInfo?.addressLine1 ?? "248 Maple Grove Avenue";
  const addr2 = churchInfo?.addressLine2 ?? "Springfield, IL 62701";
  const phone = churchInfo?.phone ?? "(217) 555-0182";
  const email = churchInfo?.email ?? "hello@assumptionchurchkashipur.org";

  return (
    <footer className="bg-navy text-navy-foreground" id="give">
      <div className="max-w-6xl mx-auto px-6 py-14">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-10">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 rounded-full bg-gold flex items-center justify-center">
                <Cross className="w-4 h-4 text-white" />
              </div>
              <div>
                <p className="text-[10px] tracking-widest uppercase text-white/60">
                  Assumption Church
                </p>
                <p className="text-sm font-bold tracking-wider uppercase text-white">
                  Kashipur
                </p>
              </div>
            </div>
            <p className="text-sm text-white/60 leading-relaxed">
              Rooted in faith, growing in love, reaching our world. Join us
              every Sunday.
            </p>
          </div>

          <div>
            <h4 className="text-xs tracking-widest uppercase font-bold text-gold mb-4">
              Quick Links
            </h4>
            <ul className="flex flex-col gap-2">
              {quickLinks.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-sm text-white/70 hover:text-white transition-colors"
                    data-ocid="footer.link"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-xs tracking-widest uppercase font-bold text-gold mb-4">
              Connect
            </h4>
            <div className="flex gap-3 mb-4">
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook"
                className="w-9 h-9 rounded-full bg-white/10 hover:bg-gold transition-colors flex items-center justify-center"
                data-ocid="footer.link"
              >
                <SiFacebook className="w-4 h-4 text-white" />
              </a>
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="w-9 h-9 rounded-full bg-white/10 hover:bg-gold transition-colors flex items-center justify-center"
                data-ocid="footer.link"
              >
                <SiInstagram className="w-4 h-4 text-white" />
              </a>
              <a
                href="https://youtube.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="YouTube"
                className="w-9 h-9 rounded-full bg-white/10 hover:bg-gold transition-colors flex items-center justify-center"
                data-ocid="footer.link"
              >
                <SiYoutube className="w-4 h-4 text-white" />
              </a>
              <a
                href="https://x.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="X/Twitter"
                className="w-9 h-9 rounded-full bg-white/10 hover:bg-gold transition-colors flex items-center justify-center"
                data-ocid="footer.link"
              >
                <SiX className="w-4 h-4 text-white" />
              </a>
            </div>
            <p className="text-sm text-white/60">
              Follow us for daily inspiration and service updates.
            </p>
          </div>

          <div>
            <h4 className="text-xs tracking-widest uppercase font-bold text-gold mb-4">
              Contact
            </h4>
            <address className="not-italic flex flex-col gap-2 text-sm text-white/70">
              <p>{addr1}</p>
              <p>{addr2}</p>
              <a
                href={`tel:${phone}`}
                className="hover:text-white transition-colors"
                data-ocid="footer.link"
              >
                {phone}
              </a>
              <a
                href={`mailto:${email}`}
                className="hover:text-white transition-colors"
                data-ocid="footer.link"
              >
                {email}
              </a>
            </address>
          </div>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="max-w-6xl mx-auto px-6 py-4 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-white/40">
          <p>© {year} Assumption Church Kashipur. All rights reserved.</p>
          <p>
            Built with ❤️ using{" "}
            <a
              href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${utm}`}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-white/70 transition-colors underline"
            >
              caffeine.ai
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
