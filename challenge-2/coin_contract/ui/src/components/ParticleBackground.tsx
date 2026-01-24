/**
 * 🎮 ParticleBackground Component
 * Animated floating pixel particles for GameFi atmosphere
 */

import { useMemo } from 'react';

interface Particle {
    id: number;
    left: number;
    size: number;
    duration: number;
    delay: number;
    color: string;
}

const PARTICLE_COLORS = [
    '#00ffff', // Cyan
    '#ff00ff', // Magenta
    '#8b5cf6', // Purple
    '#4da2ff', // Sui Blue
    '#00ff88', // Green
];

export function ParticleBackground() {
    // Generate random particles - memoized so they don't regenerate on re-render
    const particles: Particle[] = useMemo(() => {
        return Array.from({ length: 20 }, (_, i) => ({
            id: i,
            left: Math.random() * 100,
            size: Math.random() * 4 + 2,
            duration: Math.random() * 15 + 10,
            delay: Math.random() * 10,
            color: PARTICLE_COLORS[Math.floor(Math.random() * PARTICLE_COLORS.length)],
        }));
    }, []);

    return (
        <div className="particle-container" aria-hidden="true">
            {particles.map((particle) => (
                <div
                    key={particle.id}
                    className="particle"
                    style={{
                        left: `${particle.left}%`,
                        width: `${particle.size}px`,
                        height: `${particle.size}px`,
                        backgroundColor: particle.color,
                        animationDuration: `${particle.duration}s`,
                        animationDelay: `${particle.delay}s`,
                        boxShadow: `0 0 ${particle.size * 2}px ${particle.color}`,
                    }}
                />
            ))}
        </div>
    );
}

export default ParticleBackground;
