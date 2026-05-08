import { socialLinks } from "./data";

export default function SocialRedirectPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-[#0a1220] via-[#0f1b35] to-black flex items-center justify-center px-4">
      <div className="w-full max-w-md bg-black/60 backdrop-blur-xl rounded-3xl shadow-2xl border border-white/10 p-6">
        <div className="flex justify-center mb-4">
          <img
            src="/dr_profile.png"
            alt="Doctor Logo"
            className="w-28 h-28 object-contain rounded-full bg-white/5 p-2"
          />
        </div>

        <h1 className="text-white text-xl font-semibold text-center">
          Dr. Qasim Khan
        </h1>
        <p className="text-blue-300 text-md text-center mb-6">
          Consultant General Endoscopic,
          <br /> Laproscopic & Laser Surgeon
        </p>

        <div className="space-y-4">
          {socialLinks.map((item, index) => (
            <a
              key={index}
              href={item.url}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center justify-between w-full h-20 bg-gradient-to-r from-[#0f1b35] to-[#16284f] hover:from-[#16284f] hover:to-[#1f3a75] transition-all duration-300 rounded-xl px-5 text-white shadow-lg"
            >
              <div className="flex items-center gap-4">
                <img src={item.icon} alt="" />
                <span className="font-medium tracking-wide">{item.name}</span>
              </div>
              <span className="text-sm text-blue-200 group-hover:text-white">
                Open
              </span>
            </a>
          ))}
        </div>

        <p className="text-center text-gray-400 text-xs mt-6">
          © 2026 Dr. Qasim Khan • All Rights Reserved
        </p>
      </div>
    </div>
  );
}
