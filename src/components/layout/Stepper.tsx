interface StepperProps {
  steps: string[]
  currentStep: number
}

export function Stepper({ steps, currentStep }: StepperProps) {
  return (
    <div className="mb-6">
      <div className="flex items-center justify-between">
        {steps.map((step, i) => (
          <div key={step} className="flex flex-1 flex-col items-center">
            <div
              className={`flex h-8 w-8 items-center justify-center rounded-full text-xs font-bold ${
                i <= currentStep
                  ? 'bg-primary text-white'
                  : 'bg-primary-light text-muted'
              }`}
            >
              {i + 1}
            </div>
            <p
              className={`mt-1 hidden text-center text-[10px] sm:block ${
                i <= currentStep ? 'text-primary font-medium' : 'text-muted'
              }`}
            >
              {step}
            </p>
          </div>
        ))}
      </div>
      <div className="mt-2 h-1 overflow-hidden rounded-full bg-primary-light">
        <div
          className="h-full bg-primary transition-all"
          style={{ width: `${((currentStep + 1) / steps.length) * 100}%` }}
        />
      </div>
    </div>
  )
}
