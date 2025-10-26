
import { MOCK_API_DELAY } from '../constants';
import type { Transaction, StoredContent, TransactionType } from '../types';

const generateHash = (length: number) => {
  let result = '';
  const characters = 'abcdefghijklmnopqrstuvwxyz0123456789';
  const charactersLength = characters.length;
  for (let i = 0; i < length; i++) {
    result += characters.charAt(Math.floor(Math.random() * charactersLength));
  }
  return result;
};

// In-memory storage to simulate the blockchain state
const mockStorage = new Map<string, StoredContent>();

export const mockBlockchainService = {
  storeContent: (content: string | File): Promise<{ transaction: Transaction; storedContent: StoredContent }> => {
    return new Promise(resolve => {
      setTimeout(() => {
        const txHash = `0x${generateHash(64)}`;
        const onChainHash = `0x${generateHash(64)}`;
        const ipfsCid = `Qm${generateHash(44)}`;
        
        let storedContent: StoredContent = {
            txHash,
            content,
            onChainHash,
            ipfsCid
        };

        if (content instanceof File) {
            storedContent = {
                ...storedContent,
                fileName: content.name,
                fileType: content.type,
                fileSize: content.size,
            }
        }

        const transaction: Transaction = {
          id: txHash.substring(2),
          type: 'STORE',
          contentHash: onChainHash.substring(2, 22),
          blockNumber: Math.floor(Date.now() / 10000),
          timestamp: Date.now(),
          status: 'PENDING',
        };

        mockStorage.set(txHash, storedContent);
        mockStorage.set(ipfsCid, storedContent); // also allow retrieval by CID

        resolve({ transaction, storedContent });
      }, MOCK_API_DELAY);
    });
  },

  retrieveContent: (id: string): Promise<StoredContent> => {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        const content = mockStorage.get(id);
        if (content) {
          resolve(content);
        } else {
            // Try to find a partial match for demonstration
            for (const [key, value] of mockStorage.entries()) {
                if (key.startsWith(id)) {
                    resolve(value);
                    return;
                }
            }
          reject(new Error('Content not found. Invalid transaction hash or content ID.'));
        }
      }, MOCK_API_DELAY);
    });
  },

  verifyContent: (content: StoredContent): boolean => {
    // In a real scenario, this would re-calculate the hash of the content
    // and compare it with the `onChainHash`. Here, we just simulate success.
    return content.onChainHash.startsWith('0x');
  },
  
  generateFakeTransaction: (isConfirmed = false): Transaction => {
    const types: TransactionType[] = ['STORE', 'CONTRACT_CALL', 'RETRIEVE'];
    return {
        id: generateHash(64),
        type: types[Math.floor(Math.random() * types.length)],
        contentHash: generateHash(20),
        blockNumber: Math.floor(Date.now() / 10000) - Math.floor(Math.random() * 100),
        timestamp: Date.now() - Math.floor(Math.random() * 30000),
        status: isConfirmed ? 'CONFIRMED' : 'PENDING'
    }
  }
};
