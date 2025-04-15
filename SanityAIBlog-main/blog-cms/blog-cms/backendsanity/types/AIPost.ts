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
  mainImage?: {
    _type: 'image';
    asset: {
      _type: 'reference';
      _ref: string;
    };
    hotspot?: {
      x: number;
      y: number;
      height: number;
      width: number;
    };
  };
  imageAsset?: {
    _id: string;
  };
} 