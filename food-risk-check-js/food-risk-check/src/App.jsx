import { useState } from 'react'
import ProfileForm from './components/ProfileForm.jsx'
import Scanner from './components/Scanner.jsx'

const EMPTY = { allergens: [], diet: 'none', lactose: false, conditions: [], medicines: [] }

function loadProfile() {
  try { return { ...EMPTY, ...JSON.parse(localStorage.getItem('profile')) } } catch { return EMPTY }
}

export default function App() {
  const [profile, setProfile] = useState(loadProfile)
  const update = next => {
    setProfile(next)
    try { localStorage.setItem('profile', JSON.stringify(next)) } catch { /* storage blocked */ }
  }
  return (
    <main>
      <h1>Food Risk Check</h1>
      <p className="note">Student prototype, not medical advice. Do not enter real medical details.</p>
      <ProfileForm profile={profile} onChange={update} />
      <Scanner profile={profile} />
    </main>
  )
}
