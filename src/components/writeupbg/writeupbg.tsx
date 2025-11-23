import Image from 'next/image';
import React from 'react'

const writeupbg = ({children}: {children: React.ReactNode}) => {
 
    return (
        <div className="py-[120px] min-h-screen bg-black ">
          <div className="absolute top-0 right-0">
            <div className="relative">
              {/* Image */}
              <Image
                src="/hero-honeycomb-pattern.png"
                className="object-cover"
                width={700}
                height={700}
                alt="popular"
              />
    
              {/* Black gradient overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-transparent via-transparent to-black/80" />
    
            </div>
          </div>
          {children}
        </div>
      );
  
}

export default writeupbg