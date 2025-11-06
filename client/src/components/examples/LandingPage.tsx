import { LandingPage } from '../LandingPage'
import { ThemeProvider } from '../ThemeProvider'

export default function LandingPageExample() {
  return (
    <ThemeProvider>
      <LandingPage
        onStart={() => console.log('Start clicked')}
        onBookingCheck={() => console.log('Booking check clicked')}
        onAdmin={() => console.log('Admin clicked')}
      />
    </ThemeProvider>
  )
}
