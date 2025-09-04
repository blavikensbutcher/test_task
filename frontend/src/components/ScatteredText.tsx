'use client'

import { useState, useEffect } from 'react'

interface ScatteredTextProps {
  text: string
  href: string
  className?: string
}

export default function ScatteredText({ text, href, className = '' }: ScatteredTextProps) {
  const [isHovered, setIsHovered] = useState(false)
  const [letters, setLetters] = useState<Array<{ char: string; id: number }>>([])

  useEffect(() => {
    setLetters(text.split('').map((char, index) => ({ char, id: index })))
  }, [text])

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={`inline-block cursor-pointer ${className}`}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <span className="relative inline-block">
        {letters.map(({ char, id }) => (
          <span
            key={id}
            className={`inline-block transition-all duration-500 ease-out ${
              isHovered
                ? 'animate-scatter'
                : 'animate-gather'
            }`}
            style={{
              animationDelay: isHovered ? `${id * 50}ms` : `${(letters.length - id) * 30}ms`,
              transform: isHovered
                ? `translate(${(Math.random() - 0.5) * 200}px, ${(Math.random() - 0.5) * 200}px) rotate(${(Math.random() - 0.5) * 720}deg)`
                : 'translate(0px, 0px) rotate(0deg)',
              opacity: isHovered ? 0 : 1,
            }}
          >
            {char}
          </span>
        ))}
      </span>
    </a>
  )
}
