import './navbar.css';

const navbar = ({links, genres} )=>{
    return (
        <div  className="navbar">
            {console.log(links)}
            {console.log(genres)}
            <div className="navbar-left">
               CineReact
            </div>
            <div className="navbar-right">
                {links.map
                    ( linkItem =>
                        (
                            <div className="nav-item">
                                <a className="nav-link" href={linkItem.link}>{linkItem.label}</a>
                            </div>
                        )
                    )
                }

            </div>
        </div>
    );
}


export default navbar;

