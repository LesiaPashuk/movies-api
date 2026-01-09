import React, { useCallback, MouseEvent } from "react";
import { Link } from "react-router-dom";
import "./card.css";

// 1. Define the base data structure
export type CardType = {
    id: string;
    title: string;
    content: string;
    favoriteStatus: boolean;
    imgPath: string;
    release_date: string;
    vote_average: number;
    original_language: string;
    original_title: string;
}

// 2. Define the Props (Data + Functions)

export type PropsType = CardType & {
    removeCard: (id: string) => void;
    addCard: (title: string, content: string, imgPath: string, release_date: string, vote_average: number, original_language: string, original_title: string, favoriteStatus: boolean) => void;
    changeFavoriteStatus: (favoriteStatus: boolean, id: string) => void;
    onlyFavorite: () => void;
}

// 3. The Component
export const Card = React.memo(function Card(props: PropsType) {
    const { id, title, imgPath, release_date, vote_average, favoriteStatus, removeCard, changeFavoriteStatus } = props;

    const handleRemove = useCallback((e: MouseEvent) => {
        e.preventDefault();
        e.stopPropagation();
        removeCard(id);
    }, [removeCard, id]);

    const handleToggleFavorite = useCallback((e: MouseEvent) => {
        e.preventDefault();
        e.stopPropagation();
        changeFavoriteStatus(favoriteStatus, id);
    }, [changeFavoriteStatus, favoriteStatus, id]);

    return (
        <div className="card-glass">
            <div className="card-actions">
                <button className="action-btn" onClick={handleToggleFavorite}>
                    <img 
                        src={`https://img.icons8.com/?size=30&id=85339&format=png&color=${favoriteStatus ? 'ff4b2b' : 'ffffff'}`} 
                        alt="heart" 
                    />
                </button>
                <button className="action-btn" onClick={handleRemove}>
                    <img src="https://img.icons8.com/?size=30&id=23537&format=png&color=ffffff" alt="close" />
                </button>
            </div>

            <Link to={id} className="card-link">
                <div className="image-container">
                    <img className="poster-img" src={imgPath} alt={title} />
                    <div className="rating-tag">{vote_average}</div>
                    <div className="glass-info">
                        <h3 className="movie-title">{title}</h3>
                        <span className="movie-date">{release_date}</span>
                    </div>
                </div>
            </Link>
        </div>
    );
});