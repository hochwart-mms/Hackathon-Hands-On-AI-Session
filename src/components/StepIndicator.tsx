interface StepIndicatorProps {
  currentStep: number
}

const STEPS = ['Cart', 'Checkout', 'Confirmation'] as const

export default function StepIndicator({ currentStep }: StepIndicatorProps) {
  return (
    <nav aria-label="Checkout progress" className="step-indicator">
      <ol className="step-list">
        {STEPS.map((label, index) => {
          const isCompleted = index < currentStep
          const isActive = index === currentStep
          const isUpcoming = index > currentStep

          return (
            <li
              key={label}
              className={`step-item ${isActive ? 'step-item--active' : ''} ${isCompleted ? 'step-item--completed' : ''} ${isUpcoming ? 'step-item--upcoming' : ''}`}
              aria-current={isActive ? 'step' : undefined}
            >
              <span className="step-marker" aria-hidden="true">
                {isCompleted ? (
                  <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M3 8L6.5 11.5L13 4.5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                ) : (
                  index + 1
                )}
              </span>
              <span className="step-label">{label}</span>
            </li>
          )
        })}
      </ol>
    </nav>
  )
}
