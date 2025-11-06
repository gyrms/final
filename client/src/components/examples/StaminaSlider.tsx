import { useState } from 'react'
import { StaminaSlider } from '../StaminaSlider'

export default function StaminaSliderExample() {
  const [value, setValue] = useState(50)
  
  return (
    <div className="p-8 bg-background">
      <StaminaSlider value={value} onChange={setValue} />
    </div>
  )
}
