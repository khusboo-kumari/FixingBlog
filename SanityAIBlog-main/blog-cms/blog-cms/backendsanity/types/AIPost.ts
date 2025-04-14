export interface AIPost {
  id?: string;
  topic: string;
  category: string;
  reference?: string;
  blogTitle: string;
  blogImage: string;
  blogText: string;
  blogMetaText: string;
  metaDescription: string;
  urlTitle: string;
  author: string;
  createdAt: string;
  imageUrl?: string;
  imageAsset?: { _type: string; asset: { _ref: string } };
} 