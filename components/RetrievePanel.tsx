import React, { useState } from 'react';
import type { StoredContent } from '../types';
import { Button } from './ui/Button';
import { Card } from './ui/Card';
import { Input } from './ui/Input';
import { mockBlockchainService } from '../services/mockBlockchainService';
import { ShieldCheckIcon } from './icons/ShieldCheckIcon';
import { DownloadIcon } from './icons/DownloadIcon';

const RetrievePanel: React.FC = () => {
    const [txHash, setTxHash] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const [retrievedContent, setRetrievedContent] = useState<StoredContent | null>(null);
    const [error, setError] = useState<string | null>(null);
    const [isVerified, setIsVerified] = useState(false);

    const handleRetrieve = async () => {
        if (!txHash.trim()) return;
        setIsLoading(true);
        setError(null);
        setRetrievedContent(null);
        setIsVerified(false);

        try {
            const content = await mockBlockchainService.retrieveContent(txHash);
            setRetrievedContent(content);
            // Simulate verification
            setTimeout(() => {
                const verified = mockBlockchainService.verifyContent(content);
                setIsVerified(verified);
            }, 1000);
        } catch (e: any) {
            setError(e.message);
        } finally {
            setIsLoading(false);
        }
    };
    
    const handleDownload = () => {
        if (!retrievedContent || !(retrievedContent.content instanceof File)) return;
        
        const file = retrievedContent.content;
        const url = URL.createObjectURL(file);
        const a = document.createElement('a');
        a.href = url;
        a.download = retrievedContent.fileName || 'download';
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(url);
    };

    return (
        <div className="space-y-6">
            <Card>
                <div className="flex flex-col sm:flex-row items-end gap-4">
                    <Input
                        label="Transaction Hash or Content ID"
                        id="tx-hash"
                        value={txHash}
                        onChange={(e) => setTxHash(e.target.value)}
                        placeholder="0x... or Qm..."
                    />
                    <Button onClick={handleRetrieve} isLoading={isLoading} disabled={isLoading || !txHash.trim()} className="w-full sm:w-auto">
                        Retrieve Content
                    </Button>
                </div>
            </Card>

            {error && (
                <Card className="border-red-500/50">
                    <p className="text-red-400">{error}</p>
                </Card>
            )}

            {retrievedContent && (
                <Card title="Retrieved Content" className="animate-fade-in-up">
                    <div className="space-y-4">
                        <div className="p-4 bg-gray-light rounded-md font-mono text-sm whitespace-pre-wrap break-words">
                            {typeof retrievedContent.content === 'string' 
                                ? retrievedContent.content 
                                : `File: ${retrievedContent.fileName} (${retrievedContent.fileType})`}
                        </div>

                        {retrievedContent.content instanceof File && (
                            <div>
                                <Button onClick={handleDownload} variant="secondary">
                                    <DownloadIcon className="w-5 h-5 mr-2" />
                                    Download File ({(retrievedContent.content.size / 1024).toFixed(2)} KB)
                                </Button>
                            </div>
                        )}

                        <div className="space-y-3 font-mono text-sm pt-4 border-t border-gray-light">
                            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
                                <span className="text-gray-text">On-chain Hash:</span>
                                <span className="text-white break-all">{retrievedContent.onChainHash}</span>
                            </div>
                            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
                                <span className="text-gray-text">IPFS CID:</span>
                                <span className="text-white break-all">{retrievedContent.ipfsCid}</span>
                            </div>
                        </div>

                        {isVerified && (
                             <div className="mt-4 flex items-center gap-3 p-4 bg-green-500/10 border border-green-500/30 rounded-lg">
                                <ShieldCheckIcon className="w-8 h-8 text-green-400" />
                                <div>
                                    <h4 className="font-bold text-green-400">Provenance Verified</h4>
                                    <p className="text-sm text-green-300/80">Content hash matches the on-chain record. The integrity of the data is confirmed.</p>
                                </div>
                            </div>
                        )}
                    </div>
                </Card>
            )}
        </div>
    );
};

export default RetrievePanel;