import React from "react";
const MyProfile = () => {
  const skills = [
    { name: "HTML5", category: "Markup & Semantics" },
    { name: "CSS3", category: "Responsive Layouts" },
    { name: "JavaScript (ES6+)", category: "Core Logic & Async" },
    { name: "React", category: "Component Architecture" },
    { name: "Tailwind CSS", category: "Utility-First Styling" },
  ];

  return (
    <div className="min-h-screen bg-[#0B111A] text-gray-100 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        {/* Top Status Badge */}
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs font-semibold tracking-wider uppercase mb-6">
          <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
          Available for Frontend Projects
        </div>

        {/* Main Profile Card */}
        <div className="bg-[#111926] border border-gray-800 rounded-2xl p-6 sm:p-10 shadow-2xl">
          <div className="flex flex-col sm:flex-row items-center sm:items-start gap-8">
            {/* Profile Image Slot */}
            <div className="relative shrink-0">
              <div className="w-32 h-32 sm:w-36 sm:h-36 rounded-full p-1 bg-gradient-to-tr from-emerald-500 to-teal-400">
                <img
                  src="/myprofile2.jpeg"
                  alt="Akpulonu Stanley Ndubuisi - Frontend Web Developer"
                  className="w-full h-full object-cover rounded-full bg-[#0B111A]"
                />
              </div>
            </div>

            {/* Bio */}
            <div className="flex-1 text-center sm:text-left">
              <h1 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">
                Akpulonu Stanley Ndubuisi
              </h1>
              <p className="text-emerald-400 font-medium text-lg mt-1">
                Frontend Web Developer
              </p>

              <p className="text-gray-400 mt-4 leading-relaxed text-sm sm:text-base">
                Frontend developer focused on building fast, responsive, and
                intuitive web applications. Passionate about clean component
                architecture, modern UI/UX design systems, and high-performance
                interfaces—including the{" "}
                <span className="text-gray-200 font-medium">
                  BIGSTAN-XCHANGE
                </span>{" "}
                platform.
              </p>

              {/* Action Links (GitHub & Email) */}
              <div className="mt-6 flex flex-wrap items-center justify-center sm:justify-start gap-4">
                <a
                  href="https://github.com/Bigstan-001"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-emerald-500 hover:bg-emerald-400 text-gray-950 font-semibold text-sm transition-all"
                >
                  {/* GitHub SVG Icon */}
                  <svg
                    className="w-5 h-5"
                    fill="currentColor"
                    viewBox="0 0 24 24"
                    aria-hidden="true"
                  >
                    <path
                      fillRule="evenodd"
                      d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"
                      clipRule="evenodd"
                    />
                  </svg>
                  GitHub Profile
                </a>

                <a
                  href="https://mail.google.com/mail/?view=cm&fs=1&to=nd4god20@gmail.com&su=Project%20Inquiry"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#1A2436] hover:bg-[#233047] border border-gray-700 text-gray-200 font-medium text-sm transition-all"
                >
                  <svg
                    className="w-4 h-4 text-emerald-400"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                    />
                  </svg>
                  Get in Touch
                </a>
              </div>
            </div>
          </div>

          <hr className="my-8 border-gray-800" />

          {/* Core Tech Stack Section */}
          <div>
            <h2 className="text-xs font-bold uppercase tracking-widest text-gray-400 mb-4">
              Core Frontend Stack
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
              {skills.map((skill) => (
                <div
                  key={skill.name}
                  className="flex items-center justify-between p-3.5 rounded-xl bg-[#0B111A] border border-gray-800/80 hover:border-emerald-500/40 transition-colors"
                >
                  <div>
                    <div className="text-sm font-semibold text-white">
                      {skill.name}
                    </div>
                    <div className="text-xs text-gray-500 mt-0.5">
                      {skill.category}
                    </div>
                  </div>
                  <span className="w-2 h-2 rounded-full bg-emerald-400"></span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MyProfile;
