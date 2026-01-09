import React, { useCallback, useEffect, useState } from "react";
import { Card } from "../card/Card";
import { useDispatch, useSelector } from "react-redux";
import { RootStateType } from "../../store/store";
import { addCardAC, allMoviesAC, changeFavoriteStatusAC, onlyFavoriteAC, removeCardAC, sortVoteAverageMaxAC, sortVoteAverageMinAC } from '../../state/reducer-for-card';
import { loadPopularMovies } from "../../api/tmdb";
import { Link } from "react-router-dom";

export const CardList = React.memo(function() {
    const dispatch = useDispatch();
    const cardList = useSelector((state: RootStateType) => state.cards.cardList);
    const cardListHistory = useSelector((state: RootStateType) => state.cards.cardListHistory);
    
    const [hasInitialLoad, setHasInitialLoad] = useState(false);
    const [searchValue, setSearchValue] = useState("");

    const removeCard = useCallback((id: string) => dispatch(removeCardAC(id)), [dispatch]);
    const changeFavoriteStatus = useCallback((fav: boolean, id: string) => dispatch(changeFavoriteStatusAC(fav, id)), [dispatch]);

    useEffect(() => {
        if (!hasInitialLoad) {
            loadPopularMovies().then(movies => {
                if (cardList.length === 0 && cardListHistory.length === 0) {
                    movies.forEach(movie => {
                        dispatch(addCardAC(movie.title, movie.overview, `https://image.tmdb.org/t/p/w500${movie.poster_path}`, movie.release_date, movie.vote_average, movie.original_language, movie.original_title, false));
                    });
                }
                setHasInitialLoad(true);
            });
        }
    }, [dispatch, hasInitialLoad, cardList.length, cardListHistory.length]);

    const filterCard = cardList.filter(card => card.title.toLowerCase().includes(searchValue.toLowerCase()));

    return (
        <div className="min-h-screen bg-[#050505] text-[#e4e4e4] font-sans selection:bg-[#a50606] selection:text-white">
            
            {/* Cinematic Background Glow */}
            <div className="fixed top-0 left-1/2 -translate-x-1/2 w-full h-[500px] bg-gradient-to-b from-[#a5060615] to-transparent pointer-events-none z-0" />

            <div className="relative z-10 max-w-[1600px] mx-auto px-6 lg:px-12">
                
                {/* Header Section */}
                <header className="pt-12 pb-8 flex flex-col md:flex-row md:items-end justify-between gap-8">
                    <div className="space-y-2">
                        <h1 className="text-5xl font-black tracking-tight text-white uppercase italic">
                            FILM<span className="text-[#a50606] not-italic">BASE</span>
                        </h1>
                        <p className="text-gray-500 font-medium tracking-widest text-xs uppercase">
                            Premium Movie Collection • {cardList.length} Titles
                        </p>
                    </div>

                    <Link to='/create-card' className="group relative">
                        <div className="absolute -inset-0.5 bg-[#a50606] rounded-full blur opacity-30 group-hover:opacity-60 transition duration-300"></div>
                        <button className="relative flex items-center gap-3 px-8 py-3 bg-[#111] border border-white/10 rounded-full text-white font-bold transition-all active:scale-95">
                            <span className="text-[#a50606] text-xl">+</span>
                            Добавить в каталог
                        </button>
                    </Link>
                </header>

                {/* Control Center (Floating Toolbar) */}
                <div className="sticky top-6 z-40 mb-12">
                    <div className="bg-[#111111]/80 backdrop-blur-2xl border border-white/5 p-3 rounded-2xl shadow-2xl flex flex-col lg:flex-row items-center gap-3">
                        
                        {/* Search Input Container */}
                        <div className="relative flex-grow w-full">
                            <div className="absolute left-5 top-1/2 -translate-y-1/2 text-gray-500">
                                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"/></svg>
                            </div>
                            <input 
                                type="text"
                                placeholder="Поиск по названию или жанру..."
                                className="w-full bg-black/40 border border-white/5 rounded-xl py-4 pl-14 pr-4 focus:outline-none focus:ring-2 focus:ring-[#a50606]/50 focus:border-[#a50606] transition-all text-white placeholder:text-gray-600 font-medium"
                                onChange={(e) => setSearchValue(e.target.value)}
                            />
                        </div>

                        {/* Filters Container */}
                        <div className="flex items-center gap-3 w-full lg:w-auto">
                            <select 
                                className="w-full lg:w-64 bg-black/40 border border-white/5 rounded-xl py-4 px-6 focus:outline-none focus:border-[#a50606] cursor-pointer hover:bg-black/60 transition-all font-semibold text-sm"
                                onChange={(e) => {
                                    switch(e.target.value) {
                                        case "onlyFavorite": return dispatch(onlyFavoriteAC());
                                        case "min": return dispatch(sortVoteAverageMinAC());
                                        case 'max': return dispatch(sortVoteAverageMaxAC());
                                        default: return dispatch(allMoviesAC());
                                    }
                                }}
                            >
                                <option value="allCards">Библиотека: Все</option>
                                <option value="onlyFavorite">♥ Моё Избранное</option>
                                <option value="max">Рейтинг: По убыванию</option>
                                <option value="min">Рейтинг: По возрастанию</option>
                            </select>
                        </div>
                    </div>
                </div>

                {/* Main Content Grid */}
                <main className="pb-24">
                    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-5 gap-y-12 gap-x-8">
                        {filterCard.length > 0 ? (
                            filterCard.map((card) => (
                                <div key={card.id} className="transition-transform duration-500 hover:z-10">
                                    <Card 
                                        {...card}
                                        removeCard={removeCard}
                                        addCard={() => {}} 
                                        changeFavoriteStatus={changeFavoriteStatus}
                                        onlyFavorite={() => {}}
                                    />
                                </div>
                            ))
                        ) : (
                            <div className="col-span-full py-40 flex flex-col items-center justify-center space-y-4 opacity-30">
                                <div className="text-6xl">🎬</div>
                                <h2 className="text-xl font-bold tracking-widest uppercase">Поиск не дал результатов</h2>
                            </div>
                        )}
                    </div>
                </main>
            </div>

            {/* Premium Footer Gradient */}
            <div className="fixed bottom-0 left-0 w-full h-32 bg-gradient-to-t from-[#050505] to-transparent pointer-events-none z-10" />
        </div>
    );
});