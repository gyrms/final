import { useState } from 'react'
import { MoodSelector } from '../MoodSelector'

export default function MoodSelectorExample() {
  const [selected, setSelected] = useState<string | null>(null)
  
  return (
    <div className="p-8 bg-background">
      <MoodSelector selected={selected} onChange={setSelected} />
    </div>
  )
}
