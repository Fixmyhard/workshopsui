/**
 * 🎮 PixelIcons Component Library
 * Custom SVG icons bergaya pixel art
 * Semua icon dibuat manual tanpa template AI
 */

interface IconProps {
    size?: number;
    color?: string;
    className?: string;
}

/**
 * Plus Icon - Untuk increment counter
 */
export function PlusIcon({ size = 24, color = '#00ff88', className = '' }: IconProps) {
    return (
        <svg
            width={size}
            height={size}
            viewBox="0 0 16 16"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className={className}
            style={{ imageRendering: 'pixelated' }}
        >
            <rect x="7" y="2" width="2" height="12" fill={color} />
            <rect x="2" y="7" width="12" height="2" fill={color} />
            {/* Glow corners */}
            <rect x="5" y="5" width="2" height="2" fill={color} opacity="0.3" />
            <rect x="9" y="5" width="2" height="2" fill={color} opacity="0.3" />
            <rect x="5" y="9" width="2" height="2" fill={color} opacity="0.3" />
            <rect x="9" y="9" width="2" height="2" fill={color} opacity="0.3" />
        </svg>
    );
}

/**
 * Minus Icon - Untuk decrement counter
 */
export function MinusIcon({ size = 24, color = '#ff4444', className = '' }: IconProps) {
    return (
        <svg
            width={size}
            height={size}
            viewBox="0 0 16 16"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className={className}
            style={{ imageRendering: 'pixelated' }}
        >
            <rect x="2" y="7" width="12" height="2" fill={color} />
            {/* Glow ends */}
            <rect x="2" y="5" width="2" height="2" fill={color} opacity="0.3" />
            <rect x="12" y="5" width="2" height="2" fill={color} opacity="0.3" />
            <rect x="2" y="9" width="2" height="2" fill={color} opacity="0.3" />
            <rect x="12" y="9" width="2" height="2" fill={color} opacity="0.3" />
        </svg>
    );
}

/**
 * Wallet Icon - Untuk connect wallet
 */
export function WalletIcon({ size = 24, color = '#4da2ff', className = '' }: IconProps) {
    return (
        <svg
            width={size}
            height={size}
            viewBox="0 0 16 16"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className={className}
            style={{ imageRendering: 'pixelated' }}
        >
            {/* Wallet body */}
            <rect x="1" y="4" width="14" height="10" fill={color} />
            <rect x="2" y="5" width="12" height="8" fill="#0a0a0f" />
            {/* Wallet flap */}
            <rect x="2" y="2" width="10" height="2" fill={color} />
            {/* Clasp */}
            <rect x="11" y="8" width="4" height="4" fill={color} />
            <rect x="12" y="9" width="2" height="2" fill="#0a0a0f" />
        </svg>
    );
}

/**
 * Star Icon - Untuk decorations
 */
export function StarIcon({ size = 24, color = '#ffaa00', className = '' }: IconProps) {
    return (
        <svg
            width={size}
            height={size}
            viewBox="0 0 16 16"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className={className}
            style={{ imageRendering: 'pixelated' }}
        >
            <rect x="7" y="1" width="2" height="2" fill={color} />
            <rect x="7" y="3" width="2" height="2" fill={color} />
            <rect x="5" y="5" width="6" height="2" fill={color} />
            <rect x="3" y="7" width="10" height="2" fill={color} />
            <rect x="5" y="9" width="2" height="2" fill={color} />
            <rect x="9" y="9" width="2" height="2" fill={color} />
            <rect x="3" y="11" width="2" height="2" fill={color} />
            <rect x="11" y="11" width="2" height="2" fill={color} />
            <rect x="1" y="13" width="2" height="2" fill={color} />
            <rect x="13" y="13" width="2" height="2" fill={color} />
        </svg>
    );
}

/**
 * Sparkle Icon - Untuk effects
 */
export function SparkleIcon({ size = 16, color = '#00ffff', className = '' }: IconProps) {
    return (
        <svg
            width={size}
            height={size}
            viewBox="0 0 8 8"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className={className}
            style={{ imageRendering: 'pixelated' }}
        >
            <rect x="3" y="0" width="2" height="2" fill={color} />
            <rect x="3" y="6" width="2" height="2" fill={color} />
            <rect x="0" y="3" width="2" height="2" fill={color} />
            <rect x="6" y="3" width="2" height="2" fill={color} />
            <rect x="3" y="3" width="2" height="2" fill={color} opacity="0.5" />
        </svg>
    );
}

/**
 * Coin Icon - GameFi style
 */
export function CoinIcon({ size = 24, color = '#ffaa00', className = '' }: IconProps) {
    return (
        <svg
            width={size}
            height={size}
            viewBox="0 0 16 16"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className={className}
            style={{ imageRendering: 'pixelated' }}
        >
            {/* Outer ring */}
            <rect x="5" y="1" width="6" height="2" fill={color} />
            <rect x="3" y="3" width="2" height="2" fill={color} />
            <rect x="11" y="3" width="2" height="2" fill={color} />
            <rect x="1" y="5" width="2" height="6" fill={color} />
            <rect x="13" y="5" width="2" height="6" fill={color} />
            <rect x="3" y="11" width="2" height="2" fill={color} />
            <rect x="11" y="11" width="2" height="2" fill={color} />
            <rect x="5" y="13" width="6" height="2" fill={color} />
            {/* Inner fill */}
            <rect x="5" y="5" width="6" height="6" fill="#ffd700" />
            {/* $ symbol */}
            <rect x="7" y="5" width="2" height="6" fill={color} />
            <rect x="5" y="6" width="2" height="2" fill={color} />
            <rect x="9" y="8" width="2" height="2" fill={color} />
        </svg>
    );
}

/**
 * Pixel Particle - Untuk background animation
 */
export function PixelParticle({ size = 4, color = '#00ffff', className = '' }: IconProps) {
    return (
        <svg
            width={size}
            height={size}
            viewBox="0 0 4 4"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className={className}
            style={{ imageRendering: 'pixelated' }}
        >
            <rect x="0" y="0" width="4" height="4" fill={color} />
        </svg>
    );
}

export default {
    PlusIcon,
    MinusIcon,
    WalletIcon,
    StarIcon,
    SparkleIcon,
    CoinIcon,
    PixelParticle
};
