import  "./movieCard.css"
const movieCard = ({movie}) => {
    return(
        <div  className="movieCard">
            <p>{movie.title}</p>
            <p>{movie.director}</p>
            <p>{movie.genre}</p>
            <p>{movie.year}</p>
            <p>{movie.rating}</p>
        </div>
    );

};

export default movieCard;