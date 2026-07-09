import ArtraImage from '@/public/placeholder/global/artra/artra.jpg';
import KalciD3Image from '@/public/placeholder/global/artra/kalci-d3.jpg';
import VitrumImage from '@/public/placeholder/global/artra/vitrum.jpg';

export interface IArtraGallery {
  id: number;
  imageUrl: string;
  url: string;
}

export const artraGallery: IArtraGallery[] = [
  {
    id: 0,
    imageUrl: ArtraImage,
    url: 'artra-tab-p-pl-ob-120-35337',
  },
  {
    id: 1,
    imageUrl: KalciD3Image,
    url: 'kalcij-d3-nikomed-forte-tab-zhev-120-4781',
  },
  {
    id: 2,
    imageUrl: VitrumImage,
    url: 'vitrum-immunaktiv-tabl-n60-338206',
  },
];
