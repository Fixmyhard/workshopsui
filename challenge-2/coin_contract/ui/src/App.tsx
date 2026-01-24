/**
 * 🪙 GAMEFI PIXEL UI - COIN WALLET
 * MORA Coin App dengan tema pixel art
 */

import { useState } from "react";
import { ConnectButton, useCurrentAccount, useSuiClient, useSignAndExecuteTransaction } from "@mysten/dapp-kit";
import { Transaction } from "@mysten/sui/transactions";

import "./App.css";

// Components
import { ParticleBackground } from "./components/ParticleBackground";

// Contract Configuration
const PACKAGE_ID = "0x694fe8fde7ed87a72b717fcc80723741848dda0207619ae7846a26d9b8a4136c";
const TREASURY_CAP_ID = "0xaf93490925a07967e2b7ffebb3fa5cbfc6928db0c4ac8f318d2b01bb5a5b319c";
const COIN_TYPE = `${PACKAGE_ID}::coin_module::COIN_MODULE`;

// SVG Icons
function CoinIcon({ size = 48, className = '' }: { size?: number; className?: string }) {
    return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className} style={{ imageRendering: 'pixelated' }}>
            <circle cx="12" cy="12" r="10" fill="#ffaa00" stroke="#ffd700" strokeWidth="2" />
            <circle cx="12" cy="12" r="6" fill="#ffd700" />
            <text x="12" y="16" textAnchor="middle" fill="#b8860b" fontFamily="monospace" fontSize="10" fontWeight="bold">$</text>
        </svg>
    );
}

function MintIcon({ size = 28 }: { size?: number }) {
    return (
        <svg width={size} height={size} viewBox="0 0 16 16" fill="currentColor" style={{ imageRendering: 'pixelated' }}>
            <rect x="7" y="2" width="2" height="12" />
            <rect x="2" y="7" width="12" height="2" />
        </svg>
    );
}

function BurnIcon({ size = 28 }: { size?: number }) {
    return (
        <svg width={size} height={size} viewBox="0 0 16 16" fill="currentColor" style={{ imageRendering: 'pixelated' }}>
            <path d="M8 2 Q6 6 8 8 Q10 6 8 2 M6 8 Q4 10 6 14 L10 14 Q12 10 10 8 Q8 10 6 8" />
        </svg>
    );
}

function WalletIcon({ size = 48 }: { size?: number }) {
    return (
        <svg width={size} height={size} viewBox="0 0 16 16" fill="none" style={{ imageRendering: 'pixelated' }}>
            <rect x="1" y="4" width="14" height="10" fill="#4da2ff" />
            <rect x="2" y="5" width="12" height="8" fill="#0a0a0f" />
            <rect x="2" y="2" width="10" height="2" fill="#4da2ff" />
            <rect x="11" y="8" width="4" height="4" fill="#4da2ff" />
            <rect x="12" y="9" width="2" height="2" fill="#0a0a0f" />
        </svg>
    );
}

function App() {
    const currentAccount = useCurrentAccount();
    const suiClient = useSuiClient();
    const { mutate: signAndExecute, isPending } = useSignAndExecuteTransaction();

    // State
    const [balance, setBalance] = useState<string>("0");
    const [mintAmount, setMintAmount] = useState<string>("1");
    const [showMintInput, setShowMintInput] = useState(false);
    const [status, setStatus] = useState<{ type: 'info' | 'success' | 'error'; message: string } | null>(null);
    const [isLoading, setIsLoading] = useState(false);

    // Fetch balance
    const fetchBalance = async () => {
        if (!currentAccount) return;

        try {
            const coins = await suiClient.getCoins({
                owner: currentAccount.address,
                coinType: COIN_TYPE,
            });

            const totalBalance = coins.data.reduce((sum, coin) => sum + BigInt(coin.balance), BigInt(0));
            // Convert to display format (divide by 10^6 for 6 decimals)
            const displayBalance = (Number(totalBalance) / 1_000_000).toFixed(2);
            setBalance(displayBalance);
        } catch (error) {
            console.error("Error fetching balance:", error);
            setBalance("0");
        }
    };

    // Initial balance fetch
    useState(() => {
        if (currentAccount) {
            fetchBalance();
        }
    });

    // Mint coins
    const handleMint = async () => {
        if (!currentAccount) return;

        const amount = parseFloat(mintAmount);
        if (isNaN(amount) || amount <= 0) {
            setStatus({ type: 'error', message: 'Invalid amount!' });
            return;
        }

        setIsLoading(true);
        setStatus({ type: 'info', message: 'Minting coins...' });

        try {
            const tx = new Transaction();
            const mintAmountInUnits = Math.floor(amount * 1_000_000); // Convert to smallest unit

            tx.moveCall({
                target: `${PACKAGE_ID}::coin_module::mint`,
                arguments: [
                    tx.object(TREASURY_CAP_ID),
                    tx.pure.u64(mintAmountInUnits),
                ],
            });

            signAndExecute(
                { transaction: tx },
                {
                    onSuccess: () => {
                        setStatus({ type: 'success', message: `Minted ${amount} MORA!` });
                        setShowMintInput(false);
                        setTimeout(() => {
                            fetchBalance();
                            setStatus(null);
                        }, 2000);
                    },
                    onError: (error) => {
                        setStatus({ type: 'error', message: error.message || 'Mint failed!' });
                    },
                }
            );
        } catch (error) {
            setStatus({ type: 'error', message: 'Transaction failed!' });
        } finally {
            setIsLoading(false);
        }
    };

    // Render connect prompt
    const renderConnectPrompt = () => (
        <div className="connect-prompt fade-in">
            <WalletIcon size={64} className="prompt-icon" />
            <h2 style={{ color: 'var(--color-text-secondary)' }}>CONNECT WALLET</h2>
            <p>Connect your Sui wallet to manage your MORA coins</p>
            <ConnectButton />
        </div>
    );

    // Render main wallet interface
    const renderWallet = () => (
        <div className="scale-in">
            {/* Balance Display */}
            <div className="balance-display">
                <span className="balance-label">YOUR BALANCE</span>
                <span className="balance-value">{balance}</span>
                <span className="balance-symbol">MORA</span>
            </div>

            {/* Coin Info */}
            <div className="coin-info">
                <div className="coin-info-item">
                    <span className="coin-info-label">SYMBOL</span>
                    <span className="coin-info-value">MORA</span>
                </div>
                <div className="coin-info-item">
                    <span className="coin-info-label">DECIMALS</span>
                    <span className="coin-info-value">6</span>
                </div>
                <div className="coin-info-item">
                    <span className="coin-info-label">NAME</span>
                    <span className="coin-info-value">Mora Coin</span>
                </div>
                <div className="coin-info-item">
                    <span className="coin-info-label">NETWORK</span>
                    <span className="coin-info-value">Testnet</span>
                </div>
            </div>

            {/* Action Buttons */}
            <div className="action-buttons">
                <button
                    className="action-btn mint"
                    onClick={() => setShowMintInput(!showMintInput)}
                    title="Mint new coins"
                >
                    <MintIcon />
                    <span>MINT</span>
                </button>

                <button
                    className="action-btn burn"
                    onClick={() => setStatus({ type: 'info', message: 'Burn via CLI: sui client call --function burn' })}
                    title="Burn coins"
                >
                    <BurnIcon />
                    <span>BURN</span>
                </button>

                <button
                    className="action-btn transfer"
                    onClick={fetchBalance}
                    title="Refresh balance"
                >
                    <span style={{ fontSize: '1.5rem' }}>↻</span>
                    <span>REFRESH</span>
                </button>
            </div>

            {/* Mint Input */}
            {showMintInput && (
                <div className="mint-input-container fade-in">
                    <span className="mint-input-label">MINT AMOUNT (MORA)</span>
                    <div className="mint-input-row">
                        <input
                            type="number"
                            className="mint-input"
                            value={mintAmount}
                            onChange={(e) => setMintAmount(e.target.value)}
                            placeholder="1"
                            min="0.000001"
                            step="0.1"
                        />
                        <button
                            className="mint-submit-btn"
                            onClick={handleMint}
                            disabled={isPending || isLoading}
                        >
                            {isPending || isLoading ? '...' : 'MINT'}
                        </button>
                    </div>
                </div>
            )}

            {/* Status Message */}
            {status && (
                <div className={`status-message ${status.type}`}>
                    {status.message}
                </div>
            )}
        </div>
    );

    return (
        <div className="gamefi-container">
            {/* Animated Particle Background */}
            <ParticleBackground />

            {/* Header */}
            <header className="pixel-header">
                <div className="header-logo">
                    <CoinIcon size={40} className="coin-logo" />
                    <span className="header-brand">MORA WALLET</span>
                </div>

                {currentAccount && <ConnectButton />}
            </header>

            {/* Main Game Panel */}
            <main className="game-panel">
                {/* Corner Decorations */}
                <div className="corner-deco top-left"></div>
                <div className="corner-deco top-right"></div>
                <div className="corner-deco bottom-left"></div>
                <div className="corner-deco bottom-right"></div>

                {/* Title */}
                <h1 className="neon-title">MORA COIN</h1>
                <p className="neon-subtitle">GENSHIN TEYVAT CURRENCY</p>

                {/* Dynamic Content */}
                {currentAccount ? renderWallet() : renderConnectPrompt()}
            </main>

            {/* Footer */}
            <footer className="pixel-footer">
                BUILT ON{' '}
                <a href="https://sui.io" target="_blank" rel="noopener noreferrer">
                    SUI NETWORK
                </a>
                {' '}| WORKSHOP UNSUR 2026
            </footer>
        </div>
    );
}

export default App;
