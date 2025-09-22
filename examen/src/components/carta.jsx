//Cartas que se pasan los favoritos y el handler
function Carta({ libro, favoritos, handleFavorito }) {
    const isFavorito = favoritos.some(fav => fav.id === libro.id)

    return (
        <div className="card h-100" style={{ minWidth: '25rem' }}>
            {libro.volumeInfo.imageLinks?.thumbnail && (
                <img
                    src={libro.volumeInfo.imageLinks.thumbnail}             //imagen
                    className="card-img-top"
                    alt={libro.volumeInfo.title}                            //alt: titulo del libro
                    style={{ objectFit: 'contain', height: '250px' }}
                />
            )}
            <div className="card-body">
                <h5 className="card-title">{libro.volumeInfo.title}</h5>    {/* titulo del libro */}
                {libro.volumeInfo.authors && (
                    <p className="card-text">
                        <small className="text-muted">
                            por {libro.volumeInfo.authors.join(', ')}       {/* autores separados por comas */}
                        </small>
                    </p>
                )}
                {libro.volumeInfo.description && (
                    <p className="card-text" style={{ maxHeight: '100px'}}>  {/* descripción */}
                        {libro.volumeInfo.description.length > 100
                            ? libro.volumeInfo.description.slice(0, 100) + '...'
                            : libro.volumeInfo.description}
                    </p>
                )}
                <button
                    className={`btn ${isFavorito ? 'btn-danger' : 'btn-outline-primary'} mt-2`}
                    onClick={() => handleFavorito(libro)}
                >
                    {isFavorito ? 'Eliminar de Favoritos' : 'Agregar a Favoritos'}
                </button>
            </div>
        </div>
    )
}

export default Carta