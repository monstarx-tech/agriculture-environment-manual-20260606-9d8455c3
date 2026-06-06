import React from 'react'
import { HeroFieldEdgeEditorial } from './components/sections/hero-field-edge-editorial'
import { SeasonalGridProcess } from './components/sections/seasonal-grid-process'
import { BeforeAfterRidgeLayout } from './components/sections/before-after-ridge-layout'
import { LayersOfTheFarmDiagram } from './components/sections/layers-of-the-farm-diagram'
import { HabitatStripGalleryMosaic } from './components/sections/habitat-strip-gallery-mosaic'
import { FieldNotesTrustBand } from './components/sections/field-notes-trust-band'
import { FieldWalkInvitationPanel } from './components/sections/field-walk-invitation-panel'

function App() {
  return (
    <main className="min-h-screen bg-[var(--color-bg)]">
      <HeroFieldEdgeEditorial />
      <SeasonalGridProcess />
      <BeforeAfterRidgeLayout />
      <LayersOfTheFarmDiagram />
      <HabitatStripGalleryMosaic />
      <FieldNotesTrustBand />
      <FieldWalkInvitationPanel />
    </main>
  )
}

export default App