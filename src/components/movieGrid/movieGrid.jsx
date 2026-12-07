import  "./movieGrid.css"
import MovieCard from "../movieCard/movieCard.jsx"

const movieGrid = ({movieList}) => {
    return (
        <div className="movie-grid">
            <h3 className="movie-grid-title">Catálogo de películas</h3>
            <div className="movie-grid-list">
                {movieList.map((movie) => (
                    <MovieCard movie={movie}/>
                ))}
            </div>
        </div>);
};


export default movieGrid;