"use client"

const templates = [
  {
    id: "modern",
    name: "Modern",
    description: "Clean design with gradient accents",
    preview: "/placeholder.svg?height=200&width=150&text=Modern+Template",
  },
  {
    id: "classic",
    name: "Classic",
    description: "Traditional professional layout",
    preview: "/placeholder.svg?height=200&width=150&text=Classic+Template",
  },
  {
    id: "minimalist",
    name: "Minimalist",
    description: "Simple and elegant design",
    preview: "/placeholder.svg?height=200&width=150&text=Minimalist+Template",
  },
]

const TemplateSelector = ({ selectedTemplate, onTemplateSelect }) => {
  return (
    <div className="mb-6">
      <div className="text-center mb-6">
        <h2 className="text-2xl font-bold text-gray-900 mb-2">Choose Your Template</h2>
        <p className="text-gray-600">Select a professional template that matches your style</p>
      </div>

      <div className="grid md:grid-cols-3 gap-4">
        {templates.map((template) => (
          <div
            key={template.id}
            onClick={() => onTemplateSelect(template.id)}
            className={`cursor-pointer rounded-lg border-2 p-4 transition-all duration-300 hover:shadow-lg group ${
              selectedTemplate === template.id
                ? "border-blue-600 bg-blue-50 shadow-lg transform scale-105"
                : "border-gray-200 hover:border-blue-300 bg-white"
            }`}
          >
            <div className="relative overflow-hidden rounded-lg mb-3">
              <img
                src={template.preview || "/placeholder.svg"}
                alt={template.name}
                className="w-full h-32 object-cover transition-transform duration-300 group-hover:scale-110"
              />
              {selectedTemplate === template.id && (
                <div className="absolute top-2 right-2 bg-blue-600 text-white rounded-full p-1">
                  <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                </div>
              )}
            </div>

            <div className="text-center">
              <h3 className="font-bold text-base mb-1 text-gray-900">{template.name}</h3>
              <p className="text-xs text-gray-600 mb-2">{template.description}</p>
              {selectedTemplate === template.id && (
                <div className="text-blue-600 text-xs font-semibold">✓ Selected</div>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default TemplateSelector
