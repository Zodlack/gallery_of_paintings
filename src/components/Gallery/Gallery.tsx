import { useState, useEffect } from 'react';
import style from './Gallery.module.scss';
import PrevArrow from '../../assets/img/prev.svg?react';
import NextArrow from '../../assets/img/next.svg?react';
import SearchIcon from '../../assets/img/search.svg?react';
import CloseIcon from '../../assets/img/close.svg?react';
import {
  useGetAllPaintingsQuery,
  useGetAllAuthorsQuery,
  useGetAllLocationQuery,
  GALLERY_LIMIT,
} from '../../api/galleryApi';

import type { Painting } from '../../api/galleryApi';

export default function Gallery() {
  const [page, setPage] = useState<number>(1);
  const [q, setQ] = useState<string>('');
  const [debouncedQ, setDebouncedQ] = useState<string>(''); // значение для запроса после задержки

  useEffect(() => {
    const handler = setTimeout(() => {
      setDebouncedQ(q);
    }, 500);

    return () => clearTimeout(handler);
  }, [q]);

  const { data: allPaintings, isLoading, isError } = useGetAllPaintingsQuery(); // получаем все картины
  const { data: allAuthors } = useGetAllAuthorsQuery(); // получаем имена авторов
  const { data: allLocation } = useGetAllLocationQuery(); // получаем локацю

  if (isLoading) return <p>Загрузка...</p>;
  if (isError) return <p>Ошибка загрузки данных.</p>;

  const filteredPainting = (allPaintings || []).filter((painting) =>
    painting.name.toLowerCase().includes(debouncedQ.toLowerCase()),
  );

  // Когда ничего не найдено
  const isEmpty = filteredPainting?.length === 0 && debouncedQ.trim() !== '';

  // контралируемый инпут
  const onChangeInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    setQ(e.target.value);
    setPage(1);
  };

  // Пагинация
  const totalPages = Math.ceil(filteredPainting.length / GALLERY_LIMIT);
  const start: number = ((page as number) - 1) * (GALLERY_LIMIT as number);
  const currentData: Painting[] = filteredPainting.slice(
    start,
    start + GALLERY_LIMIT,
  );

  const handlePrev = () => page > 1 && setPage(page - 1);
  const handleNext = () => page < totalPages && setPage(page + 1);
  const handleClick = (num: number) => setPage(num);

  // Генерация страниц вида 1 2 3 ... 9
  const getPages = () => {
    const pages: (number | string)[] = [];
    if (totalPages <= 5) {
      for (let i = 1; i <= totalPages; i += 1) pages.push(i);
    } else if (page <= 3) {
      pages.push(1, 2, 3, '...', totalPages);
    } else if (page >= totalPages - 2) {
      pages.push(1, '...', totalPages - 2, totalPages - 1, totalPages);
    } else {
      pages.push(1, '...', page - 1, page, page + 1, '...', totalPages);
    }
    return pages;
  };

  // Получаем автора для каждой картины
  const getAuthor = (authorId: number): string => {
    const author = allAuthors?.find((a) => a.id === authorId);
    return author?.name ?? 'Неизвестный автор';
  };

  // Получаем локацию для каждой картины
  const getLocations = (locationId: number): string => {
    const location = allLocation?.find((l) => l.id === locationId);
    return location?.location ?? 'Неизвестная локация';
  };

  return (
    <div className={style.gallery}>
      <div className={style.gallery__search}>
        <div className={style.gallery__inputContainer}>
          <input
            type="text"
            placeholder="Painting title"
            value={q}
            onChange={onChangeInput}
          />
          <SearchIcon className={style.gallery__searchIcon} />
          {q && (
            <CloseIcon
              className={style.gallery__closeIcon}
              onClick={() => setQ('')}
            />
          )}
        </div>
      </div>

      {isEmpty ? (
        <div className={style.gallery__empty}>
          <h2>
            No matches for <span>{q}</span>
          </h2>
          <p>Please try again with a different spelling or keywords.</p>
        </div>
      ) : (
        <div className={style.gallery__cards}>
          {currentData.map((painting) => (
            <article key={painting.id} className={style.gallery__card}>
              <img
                src={`https://test-front.framework.team${painting.imageUrl}`}
                alt={painting.name}
                loading="lazy"
              />
              <div className={style.gallery__info}>
                <div className={style.gallery__mainInfo}>
                  <h3>{painting.name}</h3>
                  <p>{painting.created}</p>
                </div>
                <div className={style.gallery__hoverInfo}>
                  <h3>{getAuthor(painting.authorId)}</h3>
                  <p>{getLocations(painting.locationId)}</p>
                </div>
              </div>
            </article>
          ))}
        </div>
      )}

      {!isEmpty && totalPages > 1 && (
        <div className={style.gallery__pagination}>
          <button
            type="button"
            className={style.prevButton}
            disabled={page === 1}
            onClick={handlePrev}
          >
            <PrevArrow className={style.prevIcon} />
          </button>

          {getPages().map((p) =>
            p === '...' ? (
              <span key={`dots-${p}`}>...</span>
            ) : (
              <button
                type="button"
                key={`page-${p}-${page}`}
                onClick={() => handleClick(p as number)}
                className={p === page ? style.active : ''}
              >
                {p}
              </button>
            ),
          )}

          <button
            type="button"
            className={style.nextButton}
            disabled={page === totalPages}
            onClick={handleNext}
          >
            <NextArrow className={style.nextIcon} />
          </button>
        </div>
      )}
    </div>
  );
}
