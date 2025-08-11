"use client"

import { useState } from "react"
import { professionConfigs } from "../../data/professionConfig"

const SkillsForm = ({ data, updateData, onNext, onPrev, profession }) => {
  const [skillInput, setSkillInput] = useState("")
  const [skills, setSkills] = useState(data.skills || [])

  const config = professionConfigs[profession] || professionConfigs.developer
  const suggestedSkills = config.sections.skills?.suggestions || []

  const addSkill = () => {
    if (skillInput.trim() && !skills.includes(skillInput.trim())) {
      const newSkills = [...skills, skillInput.trim()]
      setSkills(newSkills)
      updateData("skills", newSkills)
      setSkillInput("")
    }
  }

  const removeSkill = (skillToRemove) => {
    const newSkills = skills.filter((skill) => skill !== skillToRemove)
    setSkills(newSkills)
    updateData("skills", newSkills)
  }

  const handleKeyPress = (e) => {
    if (e.key === "Enter") {
      e.preventDefault()
      addSkill()
    }
  }

  const addSuggestedSkill = (skill) => {
    if (!skills.includes(skill)) {
      const newSkills = [...skills, skill]
      setSkills(newSkills)
      updateData("skills", newSkills)
    }
  }

  const handleNext = () => {
    updateData("skills", skills)
    onNext()
  }

  return (
    <div className="space-y-8">
      <div className="text-center">
        <h2 className="text-3xl font-bold text-gray-900 mb-3">Skills</h2>
        <p className="text-gray-600">Add your technical and professional skills</p>
        <div className="inline-flex items-center space-x-2 mt-2 px-4 py-2 bg-blue-50 rounded-full">
          <span className="text-2xl">{config.icon}</span>
          <span className="text-sm font-medium text-blue-800">{config.name} Skills</span>
        </div>
      </div>

      <div className="space-y-6">
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-3">Add Skills</label>
          <div className="flex space-x-3">
            <input
              type="text"
              value={skillInput}
              onChange={(e) => setSkillInput(e.target.value)}
              onKeyPress={handleKeyPress}
              className="flex-1 px-4 py-3 border-2 border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200"
              placeholder="Type a skill and press Enter"
            />
            <button
              onClick={addSkill}
              className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition-all duration-300 transform hover:scale-105 shadow-lg"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
              </svg>
            </button>
          </div>
        </div>

        {/* Current Skills */}
        {skills.length > 0 && (
          <div>
            <h3 className="text-sm font-semibold text-gray-700 mb-4">Your Skills</h3>
            <div className="flex flex-wrap gap-3">
              {skills.map((skill, index) => (
                <span
                  key={index}
                  className="inline-flex items-center bg-gradient-to-r from-blue-100 to-purple-100 text-blue-800 px-4 py-2 rounded-full text-sm font-medium group hover:from-blue-200 hover:to-purple-200 transition-all duration-300"
                >
                  {skill}
                  <button
                    onClick={() => removeSkill(skill)}
                    className="ml-2 text-blue-600 hover:text-red-600 transition-colors"
                  >
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                    </svg>
                  </button>
                </span>
              ))}
            </div>
          </div>
        )}

        {/* Suggested Skills */}
        {suggestedSkills.length > 0 && (
          <div>
            <h3 className="text-sm font-semibold text-gray-700 mb-4">Suggested Skills for {config.name}</h3>
            <div className="flex flex-wrap gap-3">
              {suggestedSkills
                .filter((skill) => !skills.includes(skill))
                .map((skill, index) => (
                  <button
                    key={index}
                    onClick={() => addSuggestedSkill(skill)}
                    className="inline-flex items-center bg-gray-100 text-gray-700 px-4 py-2 rounded-full text-sm hover:bg-gray-200 transition-all duration-300 transform hover:scale-105"
                  >
                    {skill}
                    <svg className="w-3 h-3 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M12 6v6m0 0v6m0-6h6m-6 0H6"
                      />
                    </svg>
                  </button>
                ))}
            </div>
          </div>
        )}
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
          className="flex items-center space-x-3 bg-gradient-to-r from-blue-600 to-purple-600 text-white px-8 py-3 rounded-lg hover:from-blue-700 hover:to-purple-700 transition-all duration-300 transform hover:scale-105 shadow-lg font-semibold"
        >
          <span>Next Step</span>
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
          </svg>
        </button>
      </div>
    </div>
  )
}

export default SkillsForm
