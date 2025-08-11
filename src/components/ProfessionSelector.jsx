"use client"

import { professionConfigs } from "../data/professionConfig"

const ProfessionSelector = ({ selectedProfession, onProfessionSelect }) => {
  return (
    <div className="mb-8">
      <div className="text-center mb-8">
        <h2 className="text-3xl font-bold text-gray-900 mb-4">Choose Your Profession</h2>
        <p className="text-gray-600">Select your profession to customize your resume sections</p>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
        {Object.entries(professionConfigs).map(([key, config]) => (
          <div
            key={key}
            onClick={() => onProfessionSelect(key)}
            className={`cursor-pointer rounded-xl border-2 p-6 transition-all duration-300 hover:shadow-lg group ${
              selectedProfession === key
                ? "border-blue-600 bg-blue-50 shadow-lg transform scale-105"
                : "border-gray-200 hover:border-blue-300 bg-white"
            }`}
          >
            <div className="text-center">
              <div className="text-4xl mb-3 group-hover:scale-110 transition-transform duration-300">{config.icon}</div>
              <h3 className="font-bold text-lg mb-2 text-gray-900">{config.name}</h3>
              {selectedProfession === key && <div className="text-blue-600 text-sm font-semibold">✓ Selected</div>}
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default ProfessionSelector
