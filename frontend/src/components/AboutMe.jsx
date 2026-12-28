import { Link } from "react-router-dom";
import {
  HiOutlineUser,
  HiOutlineSparkles,
  HiOutlineLocationMarker,
  HiOutlineMail,
  HiOutlineBriefcase,
  HiOutlineCheckCircle,
} from "react-icons/hi";
import { FaLaptopCode, FaRocket } from "react-icons/fa";
import CountUp from "./CountUp";
import heroImg from "../assets/Pro.jpeg";

const AboutMe = () => {
  const highlights = [
    {
      title: "Clean & Maintainable Code",
      desc: "Writing component-driven, reusable code adhering to modern best practices.",
    },
    {
      title: "Fast Learner & Adaptable",
      desc: "Quick to pick up new libraries, frameworks, and engineering workflows.",
    },
    {
      title: "Responsive & Pixel-Perfect",
      desc: "Obsessed with creating fluid layouts that work flawlessly on all devices.",
    },
    {
      title: "Problem Solver",
      desc: "Passionate about debugging, analytical thinking, and optimizing UX.",
    },
  ];

  return (
    <section id="about" className="py-24 px-6 md:px-12 max-w-7xl mx-auto bg-gray-50/50">
      {/* Section Header */}
      <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-50 border border-blue-200/60 text-blue-700 text-xs font-semibold uppercase tracking-wider">
          <HiOutlineUser className="text-blue-600 text-sm" />
          <span>About Me</span>
        </div>

        <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-gray-900 tracking-tight">
          Who I <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-600">Am</span>
        </h2>

        <p className="text-base sm:text-lg text-gray-600">
          Mathematics student, curious problem-solver, and full-stack developer in progress.
        </p>
      </div>

      <div className="space-y-8">
        {/* Bio Narrative — full width, left to right */}
        <div className="space-y-4 text-left text-gray-600 leading-relaxed text-base sm:text-lg">
          <h3 className="text-2xl sm:text-3xl font-extrabold text-gray-900 tracking-tight leading-snug">
            From mathematical thinking to building useful things for the web.
          </h3>
          <p>
            I am studying Mathematics at <strong>Dhaka Central University</strong>, where subjects like analysis and linear programming strengthen the way I approach complex problems. My programming journey grew through <strong>Programming Hero Batch 14</strong>, where I began turning my curiosity about the web into hands-on projects.
          </p>
          <p>
            I am growing as a <strong>full-stack developer</strong> with <strong>Next.js</strong>, <strong>React</strong>, <strong>Node.js</strong>, and <strong>MongoDB</strong>. I especially enjoy taking an idea from a clear, responsive interface through to the backend logic that makes it work. I am currently learning <strong>Mongoose</strong>, <strong>Postman</strong>, and <strong>Docker</strong>, and I am curious, patient with tricky problems, and always ready to learn something new.
          </p>
          <p>
            Away from the screen, I enjoy <strong>gardening, painting, and travelling</strong>. They give me a chance to slow down, notice details, and come back to coding with a fresh perspective.
          </p>
        </div>

        {/* Core Strengths — four cards in one row */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {highlights.map((item) => (
            <div
              key={item.title}
              className="p-4 rounded-xl bg-white border border-gray-200/80 shadow-xs flex items-start gap-3"
            >
              <HiOutlineCheckCircle className="text-xl text-blue-600 shrink-0 mt-0.5" />
              <div>
                <h4 className="text-sm font-bold text-gray-900">{item.title}</h4>
                <p className="text-xs text-gray-500 mt-1 leading-normal">{item.desc}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Profile Card centered with side highlights, CTA Buttons below in one row */}
        <div className="pt-2">
          <div className="relative mx-auto max-w-6xl">
            {/* Left side feature cards (desktop only) */}
            <div className="pointer-events-none absolute left-0 top-1/2 hidden w-56 -translate-y-1/2 flex-col gap-4 xl:flex">
              <div className="bg-white rounded-2xl border border-gray-200/80 shadow-sm p-4 flex items-start gap-3">
                <div className="w-9 h-9 rounded-lg bg-blue-50 text-blue-600 flex items-center justify-center shrink-0">
                  <FaLaptopCode />
                </div>
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-wider text-gray-400">Frontend</p>
                  <p className="text-sm font-bold text-gray-800">Next.js &amp; React</p>
                </div>
              </div>
              <div className="bg-white rounded-2xl border border-gray-200/80 shadow-sm p-4 flex items-start gap-3">
                <div className="w-9 h-9 rounded-lg bg-indigo-50 text-indigo-600 flex items-center justify-center shrink-0">
                  <HiOutlineCheckCircle />
                </div>
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-wider text-gray-400">Backend</p>
                  <p className="text-sm font-bold text-gray-800">Node.js &amp; MongoDB</p>
                </div>
              </div>
            </div>

            {/* Right side feature cards (desktop only) */}
            <div className="pointer-events-none absolute right-0 top-1/2 hidden w-56 -translate-y-1/2 flex-col gap-4 xl:flex">
              <div className="bg-white rounded-2xl border border-gray-200/80 shadow-sm p-4 flex items-start gap-3">
                <div className="w-9 h-9 rounded-lg bg-amber-50 text-amber-600 flex items-center justify-center shrink-0">
                  <HiOutlineSparkles />
                </div>
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-wider text-gray-400">Currently Learning</p>
                  <p className="text-sm font-bold text-gray-800">Mongoose · Postman · Docker</p>
                </div>
              </div>
              <div className="bg-white rounded-2xl border border-gray-200/80 shadow-sm p-4 flex items-start gap-3">
                <div className="w-9 h-9 rounded-lg bg-emerald-50 text-emerald-600 flex items-center justify-center shrink-0">
                  <HiOutlineBriefcase />
                </div>
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-wider text-gray-400">Available For</p>
                  <p className="text-sm font-bold text-gray-800">Remote Internship / Junior Roles</p>
                </div>
              </div>
            </div>

            {/* Profile Card */}
            <div className="relative z-10 w-full max-w-xl mx-auto bg-white rounded-2xl border border-gray-200/90 p-6 sm:p-8 shadow-sm">
              {/* Ambient Accent Glow */}
              <div className="w-24 h-24 bg-blue-500/10 rounded-full blur-2xl absolute -top-4 -right-4 -z-10"></div>

              <div className="flex items-center gap-4 mb-6 pb-6 border-b border-gray-100">
                <div className="w-16 h-16 rounded-full bg-gradient-to-tr from-blue-600 to-indigo-600 flex items-center justify-center text-white shadow-md shadow-blue-500/20 shrink-0">
                  <img
                    src={heroImg}
                    alt="Nishat Tasnim Tonni"
                    className="w-16 h-16 object-cover object-[center_20%] rounded-full"
                  />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-gray-900">Nishat Tasnim Tonni</h3>
                  <p className="text-sm font-medium text-blue-600">Full-Stack Developer</p>
                  <div className="flex items-center gap-1.5 text-xs text-gray-500 mt-1">
                    <HiOutlineLocationMarker className="text-gray-400" />
                    <span>Dhaka, Bangladesh</span>
                  </div>
                </div>
              </div>

              {/* Quick Specs List */}
              <div className="space-y-3 text-sm text-gray-600">
                <div className="flex items-center justify-between py-1.5 border-b border-gray-50">
                  <span className="flex items-center gap-2 text-gray-500">
                    <HiOutlineBriefcase className="text-blue-600" /> Availability:
                  </span>
                  <span className="font-semibold text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded text-xs">
                    Immediate Joining
                  </span>
                </div>
                <div className="flex items-center justify-between py-1.5 border-b border-gray-50">
                  <span className="flex items-center gap-2 text-gray-500">
                    <FaLaptopCode className="text-blue-600" /> Primary Focus:
                  </span>
                  <span className="font-semibold text-gray-800">Next.js, Node.js &amp; MongoDB</span>
                </div>
                <div className="flex items-center justify-between py-1.5 border-b border-gray-50">
                  <span className="flex items-center gap-2 text-gray-500">
                    <HiOutlineMail className="text-blue-600" /> Communication:
                  </span>
                  <span className="font-semibold text-gray-800">English, Bengali, Hindi &amp; Urdu</span>
                </div>
              </div>

              {/* Micro Stats (count up from 0 when scrolled into view) */}
              <div className="grid grid-cols-3 gap-3 pt-6 mt-6 border-t border-gray-100 text-center">
                <div className="p-2.5 bg-gray-50 rounded-xl">
                  <CountUp
                    value={6}
                    className="block text-2xl font-black text-blue-600"
                  />
                  <span className="text-[11px] text-gray-500 font-medium">Demo Projects</span>
                </div>
                <div className="p-2.5 bg-gray-50 rounded-xl">
                  <CountUp
                    value={500}
                    suffix="+"
                    className="block text-2xl font-black text-indigo-600"
                  />
                  <span className="text-[11px] text-gray-500 font-medium">Coding Hours</span>
                </div>
                <div className="p-2.5 bg-gray-50 rounded-xl">
                  <CountUp
                    value={100}
                    suffix="%"
                    className="block text-2xl font-black text-emerald-600"
                  />
                  <span className="text-[11px] text-gray-500 font-medium">Commitment</span>
                </div>
              </div>
            </div>
          </div>

          {/* CTA Buttons below the card in one row */}
          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <Link
              to="/resume"
              className="inline-flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-xl font-semibold shadow-md shadow-blue-500/20 transition-all duration-300"
            >
              <HiOutlineSparkles className="text-lg" />
              <span>Inspect Full Resume</span>
            </Link>

            <a
              href="#contact"
              className="inline-flex items-center gap-2 bg-white text-gray-700 border border-gray-300 hover:border-blue-500 hover:text-blue-600 px-6 py-3 rounded-xl font-semibold shadow-xs transition-all duration-300"
            >
              <FaRocket className="text-sm" />
              <span>Let's Work Together</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutMe;
