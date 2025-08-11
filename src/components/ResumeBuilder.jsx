"use client"

import { useState, useRef } from "react"
import { professionConfigs } from "../data/professionConfig"
import ProfessionSelector from "./ProfessionSelector"
import StepIndicator from "./StepIndicator"
import PersonalInfoForm from "./forms/PersonalInfoForm"
import EducationForm from "./forms/EducationForm"
import ExperienceForm from "./forms/ExperienceForm"
import SkillsForm from "./forms/SkillsForm"
import ProjectsForm from "./forms/ProjectsForm"
import CertificationsForm from "./forms/CertificationsForm"
import PublicationsForm from "./forms/PublicationsForm"
import ResumePreview from "./ResumePreview"
import TemplateSelector from "./TemplateSelector"
import EditablePreview from "./EditablePreview"
import html2pdf from "html2pdf.js"

const formComponents = {
  personalInfo: PersonalInfoForm,
  education: EducationForm,
  experience: ExperienceForm,
  skills: SkillsForm,
  projects: ProjectsForm,
  certifications: CertificationsForm,
  publications: PublicationsForm,
}

const ResumeBuilder = ({ onBackToLanding }) => {
  const [selectedProfession, setSelectedProfession] = useState("")
  const [currentStep, setCurrentStep] = useState(0) // 0 for profession selection
  const [submittedSteps, setSubmittedSteps] = useState([])
  const [selectedTemplate, setSelectedTemplate] = useState("modern")
  const [showEditablePreview, setShowEditablePreview] = useState(false)
  const [resumeData, setResumeData] = useState({
    personalInfo: {
      fullName: "",
      email: "",
      phone: "",
      location: "",
      summary: "",
      customLinks: [],
    },
    education: [],
    experience: [],
    skills: [],
    projects: [],
    certifications: [],
    publications: [],
  })
  const resumePreviewRef = useRef();


  // Get dynamic steps based on profession
  const getDynamicSteps = () => {
    if (!selectedProfession) return []

    const config = professionConfigs[selectedProfession]
    const sections = config.sections

    // Create steps array with required sections, sorted by priority
    const steps = Object.entries(sections)
      .filter(([_, sectionConfig]) => sectionConfig.required)
      .sort((a, b) => (a[1].priority || 999) - (b[1].priority || 999))
      .map(([sectionKey, sectionConfig], index) => ({
        id: index + 1,
        key: sectionKey,
        title: sectionConfig.label || sectionKey.charAt(0).toUpperCase() + sectionKey.slice(1),
        component: formComponents[sectionKey],
      }))

    return steps
  }

  const steps = getDynamicSteps()

  const updateResumeData = (section, data) => {
    setResumeData((prev) => ({
      ...prev,
      [section]: data,
    }))
  }

  const handleProfessionSelect = (profession) => {
    setSelectedProfession(profession)
    setCurrentStep(1) // Move to first form step
  }

  const nextStep = () => {
    if (currentStep < steps.length) {
      setSubmittedSteps([...submittedSteps, currentStep])
      setCurrentStep(currentStep + 1)
    } else {
      // Show editable preview after completing all steps
      setShowEditablePreview(true)
    }
  }

  const prevStep = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1)
    } else if (currentStep === 1) {
      setCurrentStep(0) // Go back to profession selection
      setSelectedProfession("")
    }
  }

  const handleDownload = () => {
    const element = resumePreviewRef.current;
    const opt = {
      margin: 0,
      filename: "resume.pdf",
      image: { type: "jpeg", quality: 0.98 },
      html2canvas: { scale: 2 },
      jsPDF: { unit: "in", format: "letter", orientation: "portrait" },
    };
    html2pdf().from(element).set(opt).save();
  };

  const handleCompleteResume = () => {
    setShowEditablePreview(true)
  }

  const handleStepClick = (stepId) => {
    setCurrentStep(stepId)
  }

  // Show editable preview
  if (showEditablePreview) {
    return (
      <div className="min-h-screen bg-gray-50">
        <EditablePreview
          ref={resumePreviewRef}
          data={resumeData}
          updateData={updateResumeData}
          template={selectedTemplate}
          onTemplateSelect={setSelectedTemplate}
          profession={selectedProfession}
          onBack={() => setShowEditablePreview(false)}
          onDownload={handleDownload}
        />
      </div>
    );
  }

  // Show profession selector if no profession is selected
  if (currentStep === 0) {
    return (
      <div className="min-h-screen bg-gray-50">
        {/* Header */}
        <div className="bg-white border-b border-gray-200 px-6 py-4 sticky top-0 z-50">
          <div className="max-w-7xl mx-auto flex items-center justify-between">
            <button
              onClick={onBackToLanding}
              className="flex items-center space-x-2 text-gray-600 hover:text-gray-800 transition-colors"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
              <span>Back to Home</span>
            </button>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-6 py-8">
          <ProfessionSelector selectedProfession={selectedProfession} onProfessionSelect={handleProfessionSelect} />
        </div>
      </div>
    )
  }

  const CurrentFormComponent = steps[currentStep - 1]?.component

  if (!CurrentFormComponent) {
    return <div>Loading...</div>
  }

  const isLastStep = currentStep === steps.length

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b border-gray-200 px-6 py-4">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <button
            onClick={currentStep === 1 ? () => setCurrentStep(0) : prevStep}
            className="flex items-center space-x-2 text-gray-600 hover:text-gray-800 transition-colors"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
            <span>{currentStep === 1 ? "Change Profession" : "Previous"}</span>
          </button>

          <div className="flex items-center space-x-4">
            <div className="flex items-center space-x-2 px-4 py-2 bg-blue-50 rounded-full">
              <span className="text-xl">{professionConfigs[selectedProfession]?.icon}</span>
              <span className="text-sm font-medium text-blue-800">{professionConfigs[selectedProfession]?.name}</span>
            </div>

            <button
              onClick={() => setShowEditablePreview(true)}
              className="flex items-center space-x-2 bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 transition-all duration-300 transform hover:scale-105 shadow-lg text-sm"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"
                />
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"
                />
              </svg>
              <span>Preview</span>
            </button>

          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 py-8">
        {/* Step Indicator */}
        <StepIndicator
          currentStep={currentStep}
          steps={steps}
          onStepClick={handleStepClick}
          submittedSteps={submittedSteps}
        />

        <div className="grid lg:grid-cols-1 gap-8 mt-8">
          {/* Form Section */}
          <div className="space-y-6">
            <div className="bg-white rounded-xl shadow-lg p-8 transition-all duration-300 hover:shadow-xl">
              <CurrentFormComponent
                data={resumeData}
                updateData={updateResumeData}
                onNext={isLastStep ? handleCompleteResume : nextStep}
                onPrev={prevStep}
                isFirstStep={currentStep === 1}
                isLastStep={isLastStep}
                profession={selectedProfession}
              />
            </div>
          </div>
        </div>
      </div>

    </div>
  )
}

export default ResumeBuilder
