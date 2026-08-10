'use client'

import dynamic from 'next/dynamic'

const Silk = dynamic(() => import('./silk'), {
  ssr: false,
  loading: () => <div className="fixed inset-0 -z-10 bg-background" />,
})

export default function Background() {
  return (
    <>
      <div className="fixed inset-0 -z-10 bg-background overflow-hidden">
        <Silk speed={5} scale={1} color="#7B7481" noiseIntensity={1.5} rotation={0} />
      </div>
    </>
  )
}
