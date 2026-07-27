// LogoLoop.jsx
import { useEffect, useRef, useState } from 'react'

const Loopright = ({
    logos = [],
    speed = 100,          // pixels per second
    direction = 'right',   // 'left' | 'right'
    logoHeight = 80,
    gap = 32,
    pauseOnHover = true,
    fadeOut = true,
    fadeOutColor = '#ffffff',
    ariaLabel = 'Logo loop',
}) => {
    const trackRef = useRef(null)
    const [singleSetWidth, setSingleSetWidth] = useState(0)

    useEffect(() => {
        if (trackRef.current) {
            setSingleSetWidth(trackRef.current.scrollWidth / 2)
        }
    }, [logos])

    const duration = singleSetWidth ? singleSetWidth / speed : 0

    return (
        <div
            className="relative overflow-hidden w-full"
            aria-label={ariaLabel}
            style={{
                maskImage: fadeOut
                    ? `linear-gradient(to right, transparent, black 10%, black 90%, transparent)`
                    : undefined,
                WebkitMaskImage: fadeOut
                    ? `linear-gradient(to right, transparent, black 10%, black 90%, transparent)`
                    : undefined,
            }}
        >
            <div
                ref={trackRef}
                className="flex w-max"
                style={{
                    gap: `${gap}px`,
                    animation: duration
                        ? `logoLoopScroll ${duration}s linear infinite`
                        : undefined,
                    animationDirection: direction === 'right' ? 'reverse' : 'normal',
                }}
                onMouseEnter={(e) => {
                    if (pauseOnHover) e.currentTarget.style.animationPlayState = 'paused'
                }}
                onMouseLeave={(e) => {
                    if (pauseOnHover) e.currentTarget.style.animationPlayState = 'running'
                }}
            >
                {[...logos, ...logos].map((logo, i) => (
                    <div key={i} className="flex items-center justify-center shrink-0">
                        {typeof logo === 'string' ? (
                            <img src={logo} alt="" style={{ height: logoHeight }} />
                        ) : (
                            logo
                        )}
                    </div>
                ))}
            </div>
            <style>
                {`
                    @keyframes logoLoopScroll {
                        from { transform: translateX(0); }
                        to { transform: translateX(-${singleSetWidth}px); }
                    }
                `}
            </style>
        </div>
    )
}

export default Loopright