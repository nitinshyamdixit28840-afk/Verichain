
export type TransactionStatus = 'PENDING' | 'CONFIRMED' | 'FAILED';
export type TransactionType = 'STORE' | 'RETRIEVE' | 'CONTRACT_CALL';

export interface Transaction {
  id: string;
  type: TransactionType;
  contentHash: string;
  blockNumber: number;
  timestamp: number;
  status: TransactionStatus;
}

export interface StoredContent {
  txHash: string;
  content: string | File;
  ipfsCid: string;
  onChainHash: string;
  fileName?: string;
  fileType?: string;
  fileSize?: number;
}
