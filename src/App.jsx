import { socialLinks } from "./data";

export default function SocialRedirectPage() {
  return (
    <div className="site-page min-h-screen flex flex-col items-center justify-center gap-6 px-4 py-8">
      <header className="letterhead" aria-label="Doctor and clinic information">
        <h1 className="sr-only">Dr. Qasim Khan — LESS &amp; Robo Clinics and Centre</h1>
        <div className="letterhead-doctor">
          <img
            src="/letterhead.png"
            alt="Dr. Qasim Khan. Laser, Laparoscopy, Endoscopy & Robotic Surgeon. MBBS MS (DNB) FMAS FIAGES FALS. Ex Assistant Professor at KEM, Senior Resident SION Hospital, Registrar Rajawadi Hospital. Fellowship in Minimal Invasive Surgery and Fellowship in Advanced Laparoscopy Surgery."
          />
        </div>
        <div className="letterhead-clinic">
          <img
            src="/letterhead.png"
            alt="LESS & Robo Clinics and Centre. Laser Laparoscopy Endoscopy & Robotic Surgical Services: Laser, Laparoscopy, Endoscopy, Robotic."
          />
        </div>
      </header>

      <main className="social-panel w-full max-w-md rounded-3xl p-5 sm:p-6" aria-label="Social media links">
        <div className="space-y-4">
          {socialLinks.map((item, index) => (
            <a
              key={index}
              href={item.url}
              target="_blank"
              rel="noopener noreferrer"
              className="social-link group flex items-center justify-between gap-2 w-full min-h-20 rounded-xl px-4 py-4"
            >
              <div className="flex min-w-0 items-center gap-3">
                <img src={item.icon} alt="" className="h-10 w-10 shrink-0 object-contain" />
                <span className="font-medium text-sm sm:text-base">{item.name}</span>
              </div>
              <span className="social-link-action shrink-0 text-xs sm:text-sm">
                Open
              </span>
            </a>
          ))}
        </div>

        <p className="text-center text-[#526675] text-xs mt-6">
          © 2026 Dr. Qasim Khan • All Rights Reserved
        </p>
      </main>
    </div>
  );
}
