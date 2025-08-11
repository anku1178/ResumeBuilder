import { forwardRef } from "react";
import { professionConfigs } from "../data/professionConfig"

const ResumePreview = forwardRef(({ data, template, profession }, ref) => {
  const { personalInfo, education, experience, skills, projects, certifications, publications } = data
  const config = profession ? professionConfigs[profession] : null

  const formatDate = (dateString) => {
    if (!dateString) return ""
    const date = new Date(dateString)
    return date.toLocaleDateString("en-US", { month: "short", year: "numeric" })
  }

  const ModernTemplate = () => (
    <div className="bg-white p-8 shadow-2xl rounded-xl max-w-2xl mx-auto" ref={ref}>
      {/* Header */}
      <div className="border-b-4 border-gradient-to-r from-blue-600 to-purple-600 pb-6 mb-6">
        <h1 className="text-4xl font-bold text-gray-900 mb-3">{personalInfo.fullName || "Your Name"}</h1>
        <div className="flex flex-wrap gap-4 text-sm text-gray-600">
          {personalInfo.email && (
            <div className="flex items-center gap-2">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M3 8l7.89 4.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                />
              </svg>
              <span>{personalInfo.email}</span>
            </div>
          )}
          {personalInfo.phone && (
            <div className="flex items-center gap-2">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
                />
              </svg>
              <span>{personalInfo.phone}</span>
            </div>
          )}
          {personalInfo.location && (
            <div className="flex items-center gap-2">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
                />
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
                />
              </svg>
              <span>{personalInfo.location}</span>
            </div>
          )}
        </div>
      </div>

      {/* Summary */}
      {personalInfo.summary && (
        <div className="mb-6">
          <h2 className="text-xl font-bold text-gray-900 mb-3 border-b-2 border-blue-600 pb-1">PROFESSIONAL SUMMARY</h2>
          <p className="text-gray-700 leading-relaxed">{personalInfo.summary}</p>
        </div>
      )}

      {/* Experience */}
      {experience.length > 0 && experience[0].company && (
        <div className="mb-6">
          <h2 className="text-xl font-bold text-gray-900 mb-3 border-b-2 border-blue-600 pb-1">EXPERIENCE</h2>
          {experience.map((exp, index) => (
            <div key={index} className="mb-4">
              <div className="flex justify-between items-start mb-2">
                <div>
                  <h3 className="font-bold text-lg text-gray-900">{exp.position}</h3>
                  <p className="text-blue-600 font-semibold">{exp.company}</p>
                </div>
                <div className="text-sm text-gray-600 text-right">
                  <div>
                    {formatDate(exp.startDate)} - {exp.current ? "Present" : formatDate(exp.endDate)}
                  </div>
                  {exp.location && <div>{exp.location}</div>}
                </div>
              </div>
              {exp.description && <div className="text-sm text-gray-700 whitespace-pre-line">{exp.description}</div>}
            </div>
          ))}
        </div>
      )}

      {/* Education */}
      {education.length > 0 && education[0].school && (
        <div className="mb-6">
          <h2 className="text-xl font-bold text-gray-900 mb-3 border-b-2 border-blue-600 pb-1">EDUCATION</h2>
          {education.map((edu, index) => (
            <div key={index} className="mb-3">
              <div className="flex justify-between items-start">
                <div>
                  <h3 className="font-bold text-gray-900">{edu.degree}</h3>
                  <p className="text-blue-600 font-semibold">{edu.school}</p>
                  {edu.field && <p className="text-sm text-gray-600">{edu.field}</p>}
                </div>
                <div className="text-sm text-gray-600 text-right">
                  <div>
                    {formatDate(edu.startDate)} - {formatDate(edu.endDate)}
                  </div>
                  {edu.gpa && <div>GPA: {edu.gpa}</div>}
                </div>
              </div>
              {edu.description && (
                <div className="text-sm text-gray-700 whitespace-pre-line mt-2">{edu.description}</div>
              )}
            </div>
          ))}
        </div>
      )}

      {/* Skills */}
      {skills.length > 0 && (
        <div className="mb-6">
          <h2 className="text-xl font-bold text-gray-900 mb-3 border-b-2 border-blue-600 pb-1">SKILLS</h2>
          <div className="flex flex-wrap gap-2">
            {skills.map((skill, index) => (
              <span
                key={index}
                className="bg-gradient-to-r from-blue-100 to-purple-100 text-blue-800 px-3 py-1 rounded-full text-sm font-medium"
              >
                {skill}
              </span>
            ))}
          </div>
        </div>
      )}

      {/* Projects */}
      {projects.length > 0 && projects[0].name && (
        <div className="mb-6">
          <h2 className="text-xl font-bold text-gray-900 mb-3 border-b-2 border-blue-600 pb-1">PROJECTS</h2>
          {projects.map((project, index) => (
            <div key={index} className="mb-4">
              <h3 className="font-bold text-gray-900">{project.name}</h3>
              {project.technologies && <p className="text-sm text-blue-600 mb-1 font-medium">{project.technologies}</p>}
              {project.description && <p className="text-sm text-gray-700 mb-2">{project.description}</p>}
              <div className="flex gap-4 text-sm">
                {project.link && (
                  <a href={project.link} className="text-blue-600 hover:underline font-medium">
                    Live Demo →
                  </a>
                )}
                {project.github && (
                  <a href={project.github} className="text-blue-600 hover:underline font-medium">
                    GitHub →
                  </a>
                )}
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Certifications */}
      {certifications.length > 0 && certifications[0].name && (
        <div className="mb-6">
          <h2 className="text-xl font-bold text-gray-900 mb-3 border-b-2 border-blue-600 pb-1">CERTIFICATIONS</h2>
          {certifications.map((cert, index) => (
            <div key={index} className="mb-3">
              <div className="flex justify-between items-start">
                <div>
                  <h3 className="font-bold text-gray-900">{cert.name}</h3>
                  <p className="text-blue-600 font-semibold">{cert.issuer}</p>
                </div>
                {cert.date && <div className="text-sm text-gray-600">{formatDate(cert.date)}</div>}
              </div>
              {cert.description && <p className="text-sm text-gray-700 mt-1">{cert.description}</p>}
            </div>
          ))}
        </div>
      )}
    </div>
  )

  const ClassicTemplate = () => (
    <div className="bg-white p-8 shadow-2xl rounded-xl max-w-2xl mx-auto" ref={ref}>
      {/* Header */}
      <div className="text-center border-b-2 border-gray-800 pb-6 mb-6">
        <h1 className="text-4xl font-bold text-gray-900 mb-4">{personalInfo.fullName || "Your Name"}</h1>
        <div className="text-sm text-gray-600 space-y-1">
          {personalInfo.email && <div>{personalInfo.email}</div>}
          {personalInfo.phone && <div>{personalInfo.phone}</div>}
          {personalInfo.location && <div>{personalInfo.location}</div>}
        </div>
      </div>

      {/* Summary */}
      {personalInfo.summary && (
        <div className="mb-6">
          <h2 className="text-lg font-bold text-gray-900 mb-4 text-center uppercase tracking-wide border-b border-gray-400 pb-2">
            Professional Summary
          </h2>
          <p className="text-gray-700 leading-relaxed text-center">{personalInfo.summary}</p>
        </div>
      )}

      {/* Experience */}
      {experience.length > 0 && experience[0].company && (
        <div className="mb-6">
          <h2 className="text-lg font-bold text-gray-900 mb-4 text-center uppercase tracking-wide border-b border-gray-400 pb-2">
            Professional Experience
          </h2>
          {experience.map((exp, index) => (
            <div key={index} className="mb-4 text-center">
              <h3 className="font-bold text-gray-900 text-lg">{exp.position}</h3>
              <p className="font-semibold text-gray-700">{exp.company}</p>
              <p className="text-sm text-gray-600 mb-2">
                {formatDate(exp.startDate)} - {exp.current ? "Present" : formatDate(exp.endDate)}
                {exp.location && ` | ${exp.location}`}
              </p>
              {exp.description && <div className="text-sm text-gray-700 whitespace-pre-line">{exp.description}</div>}
            </div>
          ))}
        </div>
      )}

      {/* Education */}
      {education.length > 0 && education[0].school && (
        <div className="mb-6">
          <h2 className="text-lg font-bold text-gray-900 mb-4 text-center uppercase tracking-wide border-b border-gray-400 pb-2">
            Education
          </h2>
          {education.map((edu, index) => (
            <div key={index} className="mb-3 text-center">
              <h3 className="font-bold text-gray-900">{edu.degree}</h3>
              <p className="font-semibold text-gray-700">{edu.school}</p>
              {edu.field && <p className="text-sm text-gray-600">{edu.field}</p>}
              <p className="text-sm text-gray-600">
                {formatDate(edu.startDate)} - {formatDate(edu.endDate)}
                {edu.gpa && ` | GPA: ${edu.gpa}`}
              </p>
            </div>
          ))}
        </div>
      )}

      {/* Skills */}
      {skills.length > 0 && (
        <div className="mb-6">
          <h2 className="text-lg font-bold text-gray-900 mb-4 text-center uppercase tracking-wide border-b border-gray-400 pb-2">
            Skills
          </h2>
          <div className="text-center">
            <p className="text-sm text-gray-700">{skills.join(" • ")}</p>
          </div>
        </div>
      )}
    </div>
  )

  const MinimalistTemplate = () => (
    <div className="bg-white p-8 shadow-2xl rounded-xl max-w-2xl mx-auto" ref={ref}>
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-4xl font-light text-gray-900 mb-3">{personalInfo.fullName || "Your Name"}</h1>
        <div className="text-sm text-gray-500 space-x-3">
          {personalInfo.email && <span>{personalInfo.email}</span>}
          {personalInfo.phone && <span>•</span>}
          {personalInfo.phone && <span>{personalInfo.phone}</span>}
          {personalInfo.location && <span>•</span>}
          {personalInfo.location && <span>{personalInfo.location}</span>}
        </div>
      </div>

      {/* Summary */}
      {personalInfo.summary && (
        <div className="mb-8">
          <h2 className="text-sm font-medium text-gray-900 mb-4 uppercase tracking-widest">Summary</h2>
          <p className="text-gray-700 leading-relaxed">{personalInfo.summary}</p>
        </div>
      )}

      {/* Experience */}
      {experience.length > 0 && experience[0].company && (
        <div className="mb-8">
          <h2 className="text-sm font-medium text-gray-900 mb-4 uppercase tracking-widest">Experience</h2>
          {experience.map((exp, index) => (
            <div key={index} className="mb-6">
              <div className="flex justify-between items-baseline mb-1">
                <h3 className="font-medium text-gray-900">{exp.position}</h3>
                <span className="text-xs text-gray-500">
                  {formatDate(exp.startDate)} - {exp.current ? "Present" : formatDate(exp.endDate)}
                </span>
              </div>
              <p className="text-sm text-gray-600 mb-2">{exp.company}</p>
              {exp.description && <div className="text-sm text-gray-700 whitespace-pre-line">{exp.description}</div>}
            </div>
          ))}
        </div>
      )}

      {/* Education */}
      {education.length > 0 && education[0].school && (
        <div className="mb-8">
          <h2 className="text-sm font-medium text-gray-900 mb-4 uppercase tracking-widest">Education</h2>
          {education.map((edu, index) => (
            <div key={index} className="mb-4">
              <div className="flex justify-between items-baseline">
                <div>
                  <h3 className="font-medium text-gray-900">{edu.degree}</h3>
                  <p className="text-sm text-gray-600">{edu.school}</p>
                </div>
                <span className="text-xs text-gray-500">
                  {formatDate(edu.startDate)} - {formatDate(edu.endDate)}
                </span>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Skills */}
      {skills.length > 0 && (
        <div className="mb-8">
          <h2 className="text-sm font-medium text-gray-900 mb-4 uppercase tracking-widest">Skills</h2>
          <p className="text-sm text-gray-700">{skills.join(", ")}</p>
        </div>
      )}
    </div>
  )

  const renderTemplate = () => {
    switch (template) {
      case "classic":
        return <ClassicTemplate />
      case "minimalist":
        return <MinimalistTemplate />
      default:
        return <ModernTemplate />
    }
  }

  return (
    <div className="bg-gray-50 p-6 rounded-xl">
      <div className="mb-6 text-center">
        <h3 className="text-xl font-bold text-gray-900 mb-2">Live Preview</h3>
        <p className="text-sm text-gray-600">Your resume updates in real-time</p>
      </div>
      <div className="transform scale-75 origin-top">{renderTemplate()}</div>
    </div>
  )
})

export default ResumePreview
