const StepIndicator = ({ currentStep, steps, onStepClick, submittedSteps }) => {
  return (
    <div className="flex items-center justify-center space-x-4 mb-8 bg-white rounded-xl p-6 shadow-lg">
      {steps.map((step, index) => (
        <div key={step.id} className="flex items-center cursor-pointer" onClick={() => onStepClick(step.id)}>
          <div className="flex flex-col items-center">
            <div
              className={`w-12 h-12 rounded-full flex items-center justify-center transition-all duration-300 ${
                step.id === currentStep
                  ? "bg-blue-600 text-white shadow-lg scale-110"
                  : submittedSteps.includes(step.id)
                  ? "bg-green-500 text-white shadow-lg"
                  : "bg-gray-200 text-gray-500"
              }`}
            >
              {submittedSteps.includes(step.id) && step.id !== currentStep ? (
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
              ) : (
                <span className="text-sm font-bold">{step.id}</span>
              )}
            </div>
            <span
              className={`text-xs mt-2 font-medium transition-colors duration-300 ${
                step.id === currentStep ? "text-blue-600" : "text-gray-500"
              }`}
            >
              {step.title}
            </span>
          </div>
          {index < steps.length - 1 && (
            <div
              className={`w-16 h-1 mx-4 rounded-full transition-colors duration-300 ${
                submittedSteps.includes(step.id) ? "bg-green-500" : "bg-gray-200"
              }`}
            />
          )}
        </div>
      ))}
    </div>
  )
}

export default StepIndicator
