export type MediaType = 'video' | 'audio' | 'visual_essay';

export interface ShelbyBlobMetadata {
  blobId: string;
  blobName: string;
  chunksetSizeBytes: number;
  totalChunks: number;
  merkleRoot: string;
  erasureScheme: 'Clay (16,10)' | 'Reed-Solomon (4,2)';
  storageNetwork: 'Shelbynet' | 'Aptos Testnet';
  txHash?: string;
  storageProvider?: string;
  timestamp: number;
}

export interface Transmission {
  id: string;
  title: string;
  description: string;
  mediaType: MediaType;
  category: string;
  tags: string[];
  duration: string; // e.g. "42:10" or detected MM:SS
  durationSeconds: number;
  thumbnailUrl: string;
  mediaUrl: string; // Shelby stream or video/audio URL
  creatorAddress: string;
  creatorName?: string;
  creatorAvatar?: string;
  views: number;
  tipsTotalApt: number;
  tipCount: number;
  createdAt: number;
  isLive?: boolean;
  liveViewers?: number;
  shelbyMetadata: ShelbyBlobMetadata;
  isUserUploaded?: boolean;
}

export interface TipRecord {
  id: string;
  transmissionId: string;
  transmissionTitle: string;
  senderAddress: string;
  recipientAddress: string;
  amountApt: number;
  amountOctas: string;
  txHash: string;
  timestamp: number;
  note?: string;
}

export interface ToastMessage {
  id: string;
  type: 'success' | 'error' | 'info' | 'loading';
  title: string;
  message: string;
  txHash?: string;
  duration?: number;
}
