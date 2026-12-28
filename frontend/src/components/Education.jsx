import {
  HiOutlineAcademicCap,
  HiOutlineBookOpen,
  HiOutlineCalendar,
  HiOutlineLocationMarker,
} from "react-icons/hi";
import courseLogo from "../assets/programming-hero-logo.jpg";

const educationHistory = [
  {
    degree: "Secondary School Certificate (SSC) – Science",
    institution: "Cantonment Board Girls High School",
    location: "Cumilla, Bangladesh",
    period: "2017 – 2019",
    grade: "GPA: 5.00 / 5.00 (A+)",
    description:
      "Graduated secondary school with distinction in Science, establishing foundational curiosity for science and computing.",
    coursework: ["General Science", "Advanced Mathematics", "ICT"],
  },
  {
    degree: "Higher Secondary Certificate (HSC) – Science",
    institution: "Paruara Abdul Matin Khasru College",
    location: "Cumilla, Bangladesh",
    period: "2019 – 2021",
    grade: "GPA: 5.00 / 5.00 (A+)",
    description:
      "Completed higher secondary education with a major in Science, developing strong analytical thinking and mathematical problem-solving skills.",
    coursework: ["Physics", "Chemistry", "Biology", "Higher Mathematics", "ICT"],
  },
  {
    degree: "B.Sc. in Mathematics",
    institution: "Dhaka Central University",
    location: "Dhaka, Bangladesh",
    period: "2023 – 2027",
    grade: "CGPA: 3.67 / 4.00",
    description:
      "Studying mathematical theory and analytical methods, with a focus on core areas of pure and applied mathematics.",
    coursework: [
      "Linear Programming",
      "Numerical Analysis",
      "Real Analysis",
      "Complex Analysis",
      "Topology",
      "Abstract Algebra",
      "Advanced Calculus",
    ],
  },
];

const courses = [
  {
    title: "AI-Driven Full Stack Web Engineering with Programming Hero",
    year: "Batch 14",
    desc: "Full-stack web engineering program.",
  },
];

const Education = () => {
  return (
    <section id="education" className="py-24 px-6 md:px-12 max-w-7xl mx-auto">
      {/* Section Header */}
      <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-50 border border-blue-200/60 text-blue-700 text-xs font-semibold uppercase tracking-wider">
          <HiOutlineAcademicCap className="text-blue-600 text-sm" />
          <span>Academic Background</span>
        </div>

        <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-gray-900 tracking-tight">
          My <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-600">Education</span>
        </h2>

        <p className="text-base sm:text-lg text-gray-600">
          My educational journey and professional credentials that built my foundational computer science and engineering mindset.
        </p>
      </div>

      {/* Centered vertical stack: SSC → HSC → B.Sc. → AI-Driven Course → Continuous Learning */}
      <div className="max-w-3xl mx-auto space-y-6">
        {educationHistory.map((edu) => (
          <div
            key={edu.degree}
            className="w-full bg-white rounded-2xl border border-gray-200/90 p-6 sm:p-8 shadow-xs hover:shadow-md hover:border-blue-200 transition-all duration-300 relative overflow-hidden"
          >
            {/* Decorative left accent border */}
            <div className="absolute top-0 left-0 bottom-0 w-1.5 bg-gradient-to-b from-blue-600 to-indigo-600"></div>

            <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3 mb-3">
              <div>
                <h4 className="text-lg sm:text-xl font-bold text-gray-900">
                  {edu.degree}
                </h4>
                <p className="text-sm font-semibold text-blue-600 mt-0.5">
                  {edu.institution}
                </p>
                <div className="flex items-center gap-4 text-xs text-gray-500 mt-1">
                  <span className="flex items-center gap-1">
                    <HiOutlineCalendar className="text-gray-400" />
                    {edu.period}
                  </span>
                  <span className="flex items-center gap-1">
                    <HiOutlineLocationMarker className="text-gray-400" />
                    {edu.location}
                  </span>
                </div>
              </div>

              {edu.grade && (
                <span className="inline-block bg-blue-50 text-blue-700 border border-blue-200 text-xs font-bold px-3 py-1 rounded-full shrink-0">
                  {edu.grade}
                </span>
              )}
            </div>

            <p className="text-sm text-gray-600 leading-relaxed mb-4">
              {edu.description}
            </p>

            {/* Coursework list */}
            <div>
              <h5 className="text-xs font-bold uppercase tracking-wider text-gray-400 mb-2 flex items-center gap-1">
                <HiOutlineBookOpen className="text-blue-600 text-sm" />
                Key Courses Studied
              </h5>
              <div className="flex flex-wrap gap-1.5">
                {edu.coursework.map((course) => (
                  <span
                    key={course}
                    className="text-xs font-medium px-2.5 py-1 rounded-md bg-gray-50 text-gray-700 border border-gray-100"
                  >
                    {course}
                  </span>
                ))}
              </div>
            </div>
          </div>
        ))}

        {courses.map((cert) => (
          <div
            key={cert.title}
            className="w-full bg-white rounded-2xl border border-amber-200/80 p-6 sm:p-8 shadow-xs hover:border-amber-300 hover:shadow-md transition-all"
          >
            <div className="flex items-start justify-between gap-3">
              <img
                src={courseLogo}
                alt="AI-Driven Full Stack Web Engineering with Programming Hero logo"
                className="w-16 h-16 rounded-xl object-cover border border-amber-200/80 shadow-sm"
              />
              <span className="text-xs font-bold text-amber-700 bg-amber-50/80 border border-amber-200 px-2.5 py-1 rounded">
                {cert.year}
              </span>
            </div>

            <h4 className="font-bold text-gray-900 text-lg sm:text-xl mt-4">
              {cert.title}
            </h4>
            {cert.issuer && (
              <p className="text-sm font-semibold text-blue-600 mt-0.5">
                {cert.issuer}
              </p>
            )}
            <p className="text-sm text-gray-600 mt-2 leading-relaxed">
              {cert.desc}
            </p>
          </div>
        ))}

        {/* Continuous Learner Card */}
        <div className="w-full p-6 sm:p-8 rounded-2xl bg-gradient-to-br from-blue-600 to-indigo-700 text-white shadow-md">
          <h4 className="font-bold text-lg mb-1">Continuous Learner</h4>
          <p className="text-sm text-blue-100 leading-relaxed mb-4">
            Always sharpening my problem-solving abilities and keeping updated with modern web standards and React 19 innovations.
          </p>
          <span className="inline-block bg-white/20 backdrop-blur-xs text-white text-xs font-semibold px-3 py-1 rounded-full">
            Active Code Contributor
          </span>
        </div>
      </div>
    </section>
  );
};

export default Education;
