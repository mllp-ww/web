'use client'

import { LiquidMetal } from '@paper-design/shaders-react'

export default function Home() {
  return (
    <main
      style={{
        minHeight: '100vh',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: '#FAF7F2',
        color: '#1d1d1f',
        fontFamily: '-apple-system, BlinkMacSystemFont, "SF Pro Display", sans-serif',
        padding: '2rem',
      }}
    >
      <div style={{ width: '360px', height: '360px' }}>
        <LiquidMetal
          style={{ width: '100%', height: '100%' }}
          colorBack="#00000000"
          colorTint="#FFE8D6"
          shape="diamond"
          repetition={2}
          softness={0.1}
          shiftRed={0.3}
          shiftBlue={0.3}
          distortion={0.07}
          contour={0.4}
          angle={70}
          speed={0.45}
          scale={0.75}
          rotation={0}
        />
      </div>

      <h1 style={{ fontSize: '2.5rem', fontWeight: 700, letterSpacing: '-0.03em', marginTop: '1rem' }}>
        Perfection.
      </h1>
      <p style={{ opacity: 1 , marginTop: '0.5rem' }}>
        Less clutter. More clarity.
      </p>
    </main>
  )
}
