import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import LanguageDetector from 'i18next-browser-languagedetector';

i18n
  .use(LanguageDetector)
  .use(initReactI18next)
  .init({
    fallbackLng: 'en',
    // Change this to true if you want to see console logs for missing keys
    debug: false, 
    interpolation: {
      escapeValue: false, // React already safes from xss
    },
    resources: {
      en: {
        translation: {
          // Navbar & Brand
          brand_subtext: "Watch It",
          nav_search: "Search titles...",
          nav_add: "ADD MOVIE",
          
          // Filters
          filter_all: "All Movies",
          filter_fav: "Favorites",
          filter_top: "Top Rated",
          filter_low: "Lowest Rated",

          // Hero Section
          hero_trending: "Trending Now",
          hero_btn: "WATCH INFO",

          // Library / Grid
          lib_title: "Movie Library",
          lib_results: "Search Results",
          found: "Found",
          total: "Total",
          empty_title: "No Movies Found",

          // Info Page
          back_to_list: "Back to List",
          overview: "Overview",
          watch_now: "Watch Now",
          add_watchlist: "Add to Watchlist",
          add_favorite: "Add Favorite",
          favorited: "Favorited",
          movie_not_found: "Movie not found",
        }
      },
      ru: {
        translation: {
          // Navbar & Brand
          brand_subtext: "Смотри сейчас",
          nav_search: "Поиск по названию...",
          nav_add: "ДОБАВИТЬ",

          // Filters
          filter_all: "Все фильмы",
          filter_fav: "Избранное",
          filter_top: "Топ рейтинга",
          filter_low: "Низкий рейтинг",

          // Hero Section
          hero_trending: "Сейчас в тренде",
          hero_btn: "ПОДРОБНЕЕ",

          // Library / Grid
          lib_title: "Библиотека",
          lib_results: "Результаты поиска",
          found: "Найдено",
          total: "Всего",
          empty_title: "Фильмы не найдены",

          // Info Page
          back_to_list: "Назад к списку",
          overview: "Обзор",
          watch_now: "Смотреть",
          add_watchlist: "В список",
          add_favorite: "В избранное",
          favorited: "В избранном",
          movie_not_found: "Фильм не найден",

          // Add these to both 'en' and 'ru' sections:
footer_mission: "Elevating the cinematic discovery experience...",
footer_navigation: "Navigation",
footer_connect: "Connect",
footer_all_rights: "All rights reserved.",
footer_top_rated: "Top Rated",
        }
      }
    }
  });

export default i18n;