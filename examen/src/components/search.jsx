import { useState } from 'react'
import axios from 'axios'
import 'bootstrap/dist/css/bootstrap.min.css';
import BookCard from './carta'

function Search() {
    const [busqueda, setBusqueda] = useState('')
    const [libros, setLibros] = useState([])
    const [favoritos, setFavoritos] = useState([])
    const [showFavoritos, setShowFavoritos] = useState(false)
    const [error, setError] = useState(null)
    
    const handleFavorito = (libro) => {
        if (favoritos.some(fav => fav.id === libro.id)) {
            setFavoritos(favoritos.filter(fav => fav.id !== libro.id))
        } else {
            setFavoritos([...favoritos, libro])
        }
    }

    const handleBusqueda = async (e) => {
        e.preventDefault()
        if (!busqueda.trim()) return
        setError(null)
        setLibros([])

        try {
            const res = await axios.get(`https://www.googleapis.com/books/v1/volumes?q=${encodeURIComponent(busqueda)}&maxResults=18`)
            setLibros(res.data.items || [])

        } catch (err) {
            setLibros([])
            setError('Error al buscar libros. Intente nuevamente más tarde.')
        }
    }

    return (
        <div>
            <h1 className="text-center mb-4">Buscador de Libros</h1>
            <form onSubmit={handleBusqueda} className="mb-4">
                <div className="input-group mx-auto" style={{ maxWidth: 500 }}>
                    <input
                        type="text"
                        value={busqueda}
                        placeholder="Ingrese el nombre del libro"
                        onChange={e => setBusqueda(e.target.value)}
                        className="form-control"
                    />&nbsp;
                    <button type="submit" className="btn btn-primary">Buscar</button>
                </div>
            </form>
            <div className="mb-3 text-center">
                <button
                    className={`btn ${showFavoritos ? 'btn-secondary' : 'btn-outline-secondary'}`}
                    onClick={() => setShowFavoritos(!showFavoritos)}
                    disabled={!showFavoritos && favoritos.length === 0}
                >
                    {showFavoritos ? 'Ver Resultados de Búsqueda' : 'Mostrar Favoritos'}
                </button>
            </div>

            {error && <div className="alert alert-danger">{error}</div>}

            <div className="row g-3 justify-content-center">

                {(showFavoritos ? favoritos : libros).map(libro => (
                    <div className="col-md-4 mb-4" key={libro.id}>
                        <BookCard
                            libro={libro}
                            favoritos={favoritos}
                            handleFavorito={handleFavorito}
                        />
                    </div>
                ))}

                {showFavoritos && favoritos.length === 0 && (
                    <div>
                        <div className="alert alert-warning text-center">No tienes libros favoritos.</div>
                    </div>
                )}
            </div>
        </div>
    )
}

export default Search