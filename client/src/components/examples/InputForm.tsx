import { InputForm } from '../InputForm'

export default function InputFormExample() {
  return (
    <InputForm
      onSubmit={(data) => console.log('Form submitted:', data)}
      onBack={() => console.log('Back clicked')}
    />
  )
}
