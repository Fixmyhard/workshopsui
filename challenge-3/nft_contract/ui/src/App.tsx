/**
 * 🎨 NFT MINTER UI - SUI WORKSHOP
 * Simple NFT Minting Interface
 */

import { useState } from "react";
import { ConnectButton, useCurrentAccount, useSignAndExecuteTransaction } from "@mysten/dapp-kit";
import { Transaction } from "@mysten/sui/transactions";
import { useNetworkVariable } from "./networkConfig";
import "./App.css";

// Contract Configuration
const PACKAGE_ID = "0xf9b061aa69ab35f3ea8f9dff5c47713fc7d5f5b35a1bc6859e03f619c4296e45"; // Replace with your package ID

// SVG Icons
function NFTIcon({ size = 48 }: { size?: number }) {
    return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" style={{ imageRendering: 'pixelated' }}>
            <rect x="2" y="2" width="20" height="20" fill="#9d4edd" stroke="#e0aaff" strokeWidth="2" />
            <rect x="5" y="8" width="5" height="5" fill="#e0aaff" />
            <rect x="14" y="8" width="5" height="5" fill="#e0aaff" />
            <rect x="7" y="15" width="10" height="2" fill="#e0aaff" />
        </svg>
    );
}

function MintIcon({ size = 20 }: { size?: number }) {
    return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" style={{ imageRendering: 'pixelated' }}>
            <rect x="11" y="4" width="2" height="16" />
            <rect x="4" y="11" width="16" height="2" />
        </svg>
    );
}

export default function App() {
    const account = useCurrentAccount();
    const { mutate: signAndExecute } = useSignAndExecuteTransaction();
    const packageId = useNetworkVariable("packageId") || PACKAGE_ID;

    // Form states
    const [nftName, setNftName] = useState("");
    const [nftDescription, setNftDescription] = useState("");
    const [nftImageUrl, setNftImageUrl] = useState("");
    const [isLoading, setIsLoading] = useState(false);
    const [successMessage, setSuccessMessage] = useState("");
    const [errorMessage, setErrorMessage] = useState("");

    const handleMintNFT = async () => {
        if (!account) {
            setErrorMessage("Please connect your wallet first");
            return;
        }

        if (!nftName || !nftDescription || !nftImageUrl) {
            setErrorMessage("Please fill in all fields");
            return;
        }

        if (!packageId) {
            setErrorMessage("Please set your package ID in networkConfig.ts");
            return;
        }

        setIsLoading(true);
        setErrorMessage("");
        setSuccessMessage("");

        try {
            const tx = new Transaction();

            tx.moveCall({
                target: `${packageId}::nft_module::mint`,
                arguments: [
                    tx.pure.string(nftName),
                    tx.pure.string(nftDescription),
                    tx.pure.string(nftImageUrl),
                ],
            });

            signAndExecute(
                { transaction: tx },
                {
                    onSuccess: (result) => {
                        setSuccessMessage(`NFT minted successfully! TX: ${result.digest}`);
                        setNftName("");
                        setNftDescription("");
                        setNftImageUrl("");
                        setIsLoading(false);
                    },
                    onError: (error) => {
                        setErrorMessage(`Error: ${error.message}`);
                        setIsLoading(false);
                    },
                }
            );
        } catch (error) {
            setErrorMessage(`Error: ${error instanceof Error ? error.message : String(error)}`);
            setIsLoading(false);
        }
    };

    return (
        <div className="app-container">
            <div className="stars-background">
                {[...Array(50)].map((_, i) => (
                    <div key={i} className="star" style={{
                        left: `${Math.random() * 100}%`,
                        top: `${Math.random() * 100}%`,
                        animationDelay: `${Math.random() * 3}s`
                    }} />
                ))}
            </div>

            <main className="main-content">
                {/* Header */}
                <header className="header">
                    <div className="header-left">
                        <div className="logo">
                            <NFTIcon size={40} />
                            <h1>NFT Minter</h1>
                        </div>
                    </div>
                    <div className="header-right">
                        <ConnectButton />
                    </div>
                </header>

                {/* Content */}
                <div className="content">
                    {!account ? (
                        <div className="empty-state">
                            <NFTIcon size={80} />
                            <h2>Welcome to NFT Minter</h2>
                            <p>Connect your wallet to start creating NFTs</p>
                        </div>
                    ) : (
                        <div className="mint-card">
                            <h2>Create Your NFT</h2>
                            <p className="subtitle">Fill in the details and mint a new NFT</p>

                            <form className="form" onSubmit={(e) => { e.preventDefault(); handleMintNFT(); }}>
                                <div className="form-group">
                                    <label htmlFor="name">NFT Name</label>
                                    <input
                                        id="name"
                                        type="text"
                                        placeholder="Enter NFT name"
                                        value={nftName}
                                        onChange={(e) => setNftName(e.target.value)}
                                        disabled={isLoading}
                                    />
                                </div>

                                <div className="form-group">
                                    <label htmlFor="description">Description</label>
                                    <textarea
                                        id="description"
                                        placeholder="Describe your NFT"
                                        value={nftDescription}
                                        onChange={(e) => setNftDescription(e.target.value)}
                                        disabled={isLoading}
                                        rows={4}
                                    />
                                </div>

                                <div className="form-group">
                                    <label htmlFor="imageUrl">Image URL</label>
                                    <input
                                        id="imageUrl"
                                        type="url"
                                        placeholder="https://example.com/image.png"
                                        value={nftImageUrl}
                                        onChange={(e) => setNftImageUrl(e.target.value)}
                                        disabled={isLoading}
                                    />
                                </div>

                                {nftImageUrl && (
                                    <div className="image-preview">
                                        <h4>Preview</h4>
                                        <img src={nftImageUrl} alt="NFT Preview" onError={() => setErrorMessage("Failed to load image")} />
                                    </div>
                                )}

                                <button
                                    className="mint-button"
                                    type="submit"
                                    disabled={isLoading || !nftName || !nftDescription || !nftImageUrl}
                                >
                                    <MintIcon />
                                    {isLoading ? "Minting..." : "Mint NFT"}
                                </button>
                            </form>

                            {successMessage && (
                                <div className="message success-message">
                                    ✓ {successMessage}
                                </div>
                            )}

                            {errorMessage && (
                                <div className="message error-message">
                                    ✗ {errorMessage}
                                </div>
                            )}
                        </div>
                    )}
                </div>

                {/* Footer */}
                <footer className="footer">
                    <p>Sui Workshop - NFT Challenge</p>
                </footer>
            </main>
        </div>
    );
}
