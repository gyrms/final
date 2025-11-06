import { useState } from 'react'
import { InterestTags } from '../InterestTags'

export default function InterestTagsExample() {
  const [selected, setSelected] = useState<string[]>([])
  
  return (
    <div className="p-8 bg-background">
      <InterestTags selected={selected} onChange={setSelected} />
    </div>
  )
}
