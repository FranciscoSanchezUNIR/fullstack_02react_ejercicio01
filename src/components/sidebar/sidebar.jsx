import "./sidebar.css"
import GenreList from "./genreList.jsx";


const sideBar = ({genres, destacado}) => {
    return (
    <div className="sidebar">
        <span className="sidebar-title">Filtrar por:</span>
        <br/>
        <div className="sidebar-content">
            <GenreList genres={genres} />

        </div>


        <br/>

        <span className="sidebar-destacado-title">Destacado:</span>
        <div className="sidebar-destacado">
            <span className="destacado-title">{destacado.title}</span>
            <span className="destacado-author">{destacado.director}</span>
            <span className="destacado-genre">{destacado.genre}</span>
            <span className="destacado-rating">{destacado.rating}</span>
        </div>

    </div>
    );
};


export default sideBar;