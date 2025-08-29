import Header from './components/Header/Header'
import TeachingSection from './components/TeachingSection'
import ButtonSection from './components/ButtonSection'
import IntroSection from './components/IntroSection'
import TabSection from './components/TabSection'
import FeedbackSection from './components/FeedbackSection'
import EffectSection from './components/EffectSection'
import { useState } from 'react'

export default function App() {
  const [visible, setVisible] = useState(true)
  const [tab, setTab ] = useState('effect')

  // setTimeout(() => {
  //   setVisible(false)
  // }, 3000)

  return (
    <>
      {visible && <Header/>}
      <main>
        <IntroSection />
        <TabSection active={tab} onChange={(current) => setTab(current)}/>
        {tab === 'main' && 
        <>
          <TeachingSection />
          <ButtonSection />
        </>
        }
        {tab === 'feedback' && <><FeedbackSection /></>}
        {tab === 'effect' && <><EffectSection /></>}
      </main>
    </>
  )
}

