
import React, { useState, useCallback, useRef } from 'react';
import type { StoredContent, Transaction } from '../types';
import { Button } from './ui/Button';
import { Card } from './ui/Card';
import { UploadIcon } from './icons/UploadIcon';
import { DocumentTextIcon } from './icons/DocumentTextIcon';
import { CheckCircleIcon } from './icons/CheckCircleIcon';
import { mockBlockchainService } from '../services/mockBlockchainService';

interface StorePanelProps {
  onStore: (tx: Transaction, content: StoredContent) => void;
  latestStoredContent: StoredContent | null;
}

const StorePanel: React.FC<StorePanelProps> = ({ onStore, latestStoredContent }) => {
  const [contentType, setContentType] = useState<'text' | 'file'>('text');
  const [textContent, setTextContent] = useState('');
  const [file, setFile] = useState<File | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [storageMethod, setStorageMethod] = useState<'on-chain' | 'off-chain'>('off-chain');
  
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setFile(e.target.files[0]);
    }
  };
  
  const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
        setFile(e.dataTransfer.files[0]);
        setContentType('file');
    }
  };

  const handleSubmit = async () => {
    setIsLoading(true);
    const contentToStore = contentType === 'text' ? textContent : file;
    if (!contentToStore) {
        setIsLoading(false);
        return;
    }
    
    const { transaction, storedContent } = await mockBlockchainService.storeContent(contentToStore);
    onStore(transaction, storedContent);

    setTimeout(() => {
        setIsLoading(false);
        setTextContent('');
        setFile(null);
    }, 4500); // Match confirmation delay
  };

  const isSubmitDisabled = isLoading || (contentType === 'text' ? !textContent.trim() : !file);

  return (
    <div className="space-y-6">
      <Card>
        <div className="space-y-4">
          <div className="flex items-center space-x-4">
            <button onClick={() => setContentType('text')} className={`px-4 py-2 rounded-md text-sm font-medium ${contentType === 'text' ? 'bg-brand-secondary text-white' : 'bg-gray-light text-gray-text'}`}>Text</button>
            <button onClick={() => setContentType('file')} className={`px-4 py-2 rounded-md text-sm font-medium ${contentType === 'file' ? 'bg-brand-secondary text-white' : 'bg-gray-light text-gray-text'}`}>File</button>
          </div>
          
          {contentType === 'text' ? (
            <textarea
              value={textContent}
              onChange={(e) => setTextContent(e.target.value)}
              placeholder="Enter arbitrary content to store on-chain..."
              className="w-full h-40 bg-gray-light border border-gray-light rounded-md p-4 text-white placeholder-gray-text focus:outline-none focus:ring-2 focus:ring-brand-secondary transition-colors font-mono"
            />
          ) : (
             <div 
                onDragOver={(e) => e.preventDefault()} 
                onDrop={handleDrop}
                className="flex justify-center items-center w-full"
            >
                <div onClick={() => fileInputRef.current?.click()} className="flex flex-col items-center justify-center w-full h-40 border-2 border-gray-light border-dashed rounded-lg cursor-pointer bg-gray-light/50 hover:bg-gray-light/80 transition-colors">
                    <div className="flex flex-col items-center justify-center pt-5 pb-6">
                        {file ? (
                            <>
                                <DocumentTextIcon className="w-10 h-10 mb-3 text-brand-primary" />
                                <p className="mb-2 text-sm text-white"><span className="font-semibold">{file.name}</span></p>
                                <p className="text-xs text-gray-text">{(file.size / 1024).toFixed(2)} KB</p>
                            </>
                        ) : (
                            <>
                                <UploadIcon className="w-10 h-10 mb-3 text-gray-text" />
                                <p className="mb-2 text-sm text-gray-text"><span className="font-semibold text-white">Click to upload</span> or drag and drop</p>
                                <p className="text-xs text-gray-text">Any file up to 5MB (simulated)</p>
                            </>
                        )}
                    </div>
                    <input ref={fileInputRef} id="dropzone-file" type="file" className="hidden" onChange={handleFileChange} />
                </div>
            </div> 
          )}

          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
             <div className="flex items-center space-x-4">
                 <span className="text-sm font-medium text-gray-text">Storage:</span>
                 <button onClick={() => setStorageMethod('off-chain')} className={`px-3 py-1.5 rounded-md text-xs font-medium ${storageMethod === 'off-chain' ? 'bg-brand-primary/20 text-brand-primary' : 'bg-gray-light text-gray-text'}`}>IPFS (Off-chain)</button>
                 <button onClick={() => setStorageMethod('on-chain')} className={`px-3 py-1.5 rounded-md text-xs font-medium ${storageMethod === 'on-chain' ? 'bg-brand-primary/20 text-brand-primary' : 'bg-gray-light text-gray-text'}`}>Direct (On-chain)</button>
            </div>
            <Button onClick={handleSubmit} isLoading={isLoading} disabled={isSubmitDisabled}>
              {isLoading ? 'Broadcasting...' : 'Store on Chain'}
            </Button>
          </div>
        </div>
      </Card>
      
      {latestStoredContent && (
        <Card title="Last Stored Content" className="animate-fade-in-up">
            <div className="space-y-3 font-mono text-sm">
                <div className="flex items-center justify-between">
                    <span className="text-gray-text">Status:</span>
                    <span className="flex items-center gap-2 text-green-400">
                        <CheckCircleIcon className="w-5 h-5" /> Confirmed
                    </span>
                </div>
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
                    <span className="text-gray-text">Transaction Hash:</span>
                    <span className="text-brand-secondary break-all">{latestStoredContent.txHash}</span>
                </div>
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
                    <span className="text-gray-text">On-chain Hash:</span>
                    <span className="text-white break-all">{latestStoredContent.onChainHash}</span>
                </div>
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
                    <span className="text-gray-text">IPFS CID:</span>
                    <span className="text-white break-all">{latestStoredContent.ipfsCid}</span>
                </div>
                 {latestStoredContent.fileName && (
                     <div className="flex items-center justify-between pt-2 border-t border-gray-light">
                        <span className="text-gray-text">File Info:</span>
                        <span className="text-white">{latestStoredContent.fileName} ({(latestStoredContent.fileSize! / 1024).toFixed(2)} KB)</span>
                    </div>
                 )}
            </div>
        </Card>
      )}
    </div>
  );
};

export default StorePanel;
