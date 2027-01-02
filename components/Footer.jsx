export default function Footer() {
  return (
    <footer className="bg-[#08080d] py-12 border-t border-white/5 mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center sm:text-left flex flex-col md:flex-row justify-between items-center gap-6">
        <div>
          <img
            src="/assets/swais-logo.png"
            alt="SWAIS"
            style={{
              width: "100px",
              height: "auto",
              maxWidth: "100%",
              objectFit: "contain",
            }}
            className="block"
          />
          <p className="text-slate-500 mt-2 text-sm max-w-sm">
            AI-powered enterprise intelligence for operations, industry, and education.
          </p>
        </div>
        <div className="text-slate-600 text-sm">
          <p>&copy; 2026 - {new Date().getFullYear() + 1} Saraf Worldsphere AI Services.</p>
          <p className="mt-1">All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
