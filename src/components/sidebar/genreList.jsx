const genreList = ({genres}) => {
    return (
        <div className="genreList-container">
            {genres.map( (genre) => (
                    <a className="genreLink"> {genre}</a>
                )
            )}

        </div>

    );

}



export default genreList;