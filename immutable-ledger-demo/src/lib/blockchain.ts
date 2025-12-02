import CryptoJS from 'crypto-js';

export interface Entry {
  id: number;
  content: string;
  hash: string;
  timestamp: Date;
}

export interface MerkleNode {
  hash: string;
  left?: MerkleNode;
  right?: MerkleNode;
  isLeaf: boolean;
  content?: string;
}

export interface BlockchainAnchor {
  merkleRoot: string;
  transactionHash: string;
  timestamp: Date;
  blockNumber: number;
}

// SHA-256 hash function
export function sha256(data: string): string {
  return CryptoJS.SHA256(data).toString(CryptoJS.enc.Hex);
}

// Build Merkle tree from hashes
export function buildMerkleTree(hashes: string[]): MerkleNode | null {
  if (hashes.length === 0) return null;

  // Create leaf nodes
  let nodes: MerkleNode[] = hashes.map(hash => ({
    hash,
    isLeaf: true,
  }));

  // If odd number of nodes, duplicate the last one
  while (nodes.length > 1) {
    const newLevel: MerkleNode[] = [];
    
    for (let i = 0; i < nodes.length; i += 2) {
      const left = nodes[i];
      const right = nodes[i + 1] || nodes[i]; // Duplicate last if odd
      
      const combinedHash = sha256(left.hash + right.hash);
      newLevel.push({
        hash: combinedHash,
        left,
        right: nodes[i + 1] ? right : undefined,
        isLeaf: false,
      });
    }
    
    nodes = newLevel;
  }

  return nodes[0];
}

// Get Merkle root
export function getMerkleRoot(hashes: string[]): string {
  const tree = buildMerkleTree(hashes);
  return tree?.hash || '';
}

// Generate Merkle proof for a specific index
export function getMerkleProof(hashes: string[], index: number): { hash: string; position: 'left' | 'right' }[] {
  if (hashes.length === 0 || index >= hashes.length) return [];

  const proof: { hash: string; position: 'left' | 'right' }[] = [];
  let currentIndex = index;
  let currentHashes = [...hashes];

  while (currentHashes.length > 1) {
    // Pad with duplicate if odd
    if (currentHashes.length % 2 === 1) {
      currentHashes.push(currentHashes[currentHashes.length - 1]);
    }

    const siblingIndex = currentIndex % 2 === 0 ? currentIndex + 1 : currentIndex - 1;
    const position = currentIndex % 2 === 0 ? 'right' : 'left';

    proof.push({
      hash: currentHashes[siblingIndex],
      position,
    });

    // Move to parent level
    const newHashes: string[] = [];
    for (let i = 0; i < currentHashes.length; i += 2) {
      newHashes.push(sha256(currentHashes[i] + currentHashes[i + 1]));
    }
    currentHashes = newHashes;
    currentIndex = Math.floor(currentIndex / 2);
  }

  return proof;
}

// Verify Merkle proof
export function verifyMerkleProof(
  hash: string,
  proof: { hash: string; position: 'left' | 'right' }[],
  root: string
): boolean {
  let computedHash = hash;

  for (const { hash: proofHash, position } of proof) {
    if (position === 'left') {
      computedHash = sha256(proofHash + computedHash);
    } else {
      computedHash = sha256(computedHash + proofHash);
    }
  }

  return computedHash === root;
}

// Generate mock transaction hash
export function generateTransactionHash(): string {
  return '0x' + sha256(Date.now().toString() + Math.random().toString()).substring(0, 64);
}

// Generate mock block number
export function generateBlockNumber(): number {
  return Math.floor(19000000 + Math.random() * 100000);
}
