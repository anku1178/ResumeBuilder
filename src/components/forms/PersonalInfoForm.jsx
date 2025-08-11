"use client"

import { useState } from "react"
import { professionConfigs, socialMediaOptions } from "../../data/professionConfig"

const PersonalInfoForm = ({ data, updateData, onNext, isFirstStep, profession }) => {
  const config = professionConfigs[profession] || professionConfigs.other
  const customFields = config.sections.personalInfo.customFields || {}
  const defaultSocialMedia = config.sections.personalInfo.defaultSocialMedia || []

  // State for custom social media links
  const [customLinks, setCustomLinks] = useState(data.personalInfo.customLinks || [])
  const [showAddLink, setShowAddLink] = useState(false)
  const [newLinkPlatform, setNewLinkPlatform] = useState("")
  const [newLinkUrl, setNewLinkUrl] = useState("")

  const handleChange = (field, value) => {
    updateData("personalInfo", {
      ...data.personalInfo,
      [field]: value,
    })
  }

  const handleCustomLinksChange = (newCustomLinks) => {
    setCustomLinks(newCustomLinks)
    updateData("personalInfo", {
      ...data.personalInfo,
      customLinks: newCustomLinks,
    })
  }

  const addCustomLink = () => {
    if (newLinkPlatform && newLinkUrl) {
      const newLink = {
        id: Date.now(),
        platform: newLinkPlatform,
        url: newLinkUrl,
        icon: socialMediaOptions[newLinkPlatform]?.icon || "🔗",
      }
      const updatedLinks = [...customLinks, newLink]
      handleCustomLinksChange(updatedLinks)
      setNewLinkPlatform("")
      setNewLinkUrl("")
      setShowAddLink(false)
    }
  }

  const removeCustomLink = (linkId) => {
    const updatedLinks = customLinks.filter((link) => link.id !== linkId)
    handleCustomLinksChange(updatedLinks)
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    onNext()
  }

  return (
    <div className="space-y-8">
      <div className="text-center">
        <h2 className="text-3xl font-bold text-gray-900 mb-3">Personal Information</h2>
        <p className="text-gray-600">Let's start with your basic information</p>
        <div className="inline-flex items-center space-x-2 mt-2 px-4 py-2 bg-blue-50 rounded-full">
          <span className="text-2xl">{config.icon}</span>
          <span className="text-sm font-medium text-blue-800">{config.name}</span>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="grid md:grid-cols-2 gap-6">
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-3">Full Name *</label>
            <input
              type="text"
              required
              value={data.personalInfo.fullName}
              onChange={(e) => handleChange("fullName", e.target.value)}
              className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 text-gray-900"
              placeholder="John Doe"
            />
          </div>
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-3">Email Address *</label>
            <input
              type="email"
              required
              value={data.personalInfo.email}
              onChange={(e) => handleChange("email", e.target.value)}
              className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 text-gray-900"
              placeholder="john.doe@email.com"
            />
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-3">Phone Number</label>
            <input
              type="tel"
              value={data.personalInfo.phone}
              onChange={(e) => handleChange("phone", e.target.value)}
              className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 text-gray-900"
              placeholder="+1 (555) 123-4567"
            />
          </div>
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-3">Location</label>
            <input
              type="text"
              value={data.personalInfo.location}
              onChange={(e) => handleChange("location", e.target.value)}
              className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 text-gray-900"
              placeholder="New York, NY"
            />
          </div>
        </div>

        {/* Custom Fields */}
        {Object.entries(customFields).map(([fieldKey, fieldConfig]) => (
          <div key={fieldKey}>
            <label className="block text-sm font-semibold text-gray-700 mb-3">
              {fieldConfig.label} {fieldConfig.required && "*"}
            </label>
            {fieldConfig.type === "textarea" ? (
              <textarea
                required={fieldConfig.required}
                value={data.personalInfo[fieldKey] || ""}
                onChange={(e) => handleChange(fieldKey, e.target.value)}
                rows={4}
                className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 text-gray-900"
                placeholder={fieldConfig.placeholder}
              />
            ) : (
              <input
                type={fieldConfig.type}
                required={fieldConfig.required}
                value={data.personalInfo[fieldKey] || ""}
                onChange={(e) => handleChange(fieldKey, e.target.value)}
                className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 text-gray-900"
                placeholder={fieldConfig.placeholder}
              />
            )}
          </div>
        ))}

        {/* Professional Links Section */}
        <div>
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Professional Links</h3>

          {/* Default Social Media Links */}
          {defaultSocialMedia.length > 0 && (
            <div className="mb-6">
              <h4 className="text-sm font-medium text-gray-700 mb-3">Recommended Links</h4>
              <div className="grid md:grid-cols-2 gap-4">
                {defaultSocialMedia.map((platform) => {
                  const platformConfig = socialMediaOptions[platform]
                  return (
                    <div key={platform}>
                      <label className="block text-sm font-semibold text-gray-700 mb-2">
                        <span className="mr-2">{platformConfig.icon}</span>
                        {platformConfig.label}
                      </label>
                      <input
                        type="url"
                        value={data.personalInfo[platform] || ""}
                        onChange={(e) => handleChange(platform, e.target.value)}
                        className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 text-gray-900"
                        placeholder={platformConfig.placeholder}
                      />
                    </div>
                  )
                })}
              </div>
            </div>
          )}

          {/* Custom Links */}
          <div>
            <div className="flex items-center justify-between mb-3">
              <h4 className="text-sm font-medium text-gray-700">Custom Links</h4>
              <button
                type="button"
                onClick={() => setShowAddLink(true)}
                className="text-sm bg-blue-600 text-white px-3 py-1 rounded-lg hover:bg-blue-700 transition-colors"
              >
                + Add Link
              </button>
            </div>

            {/* Display Custom Links */}
            {customLinks.length > 0 && (
              <div className="space-y-3 mb-4">
                {customLinks.map((link) => (
                  <div key={link.id} className="flex items-center space-x-3 p-3 bg-gray-50 rounded-lg">
                    <span className="text-lg">{link.icon}</span>
                    <div className="flex-1">
                      <div className="text-sm font-medium text-gray-700">{link.platform}</div>
                      <div className="text-xs text-gray-500 truncate">{link.url}</div>
                    </div>
                    <button
                      type="button"
                      onClick={() => removeCustomLink(link.id)}
                      className="text-red-500 hover:text-red-700 transition-colors"
                    >
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                      </svg>
                    </button>
                  </div>
                ))}
              </div>
            )}

            {/* Add New Link Form */}
            {showAddLink && (
              <div className="border-2 border-blue-200 rounded-lg p-4 bg-blue-50">
                <h5 className="text-sm font-semibold text-gray-700 mb-3">Add New Link</h5>
                <div className="space-y-3">
                  <div>
                    <label className="block text-xs font-medium text-gray-600 mb-1">Platform</label>
                    <select
                      value={newLinkPlatform}
                      onChange={(e) => setNewLinkPlatform(e.target.value)}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm"
                    >
                      <option value="">Select a platform</option>
                      {Object.entries(socialMediaOptions).map(([key, option]) => (
                        <option key={key} value={key}>
                          {option.icon} {option.label}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-gray-600 mb-1">URL</label>
                    <input
                      type="url"
                      value={newLinkUrl}
                      onChange={(e) => setNewLinkUrl(e.target.value)}
                      placeholder={newLinkPlatform ? socialMediaOptions[newLinkPlatform]?.placeholder : "https://..."}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm"
                    />
                  </div>
                  <div className="flex space-x-2">
                    <button
                      type="button"
                      onClick={addCustomLink}
                      className="px-3 py-1 bg-blue-600 text-white text-sm rounded-lg hover:bg-blue-700 transition-colors"
                    >
                      Add
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setShowAddLink(false)
                        setNewLinkPlatform("")
                        setNewLinkUrl("")
                      }}
                      className="px-3 py-1 bg-gray-300 text-gray-700 text-sm rounded-lg hover:bg-gray-400 transition-colors"
                    >
                      Cancel
                    </button>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>

        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-3">Professional Summary</label>
          <textarea
            value={data.personalInfo.summary}
            onChange={(e) => handleChange("summary", e.target.value)}
            rows={4}
            className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 text-gray-900"
            placeholder="Write a brief summary of your professional background, key skills, and career objectives..."
          />
        </div>

        <div className="flex justify-end pt-6">
          <button
            type="submit"
            className="flex items-center space-x-3 bg-gradient-to-r from-blue-600 to-purple-600 text-white px-8 py-3 rounded-lg hover:from-blue-700 hover:to-purple-700 transition-all duration-300 transform hover:scale-105 shadow-lg font-semibold"
          >
            <span>Next Step</span>
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
            </svg>
          </button>
        </div>
      </form>
    </div>
  )
}

export default PersonalInfoForm
