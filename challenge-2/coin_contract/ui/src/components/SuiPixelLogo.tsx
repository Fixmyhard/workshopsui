/**
 * 🎮 SuiPixelLogo Component
 * Custom SVG logo bergaya pixel art untuk Sui Network
 * Dibuat manual tanpa template AI
 */

interface SuiPixelLogoProps {
    size?: number;
    className?: string;
}

export function SuiPixelLogo({ size = 64, className = '' }: SuiPixelLogoProps) {
    return (
        <svg
            width={size}
            height={size}
            viewBox="0 0 32 32"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className={`sui-pixel-logo ${className}`}
            style={{ imageRendering: 'pixelated' }}
        >
            {/* Background Circle - Pixel Style */}
            <rect x="10" y="2" width="12" height="2" fill="#4da2ff" />
            <rect x="6" y="4" width="4" height="2" fill="#4da2ff" />
            <rect x="22" y="4" width="4" height="2" fill="#4da2ff" />
            <rect x="4" y="6" width="2" height="4" fill="#4da2ff" />
            <rect x="26" y="6" width="2" height="4" fill="#4da2ff" />
            <rect x="2" y="10" width="2" height="12" fill="#4da2ff" />
            <rect x="28" y="10" width="2" height="12" fill="#4da2ff" />
            <rect x="4" y="22" width="2" height="4" fill="#4da2ff" />
            <rect x="26" y="22" width="2" height="4" fill="#4da2ff" />
            <rect x="6" y="26" width="4" height="2" fill="#4da2ff" />
            <rect x="22" y="26" width="4" height="2" fill="#4da2ff" />
            <rect x="10" y="28" width="12" height="2" fill="#4da2ff" />

            {/* Inner Fill */}
            <rect x="6" y="6" width="20" height="20" fill="#0d1b2a" />

            {/* S Letter - Pixel Style */}
            <rect x="10" y="9" width="12" height="2" fill="#00ffff" />
            <rect x="10" y="11" width="2" height="4" fill="#00ffff" />
            <rect x="10" y="15" width="12" height="2" fill="#00ffff" />
            <rect x="20" y="17" width="2" height="4" fill="#00ffff" />
            <rect x="10" y="21" width="12" height="2" fill="#00ffff" />

            {/* Glow Effect Pixels */}
            <rect x="8" y="8" width="2" height="2" fill="#00ffff" opacity="0.3" />
            <rect x="22" y="8" width="2" height="2" fill="#00ffff" opacity="0.3" />
            <rect x="8" y="22" width="2" height="2" fill="#00ffff" opacity="0.3" />
            <rect x="22" y="22" width="2" height="2" fill="#00ffff" opacity="0.3" />
        </svg>
    );
}

export default SuiPixelLogo;
