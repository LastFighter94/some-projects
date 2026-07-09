import { ref } from 'vue';

import Mexory1 from '@/public/placeholder/gz/effective-security/mexoryimages/mexory1.png';
import Mexory2 from '@/public/placeholder/gz/effective-security/mexoryimages/mexory2.png';
import Mexory3 from '@/public/placeholder/gz/effective-security/mexoryimages/mexory3.png';
import Mexory4 from '@/public/placeholder/gz/effective-security/mexoryimages/mexory4.png';
import LastImage from '@/public/placeholder/gz/effective-security/contents-last-image.png';
import Wetskin1 from '@/public/placeholder/gz/effective-security/wetskin/wetskin1.png';
import Wetskin2 from '@/public/placeholder/gz/effective-security/wetskin/wetskin2.png';
import Wetskin3 from '@/public/placeholder/gz/effective-security/wetskin/wetskin3.png';
import Wetskin4 from '@/public/placeholder/gz/effective-security/wetskin/wetskin4.png';
import Wetskin5 from '@/public/placeholder/gz/effective-security/wetskin/wetskin5.png';
import Netlock1 from '@/public/placeholder/gz/effective-security/netlock/netlock1.png';
import Netlock2 from '@/public/placeholder/gz/effective-security/netlock/netlock2.png';
import Netlock3 from '@/public/placeholder/gz/effective-security/netlock/netlock3.png';
import Netlock4 from '@/public/placeholder/gz/effective-security/netlock/netlock4.png';
import Netlock5 from '@/public/placeholder/gz/effective-security/netlock/netlock5.png';
import Vitamin1 from '@/public/placeholder/gz/effective-security/vitamin/vitamin1.png';
import Vitamin2 from '@/public/placeholder/gz/effective-security/vitamin/vitamin2.png';
import Vitamin3 from '@/public/placeholder/gz/effective-security/vitamin/vitamin3.png';
import Vitamin4 from '@/public/placeholder/gz/effective-security/vitamin/vitamin4.png';
import Vitamin5 from '@/public/placeholder/gz/effective-security/vitamin/vitamin5.png';
import Kislota1 from '@/public/placeholder/gz/effective-security/kislota/kislota1.png';
import Kislota2 from '@/public/placeholder/gz/effective-security/kislota/kislota2.png';
import Kislota3 from '@/public/placeholder/gz/effective-security/kislota/kislota3.png';
import Kislota4 from '@/public/placeholder/gz/effective-security/kislota/kislota4.png';
import Kislota5 from '@/public/placeholder/gz/effective-security/kislota/kislota5.png';
import MexorylImage from '@/public/placeholder/gz/effective-security/mexoryl.png';
import WestkinImage from '@/public/placeholder/gz/effective-security/westkin.png';
import NetlockImage from '@/public/placeholder/gz/effective-security/netlock.png';
import VitaminImage from '@/public/placeholder/gz/effective-security/vitamin.png';
import KislotaImage from '@/public/placeholder/gz/effective-security/kislota.png';

export const effectiveFilterImages = ref([
  [
    { id: 1, contentImageUrl: Mexory1 },
    { id: 2, contentImageUrl: Mexory2 },
    { id: 3, contentImageUrl: Mexory3 },
    { id: 4, contentImageUrl: Mexory4 },
    { id: 5, contentImageUrl: LastImage },
  ],
  [
    { id: 1, contentImageUrl: Wetskin1 },
    { id: 2, contentImageUrl: Wetskin2 },
    { id: 3, contentImageUrl: Wetskin3 },
    { id: 4, contentImageUrl: Wetskin4 },
    { id: 5, contentImageUrl: Wetskin5 },
    { id: 6, contentImageUrl: LastImage },
  ],
  [
    { id: 1, contentImageUrl: Netlock1 },
    { id: 2, contentImageUrl: Netlock2 },
    { id: 3, contentImageUrl: Netlock3 },
    { id: 4, contentImageUrl: Netlock4 },
    { id: 5, contentImageUrl: Netlock5 },
    { id: 6, contentImageUrl: LastImage },
  ],
  [
    { id: 1, contentImageUrl: Vitamin1 },
    { id: 2, contentImageUrl: Vitamin2 },
    { id: 2, contentImageUrl: Vitamin3 },
    { id: 2, contentImageUrl: Vitamin4 },
    { id: 2, contentImageUrl: Vitamin5 },
    { id: 6, contentImageUrl: LastImage },
  ],
  [
    { id: 1, contentImageUrl: Kislota1 },
    { id: 2, contentImageUrl: Kislota2 },
    { id: 3, contentImageUrl: Kislota3 },
    { id: 4, contentImageUrl: Kislota4 },
    { id: 5, contentImageUrl: Kislota5 },
    { id: 6, contentImageUrl: LastImage },
  ],
]);

export const effectiveFilterOptions = ref([
  { id: 1, imageUrl: MexorylImage, text: `<p>ФИЛЬТР</p><p>MEXORYL 400</p>` },
  { id: 2, imageUrl: WestkinImage, text: `<p>WETSKIN</p><p>ТЕХНОЛОГИЯ</p>` },
  { id: 3, imageUrl: NetlockImage, text: `<p>NETLOCK</p><p>ТЕХНОЛОГИЯ</p>` },
  { id: 4, imageUrl: VitaminImage, text: `<p>ВИТАМИН E</p>` },
  {
    id: 5,
    imageUrl: KislotaImage,
    text: `<p>НИЗКОМОЛЕКУЛЯРНАЯ</p> <p>ГИАЛУРОНОВАЯ КИСЛОТА</p>`,
  },
]);
