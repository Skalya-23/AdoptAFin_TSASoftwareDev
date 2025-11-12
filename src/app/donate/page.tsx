import DonateComponent from '@/components/pages/DonateComponent'
import { NavbarWrapper } from '@/components/navbar-wrapper'
import AnimatedBackground from '@/components/AnimatedBackground'

function DonatePage() {
  return (
    <div>
      <NavbarWrapper />
      <AnimatedBackground />
      <div className='pt-28'>
        <DonateComponent />
      </div>
    </div>
  )
}

export default DonatePage