'use client'

import React, { createContext, useContext, useState } from 'react'

interface LightContextType {
  isLampOn: boolean
  isCeilingLightOn: boolean
  toggleLamp: () => void
  toggleCeilingLight: () => void
}

const LightContext = createContext<LightContextType | undefined>(undefined)

export const LightProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [isLampOn, setIsLampOn] = useState(true)
  const [isCeilingLightOn, setIsCeilingLightOn] = useState(true)

  const toggleLamp = () => setIsLampOn(prev => !prev)
  const toggleCeilingLight = () => setIsCeilingLightOn(prev => !prev)

  return (
    <LightContext.Provider value={{
      isLampOn,
      isCeilingLightOn,
      toggleLamp,
      toggleCeilingLight
    }}>
      {children}
    </LightContext.Provider>
  )
}

export const useLights = () => {
  const context = useContext(LightContext)
  if (context === undefined) {
    throw new Error('useLights must be used within a LightProvider')
  }
  return context
}