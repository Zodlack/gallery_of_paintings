import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';

export interface Painting {
  id: number;
  authorId: number;
  locationId: number;
  created: string;
  imageUrl: string;
  name: string;
}

export interface Authors {
  id: number;
  name: string;
}

export interface GalleryLocation {
  id: number;
  location: string;
}

// лимит вывода кол-ва карточек на одной странице
export const GALLERY_LIMIT = 6;

export const galleryApi = createApi({
  reducerPath: 'galleryApi',
  baseQuery: fetchBaseQuery({
    baseUrl: 'https://test-front.framework.team',
  }),
  endpoints: (builder) => ({
    getPaintings: builder.query<
      Painting[],
      { page?: number; limit?: number; q?: string }
    >({
      query: ({ page = 1, limit, q = '' }) => ({
        url: '/paintings',
        params: {
          _page: page,
          _limit: limit,
          q,
        },
      }),
    }),

    // Новый эндпоинт для загрузки всех картин(totalCount придется вычеслять на клиенте)
    getAllPaintings: builder.query<Painting[], void>({
      query: () => '/paintings',
    }),

    getAllAuthors: builder.query<Authors[], void>({
      query: () => '/authors',
    }),

    getAllLocation: builder.query<GalleryLocation[], void>({
      query: () => '/locations',
    }),
  }),
});

export const {
  useGetPaintingsQuery,
  useGetAllPaintingsQuery,
  useGetAllAuthorsQuery,
  useGetAllLocationQuery,
} = galleryApi;
