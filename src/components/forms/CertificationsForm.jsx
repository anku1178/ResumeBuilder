"use client"

import { useState } from "react"
import { professionConfigs } from "../../data/professionConfig"

const CertificationsForm = ({ data, updateData, onNext, onPrev, isLastStep, profession }) => {
  const config = professionConfigs[profession] || professionConfigs.developer
  const sectionLabel = config.sections.certifications?.label || "Certifications"

  const [certificationsList, setCertificationsList] = useState(
    data.certifications.length > 0
      ? data.certifications
      : [
          {
            name: "",
            issuer: "",
            date: "",
            link: "",
            description: "",
          },
        ],
  )

  const addCertification = () => {
    const newCertification = {
      name: "",
      issuer: "",
      date: "",
      link: "",
      description: "",
    }
    setCertificationsList([...certificationsList, newCertification])
  }

  const removeCertification = (index) => {
    if (certificationsList.length > 1) {
      setCertificationsList(certificationsList.filter((_, i) => i !== index))
    }
  }

  const updateCertification = (index, field, value) => {
    const updated = certificationsList.map((cert, i) => (i === index ? { ...cert, [field]: value } : cert))
    setCertificationsList(updated)
    updateData("certifications", updated)
  }

  const handleNext = () => {
    updateData("certifications", certificationsList)
    if (onNext) onNext()
  }

  return (
    <div className="space-y-8">
      <div className="text-center">
        <h2 className="text-3xl font-bold text-gray-900 mb-3">{sectionLabel}</h2>
        <p className="text-gray-600">Add your professional certifications and achievements</p>
        <div className="inline-flex items-center space-x-2 mt-2 px-4 py-2 bg-blue-50 rounded-full">
          <span className="text-2xl">{config.icon}</span>
          <span className="text-sm font-medium text-blue-800">{config.name}</span>
        </div>
      </div>

      <div className="space-y-6">
        {certificationsList.map((certification, index) => (
          <div
            key={index}
            className="border-2 border-gray-100 rounded-xl p-6 relative bg-gray-50 hover:bg-white transition-colors duration-300"
          >
            {certificationsList.length > 1 && (
              <button
                onClick={() => removeCertification(index)}
                className="absolute top-4 right-4 text-red-500 hover:text-red-700 transition-colors p-2 hover:bg-red-50 rounded-lg"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"
                  />
                </svg>
              </button>
            )}

            <div className="space-y-4">
              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Certification/Achievement Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={certification.name}
                    onChange={(e) => updateCertification(index, "name", e.target.value)}
                    className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200"
                    placeholder="AWS Certified Solutions Architect"
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Issuing Organization *</label>
                  <input
                    type="text"
                    required
                    value={certification.issuer}
                    onChange={(e) => updateCertification(index, "issuer", e.target.value)}
                    className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200"
                    placeholder="Amazon Web Services"
                  />
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Date Obtained</label>
                  <input
                    type="month"
                    value={certification.date}
                    onChange={(e) => updateCertification(index, "date", e.target.value)}
                    className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200"
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Verification Link</label>
                  <input
                    type="url"
                    value={certification.link}
                    onChange={(e) => updateCertification(index, "link", e.target.value)}
                    className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200"
                    placeholder="https://verify.certification.com"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Description (Optional)</label>
                <textarea
                  value={certification.description}
                  onChange={(e) => updateCertification(index, "description", e.target.value)}
                  rows={2}
                  className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200"
                  placeholder="Brief description of the certification or achievement..."
                />
              </div>
            </div>
          </div>
        ))}

        <button
          onClick={addCertification}
          className="w-full border-2 border-dashed border-blue-300 rounded-xl p-8 text-blue-600 hover:border-blue-500 hover:bg-blue-50 transition-all duration-300 flex items-center justify-center space-x-3 group"
        >
          <svg
            className="w-6 h-6 group-hover:scale-110 transition-transform duration-300"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
          </svg>
          <span className="font-semibold">Add Another Certification</span>
        </button>
      </div>

      <div className="flex justify-between pt-6">
        <button
          onClick={onPrev}
          className="flex items-center space-x-2 text-gray-600 hover:text-gray-800 transition-colors px-6 py-3 rounded-lg hover:bg-gray-100"
        >
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
          <span>Previous</span>
        </button>
        <button
          onClick={handleNext}
          className="flex items-center space-x-3 bg-gradient-to-r from-green-600 to-blue-600 text-white px-8 py-3 rounded-lg hover:from-green-700 hover:to-blue-700 transition-all duration-300 transform hover:scale-105 shadow-lg font-semibold"
        >
          <span>{isLastStep ? "Complete Resume" : "Next Step"}</span>
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
          </svg>
        </button>
      </div>
    </div>
  )
}

export default CertificationsForm
