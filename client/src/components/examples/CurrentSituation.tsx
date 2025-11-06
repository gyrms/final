import { CurrentSituation } from '../CurrentSituation'

export default function CurrentSituationExample() {
  return (
    <div className="p-8 bg-background">
      <CurrentSituation onRefresh={() => console.log('Refresh location')} />
    </div>
  )
}
