import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './Onboarding.css';

const Onboarding = () => {
  const navigate = useNavigate();
  const [currentStep, setCurrentStep] = useState(0);

  const steps = [
    {
      title: "Let's connect",
      subtitle: "with each other",
      description: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod",
      image: "https://images.unsplash.com/photo-1494790108755-2616b612b786?w=400&h=600&fit=crop&crop=face"
    },
    {
      title: "Share your",
      subtitle: "moments",
      description: "Connect with friends and share your life experiences in real-time",
      image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=600&fit=crop&crop=face"
    },
    {
      title: "Discover new",
      subtitle: "connections",
      description: "Find people with similar interests and build meaningful relationships",
      image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&h=600&fit=crop&crop=face"
    }
  ];

  const currentStepData = steps[currentStep];
  const progress = ((currentStep + 1) / steps.length) * 100;

  const handleNext = () => {
    if (currentStep < steps.length - 1) {
      setCurrentStep(currentStep + 1);
    } else {
      navigate('/login');
    }
  };

  const handleSkip = () => {
    navigate('/login');
  };

  const handleBack = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1);
    }
  };

  return (
    <div className="onboarding-container">
      <div className="onboarding-progress">
        <div 
          className="onboarding-progress-bar" 
          style={{ width: `${progress}%` }}
        ></div>
      </div>

      {currentStep > 0 && (
        <button className="onboarding-back" onClick={handleBack}>
          Back
        </button>
      )}

      <button className="onboarding-skip" onClick={handleSkip}>
        Skip
      </button>

      <div className="onboarding-image-section">
        <img 
          src={currentStepData.image} 
          alt="Onboarding"
          className="onboarding-image"
        />
        <div className="onboarding-image-overlay"></div>
      </div>

      <div className="onboarding-content-section">
        <div className="onboarding-wave"></div>
        <div className="onboarding-decorative-shape"></div>
        
        <h1 className="onboarding-title">
          {currentStepData.title}
          <br />
          {currentStepData.subtitle}
        </h1>
        
        <p className="onboarding-subtitle">
          {currentStepData.description}
        </p>

        <div className="onboarding-pagination">
          {steps.map((_, index) => (
            <div 
              key={index}
              className={`onboarding-dot ${index === currentStep ? 'active' : ''}`}
            ></div>
          ))}
        </div>

        <div className="onboarding-cta">
          <button className="onboarding-cta-btn" onClick={handleNext}>
            {currentStep === steps.length - 1 ? 'Get started' : 'Next'}
          </button>
        </div>
      </div>
    </div>
  );
};

export default Onboarding;
