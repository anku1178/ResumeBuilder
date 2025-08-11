"use client"

import { useState, forwardRef } from "react";
import { professionConfigs } from "../data/professionConfig"
import TemplateSelector from "./TemplateSelector"

const EditablePreview = forwardRef(({ data, updateData, template, onTemplateSelect, profession, onBack, onDownload }, ref) => {
  const [editingSection, setEditingSection] = useState(null)
  const [editingIndex, setEditingIndex] = useState(null)
  const [tempData, setTempData] = useState({})

  const config = profession ? professionConfigs[profession] : null

  const formatDate = (dateString) => {
    if (!dateString) return ""
    const date = new Date(dateString)
    return date.toLocaleDateString("en-US", { month: "short", year: "numeric" })
  }

  const startEditing = (section, index = null) => {
    setEditingSection(section)
    setEditingIndex(index)
    if (index !== null) {
      setTempData({ ...data[section][index] })
    } else {
      setTempData({ ...data[section] })
    }
  }

  const saveEdit = () => {
    if (editingIndex !== null) {
      const updatedArray = [...data[editingSection]]
      updatedArray[editingIndex] = tempData
      updateData(editingSection, updatedArray)
    } else {
      updateData(editingSection, tempData)
    }
    setEditingSection(null)
    setEditingIndex(null)
    setTempData({})
  }

  const cancelEdit = () => {
    setEditingSection(null)
    setEditingIndex(null)
    setTempData({})
  }

  const EditableField = ({ value, onChange, multiline = false, placeholder = "" }) => {
    if (multiline) {
      return (
        <textarea
          value={value || ""}
          onChange={(e) => onChange(e.target.value)}
          className="w-full p-2 border border-blue-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none"
          rows={3}
          placeholder={placeholder}
        />
      )
    }
    return (
      <input
        type="text"
        value={value || ""}
        onChange={(e) => onChange(e.target.value)}
        className="w-full p-2 border border-blue-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
        placeholder={placeholder}
      />
    )
  }

  const EditableSection = ({ section, title, children }) => {
    const isEditing = editingSection === section && editingIndex === null

    return (
      <div className="mb-6 group">
        <div className="flex items-center justify-between mb-3">
          <h2 className="text-xl font-bold text-gray-900 border-b-2 border-blue-600 pb-1">{title}</h2>
          {!isEditing && (
            <button
              onClick={() => startEditing(section)}
              className="opacity-0 group-hover:opacity-100 text-blue-600 hover:text-blue-800 transition-all p-1"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"
                />
              </svg>
            </button>
          )}
        </div>
        {children}
        {isEditing && (
          <div className="flex space-x-2 mt-3">
            <button onClick={saveEdit} className="px-3 py-1 bg-green-600 text-white rounded text-sm hover:bg-green-700">
              Save
            </button>
            <button onClick={cancelEdit} className="px-3 py-1 bg-gray-400 text-white rounded text-sm hover:bg-gray-500">
              Cancel
            </button>
          </div>
        )}
      </div>
    )
  }

  const EditableItem = ({ section, index, children }) => {
    const isEditing = editingSection === section && editingIndex === index

    return (
      <div className="mb-4 group relative">
        {!isEditing && (
          <button
            onClick={() => startEditing(section, index)}
            className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 text-blue-600 hover:text-blue-800 transition-all p-1"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"
              />
            </svg>
          </button>
        )}
        {children}
        {isEditing && (
          <div className="flex space-x-2 mt-3">
            <button onClick={saveEdit} className="px-3 py-1 bg-green-600 text-white rounded text-sm hover:bg-green-700">
              Save
            </button>
            <button onClick={cancelEdit} className="px-3 py-1 bg-gray-400 text-white rounded text-sm hover:bg-gray-500">
              Cancel
            </button>
          </div>
        )}
      </div>
    )
  }

  const ModernTemplate = () => (
    <div className="bg-white p-8 shadow-2xl rounded-xl max-w-2xl mx-auto" ref={ref}>
      {/* Header */}
      <EditableSection section="personalInfo" title="HEADER">
        {editingSection === "personalInfo" && editingIndex === null ? (
          <div className="space-y-4">
            <EditableField
              value={tempData.fullName}
              onChange={(value) => setTempData({ ...tempData, fullName: value })}
              placeholder="Full Name"
            />
            <EditableField
              value={tempData.email}
              onChange={(value) => setTempData({ ...tempData, email: value })}
              placeholder="Email"
            />
            <EditableField
              value={tempData.phone}
              onChange={(value) => setTempData({ ...tempData, phone: value })}
              placeholder="Phone"
            />
            <EditableField
              value={tempData.location}
              onChange={(value) => setTempData({ ...tempData, location: value })}
              placeholder="Location"
            />
            <EditableField
              value={tempData.summary}
              onChange={(value) => setTempData({ ...tempData, summary: value })}
              multiline
              placeholder="Professional Summary"
            />
          </div>
        ) : (
          <div className="border-b-4 border-gradient-to-r from-blue-600 to-purple-600 pb-6 mb-6">
            <h1 className="text-4xl font-bold text-gray-900 mb-3">{data.personalInfo.fullName || "Your Name"}</h1>
            <div className="flex flex-wrap gap-4 text-sm text-gray-600">
              {data.personalInfo.email && (
                <div className="flex items-center gap-2">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M3 8l7.89 4.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                    />
                  </svg>
                  <span>{data.personalInfo.email}</span>
                </div>
              )}
              {data.personalInfo.phone && (
                <div className="flex items-center gap-2">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
                    />
                  </svg>
                  <span>{data.personalInfo.phone}</span>
                </div>
              )}
              {data.personalInfo.location && (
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
                  <span>{data.personalInfo.location}</span>
                </div>
              )}
            </div>
            {data.personalInfo.summary && (
              <div className="mt-4">
                <p className="text-gray-700 leading-relaxed">{data.personalInfo.summary}</p>
              </div>
            )}
          </div>
        )}
      </EditableSection>

      {/* Experience */}
      {data.experience.length > 0 && data.experience[0].company && (
        <EditableSection section="experience" title="EXPERIENCE">
          {data.experience.map((exp, index) => (
            <EditableItem key={index} section="experience" index={index}>
              {editingSection === "experience" && editingIndex === index ? (
                <div className="space-y-3">
                  <EditableField
                    value={tempData.position}
                    onChange={(value) => setTempData({ ...tempData, position: value })}
                    placeholder="Position"
                  />
                  <EditableField
                    value={tempData.company}
                    onChange={(value) => setTempData({ ...tempData, company: value })}
                    placeholder="Company"
                  />
                  <EditableField
                    value={tempData.location}
                    onChange={(value) => setTempData({ ...tempData, location: value })}
                    placeholder="Location"
                  />
                  <EditableField
                    value={tempData.description}
                    onChange={(value) => setTempData({ ...tempData, description: value })}
                    multiline
                    placeholder="Description"
                  />
                </div>
              ) : (
                <div>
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
                  {exp.description && (
                    <div className="text-sm text-gray-700 whitespace-pre-line">{exp.description}</div>
                  )}
                </div>
              )}
            </EditableItem>
          ))}
        </EditableSection>
      )}

      {/* Education */}
      {data.education.length > 0 && data.education[0].school && (
        <EditableSection section="education" title="EDUCATION">
          {data.education.map((edu, index) => (
            <EditableItem key={index} section="education" index={index}>
              {editingSection === "education" && editingIndex === index ? (
                <div className="space-y-3">
                  <EditableField
                    value={tempData.degree}
                    onChange={(value) => setTempData({ ...tempData, degree: value })}
                    placeholder="Degree"
                  />
                  <EditableField
                    value={tempData.school}
                    onChange={(value) => setTempData({ ...tempData, school: value })}
                    placeholder="School"
                  />
                  <EditableField
                    value={tempData.field}
                    onChange={(value) => setTempData({ ...tempData, field: value })}
                    placeholder="Field of Study"
                  />
                </div>
              ) : (
                <div className="mb-3">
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
                </div>
              )}
            </EditableItem>
          ))}
        </EditableSection>
      )}

      {/* Skills */}
      {data.skills.length > 0 && (
        <EditableSection section="skills" title="SKILLS">
          {editingSection === "skills" && editingIndex === null ? (
            <EditableField
              value={tempData.join ? tempData.join(", ") : ""}
              onChange={(value) =>
                setTempData(
                  value
                    .split(",")
                    .map((s) => s.trim())
                    .filter((s) => s),
                )
              }
              placeholder="Skill 1, Skill 2, Skill 3..."
            />
          ) : (
            <div className="flex flex-wrap gap-2">
              {data.skills.map((skill, index) => (
                <span
                  key={index}
                  className="bg-gradient-to-r from-blue-100 to-purple-100 text-blue-800 px-3 py-1 rounded-full text-sm font-medium"
                >
                  {skill}
                </span>
              ))}
            </div>
          )}
        </EditableSection>
      )}

      {/* Projects */}
      {data.projects.length > 0 && data.projects[0].name && (
        <EditableSection section="projects" title="PROJECTS">
          {data.projects.map((project, index) => (
            <EditableItem key={index} section="projects" index={index}>
              {editingSection === "projects" && editingIndex === index ? (
                <div className="space-y-3">
                  <EditableField
                    value={tempData.name}
                    onChange={(value) => setTempData({ ...tempData, name: value })}
                    placeholder="Project Name"
                  />
                  <EditableField
                    value={tempData.technologies}
                    onChange={(value) => setTempData({ ...tempData, technologies: value })}
                    placeholder="Technologies"
                  />
                  <EditableField
                    value={tempData.description}
                    onChange={(value) => setTempData({ ...tempData, description: value })}
                    multiline
                    placeholder="Description"
                  />
                </div>
              ) : (
                <div className="mb-4">
                  <h3 className="font-bold text-gray-900">{project.name}</h3>
                  {project.technologies && (
                    <p className="text-sm text-blue-600 mb-1 font-medium">{project.technologies}</p>
                  )}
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
              )}
            </EditableItem>
          ))}
        </EditableSection>
      )}

      {/* Certifications */}
      {data.certifications.length > 0 && data.certifications[0].name && (
        <EditableSection section="certifications" title="CERTIFICATIONS">
          {data.certifications.map((cert, index) => (
            <EditableItem key={index} section="certifications" index={index}>
              {editingSection === "certifications" && editingIndex === index ? (
                <div className="space-y-3">
                  <EditableField
                    value={tempData.name}
                    onChange={(value) => setTempData({ ...tempData, name: value })}
                    placeholder="Certification Name"
                  />
                  <EditableField
                    value={tempData.issuer}
                    onChange={(value) => setTempData({ ...tempData, issuer: value })}
                    placeholder="Issuing Organization"
                  />
                  <EditableField
                    value={tempData.description}
                    onChange={(value) => setTempData({ ...tempData, description: value })}
                    multiline
                    placeholder="Description"
                  />
                </div>
              ) : (
                <div className="mb-3">
                  <div className="flex justify-between items-start">
                    <div>
                      <h3 className="font-bold text-gray-900">{cert.name}</h3>
                      <p className="text-blue-600 font-semibold">{cert.issuer}</p>
                    </div>
                    {cert.date && <div className="text-sm text-gray-600">{formatDate(cert.date)}</div>}
                  </div>
                  {cert.description && <p className="text-sm text-gray-700 mt-1">{cert.description}</p>}
                </div>
              )}
            </EditableItem>
          ))}
        </EditableSection>
      )}
    </div>
  )

  const ClassicTemplate = () => (
    <div className="bg-white p-8 shadow-2xl rounded-xl max-w-2xl mx-auto font-serif" ref={ref}>
      {/* Header */}
      <EditableSection section="personalInfo" title="HEADER">
        {editingSection === "personalInfo" && editingIndex === null ? (
          <div className="space-y-4">
            <EditableField
              value={tempData.fullName}
              onChange={(value) => setTempData({ ...tempData, fullName: value })}
              placeholder="Full Name"
            />
            <EditableField
              value={tempData.email}
              onChange={(value) => setTempData({ ...tempData, email: value })}
              placeholder="Email"
            />
            <EditableField
              value={tempData.phone}
              onChange={(value) => setTempData({ ...tempData, phone: value })}
              placeholder="Phone"
            />
            <EditableField
              value={tempData.location}
              onChange={(value) => setTempData({ ...tempData, location: value })}
              placeholder="Location"
            />
            <EditableField
              value={tempData.summary}
              onChange={(value) => setTempData({ ...tempData, summary: value })}
              multiline
              placeholder="Professional Summary"
            />
          </div>
        ) : (
          <div className="text-center border-b-2 border-gray-300 pb-4 mb-4">
            <h1 className="text-3xl font-bold text-gray-800 mb-2">{data.personalInfo.fullName || "Your Name"}</h1>
            <div className="flex justify-center flex-wrap gap-4 text-sm text-gray-600">
              {data.personalInfo.email && <span>{data.personalInfo.email}</span>}
              {data.personalInfo.phone && <span>{data.personalInfo.phone}</span>}
              {data.personalInfo.location && <span>{data.personalInfo.location}</span>}
            </div>
            {data.personalInfo.summary && (
              <div className="mt-4">
                <p className="text-gray-700 leading-relaxed text-center">{data.personalInfo.summary}</p>
              </div>
            )}
          </div>
        )}
      </EditableSection>

      {/* Experience */}
      {data.experience.length > 0 && data.experience[0].company && (
        <EditableSection section="experience" title="EXPERIENCE">
          {data.experience.map((exp, index) => (
            <EditableItem key={index} section="experience" index={index}>
              {editingSection === "experience" && editingIndex === index ? (
                <div className="space-y-3">
                  <EditableField
                    value={tempData.position}
                    onChange={(value) => setTempData({ ...tempData, position: value })}
                    placeholder="Position"
                  />
                  <EditableField
                    value={tempData.company}
                    onChange={(value) => setTempData({ ...tempData, company: value })}
                    placeholder="Company"
                  />
                  <EditableField
                    value={tempData.location}
                    onChange={(value) => setTempData({ ...tempData, location: value })}
                    placeholder="Location"
                  />
                  <EditableField
                    value={tempData.description}
                    onChange={(value) => setTempData({ ...tempData, description: value })}
                    multiline
                    placeholder="Description"
                  />
                </div>
              ) : (
                <div>
                  <div className="flex justify-between items-start mb-2">
                    <div>
                      <h3 className="font-bold text-lg text-gray-800">{exp.position}</h3>
                      <p className="text-gray-600 font-semibold">{exp.company}</p>
                    </div>
                    <div className="text-sm text-gray-600 text-right">
                      <div>
                        {formatDate(exp.startDate)} - {exp.current ? "Present" : formatDate(exp.endDate)}
                      </div>
                      {exp.location && <div>{exp.location}</div>}
                    </div>
                  </div>
                  {exp.description && (
                    <div className="text-sm text-gray-700 whitespace-pre-line">{exp.description}</div>
                  )}
                </div>
              )}
            </EditableItem>
          ))}
        </EditableSection>
      )}

      {/* Education */}
      {data.education.length > 0 && data.education[0].school && (
        <EditableSection section="education" title="EDUCATION">
          {data.education.map((edu, index) => (
            <EditableItem key={index} section="education" index={index}>
              {editingSection === "education" && editingIndex === index ? (
                <div className="space-y-3">
                  <EditableField
                    value={tempData.degree}
                    onChange={(value) => setTempData({ ...tempData, degree: value })}
                    placeholder="Degree"
                  />
                  <EditableField
                    value={tempData.school}
                    onChange={(value) => setTempData({ ...tempData, school: value })}
                    placeholder="School"
                  />
                  <EditableField
                    value={tempData.field}
                    onChange={(value) => setTempData({ ...tempData, field: value })}
                    placeholder="Field of Study"
                  />
                </div>
              ) : (
                <div className="mb-3">
                  <div className="flex justify-between items-start">
                    <div>
                      <h3 className="font-bold text-gray-800">{edu.degree}</h3>
                      <p className="text-gray-600 font-semibold">{edu.school}</p>
                      {edu.field && <p className="text-sm text-gray-600">{edu.field}</p>}
                    </div>
                    <div className="text-sm text-gray-600 text-right">
                      <div>
                        {formatDate(edu.startDate)} - {formatDate(edu.endDate)}
                      </div>
                      {edu.gpa && <div>GPA: {edu.gpa}</div>}
                    </div>
                  </div>
                </div>
              )}
            </EditableItem>
          ))}
        </EditableSection>
      )}
          {/* Skills */}
      {data.skills.length > 0 && (
        <EditableSection section="skills" title="SKILLS">
          {editingSection === "skills" && editingIndex === null ? (
            <EditableField
              value={tempData.join ? tempData.join(", ") : ""}
              onChange={(value) =>
                setTempData(
                  value
                    .split(",")
                    .map((s) => s.trim())
                    .filter((s) => s),
                )
              }
              placeholder="Skill 1, Skill 2, Skill 3..."
            />
          ) : (
            <div className="flex flex-wrap gap-2">
              {data.skills.map((skill, index) => (
                <span
                  key={index}
                  className="bg-gray-200 text-gray-800 px-3 py-1 rounded-full text-sm font-medium"
                >
                  {skill}
                </span>
              ))}
            </div>
          )}
        </EditableSection>
      )}

      {/* Projects */}
      {data.projects.length > 0 && data.projects[0].name && (
        <EditableSection section="projects" title="PROJECTS">
          {data.projects.map((project, index) => (
            <EditableItem key={index} section="projects" index={index}>
              {editingSection === "projects" && editingIndex === index ? (
                <div className="space-y-3">
                  <EditableField
                    value={tempData.name}
                    onChange={(value) => setTempData({ ...tempData, name: value })}
                    placeholder="Project Name"
                  />
                  <EditableField
                    value={tempData.technologies}
                    onChange={(value) => setTempData({ ...tempData, technologies: value })}
                    placeholder="Technologies"
                  />
                  <EditableField
                    value={tempData.description}
                    onChange={(value) => setTempData({ ...tempData, description: value })}
                    multiline
                    placeholder="Description"
                  />
                </div>
              ) : (
                <div className="mb-4">
                  <h3 className="font-bold text-gray-800">{project.name}</h3>
                  {project.technologies && (
                    <p className="text-sm text-gray-600 mb-1 font-medium">{project.technologies}</p>
                  )}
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
              )}
            </EditableItem>
          ))}
        </EditableSection>
      )}
    </div>
  )

  const MinimalistTemplate = () => (
    <div className="bg-white p-8 shadow-2xl rounded-xl max-w-2xl mx-auto" ref={ref}>
      {/* Header */}
      <EditableSection section="personalInfo" title="">
        {editingSection === "personalInfo" && editingIndex === null ? (
          <div className="space-y-4">
            <EditableField
              value={tempData.fullName}
              onChange={(value) => setTempData({ ...tempData, fullName: value })}
              placeholder="Full Name"
            />
            <EditableField
              value={tempData.email}
              onChange={(value) => setTempData({ ...tempData, email: value })}
              placeholder="Email"
            />
            <EditableField
              value={tempData.phone}
              onChange={(value) => setTempData({ ...tempData, phone: value })}
              placeholder="Phone"
            />
            <EditableField
              value={tempData.location}
              onChange={(value) => setTempData({ ...tempData, location: value })}
              placeholder="Location"
            />
            <EditableField
              value={tempData.summary}
              onChange={(value) => setTempData({ ...tempData, summary: value })}
              multiline
              placeholder="Professional Summary"
            />
          </div>
        ) : (
          <div className="text-center pb-6 mb-6">
            <h1 className="text-2xl font-bold text-gray-900 mb-3">{data.personalInfo.fullName || "Your Name"}</h1>
            <div className="flex justify-center flex-wrap gap-4 text-xs text-gray-500">
              {data.personalInfo.email && <span>{data.personalInfo.email}</span>}
              {data.personalInfo.phone && <span>{data.personalInfo.phone}</span>}
              {data.personalInfo.location && <span>{data.personalInfo.location}</span>}
            </div>
            {data.personalInfo.summary && (
              <div className="mt-4">
                <p className="text-gray-700 leading-relaxed text-sm">{data.personalInfo.summary}</p>
              </div>
            )}
          </div>
        )}
      </EditableSection>

      {/* Experience */}
      {data.experience.length > 0 && data.experience[0].company && (
        <EditableSection section="experience" title="Experience">
          {data.experience.map((exp, index) => (
            <EditableItem key={index} section="experience" index={index}>
              {editingSection === "experience" && editingIndex === index ? (
                <div className="space-y-3">
                  <EditableField
                    value={tempData.position}
                    onChange={(value) => setTempData({ ...tempData, position: value })}
                    placeholder="Position"
                  />
                  <EditableField
                    value={tempData.company}
                    onChange={(value) => setTempData({ ...tempData, company: value })}
                    placeholder="Company"
                  />
                  <EditableField
                    value={tempData.location}
                    onChange={(value) => setTempData({ ...tempData, location: value })}
                    placeholder="Location"
                  />
                  <EditableField
                    value={tempData.description}
                    onChange={(value) => setTempData({ ...tempData, description: value })}
                    multiline
                    placeholder="Description"
                  />
                </div>
              ) : (
                <div>
                  <div className="flex justify-between items-start mb-2">
                    <div>
                      <h3 className="font-bold text-md text-gray-900">{exp.position}</h3>
                      <p className="text-gray-600 font-semibold text-sm">{exp.company}</p>
                    </div>
                    <div className="text-xs text-gray-600 text-right">
                      <div>
                        {formatDate(exp.startDate)} - {exp.current ? "Present" : formatDate(exp.endDate)}
                      </div>
                      {exp.location && <div>{exp.location}</div>}
                    </div>
                  </div>
                  {exp.description && (
                    <div className="text-xs text-gray-700 whitespace-pre-line">{exp.description}</div>
                  )}
                </div>
              )}
            </EditableItem>
          ))}
        </EditableSection>
      )}

      {/* Education */}
      {data.education.length > 0 && data.education[0].school && (
        <EditableSection section="education" title="Education">
          {data.education.map((edu, index) => (
            <EditableItem key={index} section="education" index={index}>
              {editingSection === "education" && editingIndex === index ? (
                <div className="space-y-3">
                  <EditableField
                    value={tempData.degree}
                    onChange={(value) => setTempData({ ...tempData, degree: value })}
                    placeholder="Degree"
                  />
                  <EditableField
                    value={tempData.school}
                    onChange={(value) => setTempData({ ...tempData, school: value })}
                    placeholder="School"
                  />
                  <EditableField
                    value={tempData.field}
                    onChange={(value) => setTempData({ ...tempData, field: value })}
                    placeholder="Field of Study"
                  />
                </div>
              ) : (
                <div className="mb-3">
                  <div className="flex justify-between items-start">
                    <div>
                      <h3 className="font-bold text-gray-900">{edu.degree}</h3>
                      <p className="text-gray-600 font-semibold">{edu.school}</p>
                      {edu.field && <p className="text-sm text-gray-600">{edu.field}</p>}
                    </div>
                    <div className="text-sm text-gray-600 text-right">
                      <div>
                        {formatDate(edu.startDate)} - {formatDate(edu.endDate)}
                      </div>
                      {edu.gpa && <div>GPA: {edu.gpa}</div>}
                    </div>
                  </div>
                </div>
              )}
            </EditableItem>
          ))}
        </EditableSection>
      )}

      {/* Skills */}
      {data.skills.length > 0 && (
        <EditableSection section="skills" title="Skills">
          {editingSection === "skills" && editingIndex === null ? (
            <EditableField
              value={tempData.join ? tempData.join(", ") : ""}
              onChange={(value) =>
                setTempData(
                  value
                    .split(",")
                    .map((s) => s.trim())
                    .filter((s) => s),
                )
              }
              placeholder="Skill 1, Skill 2, Skill 3..."
            />
          ) : (
            <div className="flex flex-wrap gap-2">
              {data.skills.map((skill, index) => (
                <span
                  key={index}
                  className="bg-gray-200 text-gray-800 px-3 py-1 rounded-full text-sm font-medium"
                >
                  {skill}
                </span>
              ))}
            </div>
          )}
        </EditableSection>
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
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b border-gray-200 px-6 py-4 sticky top-16 z-40">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <button
            onClick={onBack}
            className="flex items-center space-x-2 text-gray-600 hover:text-gray-800 transition-colors"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
            <span>Back to Editor</span>
          </button>

          <div className="flex items-center space-x-4">
            <div className="flex items-center space-x-2 px-4 py-2 bg-green-50 rounded-full">
              <span className="text-xl">{config?.icon}</span>
              <span className="text-sm font-medium text-green-800">Editable Preview</span>
            </div>

            <button
              onClick={onDownload}
              className="flex items-center space-x-2 bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition-all duration-300 transform hover:scale-105 shadow-lg"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
                />
              </svg>
              <span>Download PDF</span>
            </button>
          </div>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-6 py-8">
        <div className="mb-6 text-center">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Final Resume Preview</h1>
          <p className="text-gray-600">Click on any section to edit it directly</p>
        </div>

        <div className="mb-8">
          <TemplateSelector selectedTemplate={template} onTemplateSelect={onTemplateSelect} />
        </div>
        <div className="transform scale-90 origin-top">
          {renderTemplate()}
        </div>
      </div>
    </div>
  )
})

export default EditablePreview
