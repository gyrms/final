import { useState } from 'react'
import { CategorySelector } from '../CategorySelector'

export default function CategorySelectorExample() {
  const [selected, setSelected] = useState<string[]>([])
  
  return (
    <div className="p-8 bg-background">
      <CategorySelector selected={selected} onChange={setSelected} />
    </div>
  )
}
