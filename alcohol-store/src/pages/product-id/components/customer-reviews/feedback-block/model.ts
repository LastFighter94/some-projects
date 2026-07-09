import CustomerReviewsImage from '~/assets/images/product/cutomer-reviews/feedback-image.png';
import CustomerReviewsImage1 from '~/assets/images/product/cutomer-reviews/feedback-image1.png';
import CustomerReviewsImage2 from '~/assets/images/product/cutomer-reviews/feedback-image2.png';

export interface IFeedbackGalleryImages {
  id: number | undefined;
  imageUrl: string;
}

export interface IFeedbackGalleryItem {
  id: string | number;
  title: string;
  text: string;
  feedbackText: string;
  images: IFeedbackGalleryImages[];
  rating: number;
}

export const feedbackGallery: IFeedbackGalleryItem[] = [
  {
    id: 0,
    title: 'Игорь Л.',
    text: '0,75 л • 2020',
    feedbackText:
      'В этом вине великолепно все! Начиная от златовласе на этикетке, заканчивая самим вкусом. Тот кто устал от привычных итальянских виноценит по достоинству данное вино. Оно лёгкое, ароматное с привычнымитальянским шармом. Оно может, как скрасить ваше одиночество, так ибыть гвоздём программы в узком кругу ценителей хорошего вина!',
    images: [
      { id: 0, imageUrl: CustomerReviewsImage },
      { id: 1, imageUrl: CustomerReviewsImage1 },
      { id: 2, imageUrl: CustomerReviewsImage2 },
      { id: 2, imageUrl: CustomerReviewsImage2 },
      { id: 2, imageUrl: CustomerReviewsImage2 },
      { id: 2, imageUrl: CustomerReviewsImage2 },
    ],
    rating: 3,
  },
  {
    id: 1,
    title: 'Игорь Л.',
    text: '0,75 л • 2020',
    feedbackText:
      'В этом вине великолепно все! Начиная от златовласе на этикетке, заканчивая самим вкусом. Тот кто устал от привычных итальянских виноценит по достоинству данное вино. Оно лёгкое, ароматное с привычнымитальянским шармом. Оно может, как скрасить ваше одиночество, так ибыть гвоздём программы в узком кругу ценителей хорошего вина!',
    images: [
      { id: 0, imageUrl: CustomerReviewsImage },
      { id: 1, imageUrl: CustomerReviewsImage1 },
      { id: 2, imageUrl: CustomerReviewsImage2 },
    ],
    rating: 5,
  },
  {
    id: 2,
    title: 'Игорь Л.',
    text: '0,75 л • 2020',
    feedbackText:
      'В этом вине великолепно все! Начиная от златовласе на этикетке, заканчивая самим вкусом. Тот кто устал от привычных итальянских виноценит по достоинству данное вино. Оно лёгкое, ароматное с привычнымитальянским шармом. Оно может, как скрасить ваше одиночество, так ибыть гвоздём программы в узком кругу ценителей хорошего вина!',
    images: [
      { id: 0, imageUrl: CustomerReviewsImage },
      { id: 1, imageUrl: CustomerReviewsImage1 },
      { id: 2, imageUrl: CustomerReviewsImage2 },
    ],
    rating: 0,
  },
  {
    id: 3,
    title: 'Игорь Л.',
    text: '0,75 л • 2020',
    feedbackText:
      'В этом вине великолепно все! Начиная от златовласе на этикетке, заканчивая самим вкусом. Тот кто устал от привычных итальянских виноценит по достоинству данное вино. Оно лёгкое, ароматное с привычнымитальянским шармом. Оно может, как скрасить ваше одиночество, так ибыть гвоздём программы в узком кругу ценителей хорошего вина!',
    images: [
      { id: 0, imageUrl: CustomerReviewsImage },
      { id: 1, imageUrl: CustomerReviewsImage1 },
      { id: 2, imageUrl: CustomerReviewsImage2 },
    ],
    rating: 3,
  },
  {
    id: 4,
    title: 'Игорь Л.',
    text: '0,75 л • 2020',
    feedbackText:
      'В этом вине великолепно все! Начиная от златовласе на этикетке, заканчивая самим вкусом. Тот кто устал от привычных итальянских виноценит по достоинству данное вино. Оно лёгкое, ароматное с привычнымитальянским шармом. Оно может, как скрасить ваше одиночество, так ибыть гвоздём программы в узком кругу ценителей хорошего вина!',
    images: [
      { id: 0, imageUrl: CustomerReviewsImage },
      { id: 1, imageUrl: CustomerReviewsImage1 },
      { id: 2, imageUrl: CustomerReviewsImage2 },
    ],
    rating: 5,
  },
  {
    id: 5,
    title: 'Игорь Л.',
    text: '0,75 л • 2020',
    feedbackText:
      'В этом вине великолепно все! Начиная от златовласе на этикетке, заканчивая самим вкусом. Тот кто устал от привычных итальянских виноценит по достоинству данное вино. Оно лёгкое, ароматное с привычнымитальянским шармом. Оно может, как скрасить ваше одиночество, так ибыть гвоздём программы в узком кругу ценителей хорошего вина!',
    images: [
      { id: 0, imageUrl: CustomerReviewsImage },
      { id: 1, imageUrl: CustomerReviewsImage1 },
      { id: 2, imageUrl: CustomerReviewsImage2 },
    ],
    rating: 0,
  },
  {
    id: 6,
    title: 'Игорь Л.',
    text: '0,75 л • 2020',
    feedbackText:
      'В этом вине великолепно все! Начиная от златовласе на этикетке, заканчивая самим вкусом. Тот кто устал от привычных итальянских виноценит по достоинству данное вино. Оно лёгкое, ароматное с привычнымитальянским шармом. Оно может, как скрасить ваше одиночество, так ибыть гвоздём программы в узком кругу ценителей хорошего вина!',
    images: [
      { id: 0, imageUrl: CustomerReviewsImage },
      { id: 1, imageUrl: CustomerReviewsImage1 },
      { id: 2, imageUrl: CustomerReviewsImage2 },
    ],
    rating: 3,
  },
  {
    id: 7,
    title: 'Игорь Л.',
    text: '0,75 л • 2020',
    feedbackText:
      'В этом вине великолепно все! Начиная от златовласе на этикетке, заканчивая самим вкусом. Тот кто устал от привычных итальянских виноценит по достоинству данное вино. Оно лёгкое, ароматное с привычнымитальянским шармом. Оно может, как скрасить ваше одиночество, так ибыть гвоздём программы в узком кругу ценителей хорошего вина!',
    images: [
      { id: 0, imageUrl: CustomerReviewsImage },
      { id: 1, imageUrl: CustomerReviewsImage1 },
      { id: 2, imageUrl: CustomerReviewsImage2 },
    ],
    rating: 5,
  },
  {
    id: 8,
    title: 'Игорь Л.',
    text: '0,75 л • 2020',
    feedbackText:
      'В этом вине великолепно все! Начиная от златовласе на этикетке, заканчивая самим вкусом. Тот кто устал от привычных итальянских виноценит по достоинству данное вино. Оно лёгкое, ароматное с привычнымитальянским шармом. Оно может, как скрасить ваше одиночество, так ибыть гвоздём программы в узком кругу ценителей хорошего вина!',
    images: [
      { id: 0, imageUrl: CustomerReviewsImage },
      { id: 1, imageUrl: CustomerReviewsImage1 },
      { id: 2, imageUrl: CustomerReviewsImage2 },
    ],
    rating: 0,
  },
  {
    id: 8,
    title: 'Игорь Л.',
    text: '0,75 л • 2020',
    feedbackText:
      'В этом вине великолепно все! Начиная от златовласе на этикетке, заканчивая самим вкусом. Тот кто устал от привычных итальянских виноценит по достоинству данное вино. Оно лёгкое, ароматное с привычнымитальянским шармом. Оно может, как скрасить ваше одиночество, так ибыть гвоздём программы в узком кругу ценителей хорошего вина!',
    images: [
      { id: 0, imageUrl: CustomerReviewsImage },
      { id: 1, imageUrl: CustomerReviewsImage1 },
      { id: 2, imageUrl: CustomerReviewsImage2 },
    ],
    rating: 0,
  },
  {
    id: 8,
    title: 'Игорь Л.',
    text: '0,75 л • 2020',
    feedbackText:
      'В этом вине великолепно все! Начиная от златовласе на этикетке, заканчивая самим вкусом. Тот кто устал от привычных итальянских виноценит по достоинству данное вино. Оно лёгкое, ароматное с привычнымитальянским шармом. Оно может, как скрасить ваше одиночество, так ибыть гвоздём программы в узком кругу ценителей хорошего вина!',
    images: [
      { id: 0, imageUrl: CustomerReviewsImage },
      { id: 1, imageUrl: CustomerReviewsImage1 },
      { id: 2, imageUrl: CustomerReviewsImage2 },
    ],
    rating: 0,
  },
];
