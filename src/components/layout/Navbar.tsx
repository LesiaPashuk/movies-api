import { Link, useLocation } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { useTranslation } from 'react-i18next'; // Added missing import
import { filterFavorites, showAll, sortByRating } from '../../state/reducer-for-card';
import '../../i18n/config';

interface NavProps {
  searchValue: string;
  setSearchValue: (val: string) => void;
}

export const Navbar = ({ searchValue, setSearchValue }: NavProps) => {
  const { t, i18n } = useTranslation();
  const dispatch = useDispatch();
  const location = useLocation();
  const isHomePage = location.pathname === "/";

  const toggleLanguage = () => {
    const newLang = i18n.language === 'en' ? 'ru' : 'en';
    i18n.changeLanguage(newLang);
  };

  return (
    <nav className="sticky top-0 z-50 border-b border-white/5 bg-slate-950/80 backdrop-blur-xl px-6 py-4">
      <div className="mx-auto flex max-w-[1800px] items-center justify-between gap-8">
        
        {/* --- Left Side: Logo & Language --- */}
        <div className="flex items-center gap-6">
          <Link to="/" className="flex items-center gap-4 group perspective-1000">
            {/* The Icon Mark */}
            <div className="relative flex h-11 w-11 items-center justify-center overflow-hidden rounded-xl bg-gradient-to-br from-cyan-400 to-cyan-700 shadow-[0_0_20px_rgba(6,182,212,0.4)] transition-all duration-500 group-hover:rotate-[360deg] group-hover:shadow-[0_0_30px_rgba(6,182,212,0.6)]">
              <div className="absolute inset-[1px] rounded-[10px] bg-slate-950/20" />
              <svg viewBox="0 0 24 24" className="relative z-10 h-5 w-5 fill-white" xmlns="http://www.w3.org/2000/svg">
                <path d="M5 3l16 9-16 9V3z" stroke="currentColor" strokeWidth="1" strokeLinejoin="round" />
              </svg>
              <div className="absolute -left-full top-0 h-full w-full bg-gradient-to-r from-transparent via-white/30 to-transparent transition-all duration-1000 group-hover:left-full" />
            </div>

            {/* Typography */}
            <div className="flex flex-col leading-none">
              <div className="flex items-center uppercase">
                <span className="text-2xl font-black tracking-tighter text-white">Movie</span>
                <span className="ml-1 text-2xl font-black tracking-tighter text-cyan-500">Time</span>
              </div>
              <div className="mt-1 flex items-center gap-1.5">
                <div className="h-[2px] w-4 bg-cyan-500 rounded-full" />
                <span className="text-[10px] font-bold tracking-[0.3em] text-slate-500 uppercase">
                  {t('brand_subtext', 'Watch It')}
                </span>
              </div>
            </div>
          </Link>

          {/* Language Toggle Button (Now outside the Link) */}
          <button 
            onClick={toggleLanguage}
            className="hidden sm:block text-[10px] font-black tracking-widest text-slate-400 hover:text-cyan-500 transition-colors px-2.5 py-1.5 border border-white/10 rounded-lg bg-white/5 active:scale-95"
          >
            {i18n.language.toUpperCase()}
          </button>
        </div>

        {/* --- Center: Search & Filters --- */}
        {isHomePage && (
          <div className="hidden lg:flex flex-1 items-center max-w-2xl gap-4">
            <div className="relative w-full">
              <input
                type="text"
                value={searchValue}
                placeholder={t('nav_search', 'Search titles...')}
                className="w-full rounded-full border border-white/10 bg-slate-900/50 py-2 pl-10 pr-4 text-sm text-white placeholder-slate-500 outline-none focus:ring-2 focus:ring-cyan-500/50 transition-all"
                onChange={(e) => setSearchValue(e.target.value)}
              />
              <svg className="absolute left-3.5 top-2.5 h-4 w-4 text-slate-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
            </div>

            <select
              className="rounded-full border border-white/10 bg-slate-900/50 px-4 py-2 text-xs font-bold text-slate-300 outline-none cursor-pointer hover:bg-slate-800 transition-colors"
              onChange={(e) => {
                const val = e.target.value;
                if (val === "favorite") dispatch(filterFavorites());
                else if (val === "min") dispatch(sortByRating("min"));
                else if (val === "max") dispatch(sortByRating("max"));
                else dispatch(showAll());
              }}
            >
              <option value="all">{t('filter_all', 'All Movies')}</option>
              <option value="favorite">{t('filter_fav', 'Favorites')}</option>
              <option value="max">{t('filter_top', 'Top Rated')}</option>
              <option value="min">{t('filter_low', 'Lowest Rated')}</option>
            </select>
          </div>
        )}

        {/* --- Right Side: Action --- */}
        <Link to="/create-card">
          <button className="flex items-center gap-2 rounded-full bg-white px-5 py-2 text-xs font-black text-black hover:bg-cyan-500 hover:text-white transition-all shadow-lg active:scale-95">
            <span className="text-sm">+</span> {t('nav_add', 'ADD MOVIE')}
          </button>
        </Link>
      </div>
    </nav>
  );
};