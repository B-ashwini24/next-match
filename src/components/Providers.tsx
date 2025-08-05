'use client';
import React, { ReactNode } from 'react'
import { HeroUIProvider } from "@heroui/system"

const Providers = ({ children }: { children: ReactNode }) => {
    return (
        <HeroUIProvider>
            {children}
        </HeroUIProvider>
    )
}

export default Providers