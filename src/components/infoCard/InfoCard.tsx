import React, { useCallback } from "react";
import { Link, useParams } from "react-router-dom";
import { useSelector, useDispatch } from "react-redux";
import { RootStateType } from "@/store/store";
import { changeFavoriteStatusAC } from "../../state/reducer-for-card";
import "./infoCard.css";

export const InfoCard = React.memo(function InfoCard() {
  const { id } = useParams<{ id: string }>();
  const dispatch = useDispatch();
  
  const myCard = useSelector((state: RootStateType) => 
    state.cards.cardList.find((el) => el.id === id)
  );

  const toggleFavorite = useCallback(() => {
    if (myCard) {
      dispatch(changeFavoriteStatusAC(myCard.favoriteStatus, myCard.id));
    }
  }, [dispatch, myCard]);

  if (!myCard) return <div className="loading-state">Загрузка...</div>;

  return (
    <div className="premium-container">
      {/* Cinematic Background */}
      <div className="bg-viewport">
        <img src={myCard.imgPath} alt="" className="bg-image" />
        <div className="bg-overlay"></div>
      </div>

      <div className="content-grid">
        {/* Navigation Layer */}
        <nav className="top-nav">
          <Link to="/" className="btn-back">
            <span className="icon">←</span> Назад
          </Link>
          <div className="nav-actions">
            <button className={`btn-fav ${myCard.favoriteStatus ? 'active' : ''}`} onClick={toggleFavorite}>
              <svg viewBox="0 0 24 24" className="heart-svg">
                <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
              </svg>
            </button>
          </div>
        </nav>

        <main className="main-display">
          {/* Visual Side */}
          <div className="visual-column">
            <div className="poster-frame">
              <img src={myCard.imgPath} alt={myCard.title} className="main-poster" />
              <div className="quality-badge">4K Ultra HD</div>
            </div>
          </div>

          {/* Textual Side */}
          <div className="text-column">
            <div className="genre-labels">
              <span>Экшен</span>
              <span>Драма</span>
              <span>Триллер</span>
            </div>
            
            <h1 className="display-title">{myCard.title}</h1>
            
            <div className="metadata-bar">
              <div className="rating-pill">
                <span className="star">★</span>
                <span className="score">{myCard.vote_average.toFixed(1)}</span>
              </div>
              <span className="separator">•</span>
              <span className="meta-item">{myCard.release_date.split('-')[0]}</span>
              <span className="separator">•</span>
              <span className="meta-item">{myCard.original_language.toUpperCase()}</span>
            </div>

            <div className="synopsis">
              <h3>Сюжет</h3>
              <p>{myCard.content}</p>
            </div>

            <div className="action-row">
              <button className="btn-primary">Смотреть трейлер</button>
              <button className="btn-secondary">В коллекцию</button>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
});