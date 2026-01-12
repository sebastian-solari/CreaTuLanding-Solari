import CartWidget from "./CartWidget"

const NavBar = () => {
  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-dark px-4">
      <div className="container-fluid">

        {/* Logo */}
        <span className="navbar-brand">Mi Tienda</span>

        {/* Botón hamburguesa */}
        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarNav"
          aria-controls="navbarNav"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        {/* Menú colapsable */}
        <div className="collapse navbar-collapse" id="navbarNav">
          <ul className="navbar-nav me-auto mb-2 mb-lg-0">
            <li className="nav-item">
              <span className="nav-link">Inicio</span>
            </li>
            <li className="nav-item">
              <span className="nav-link">Productos</span>
            </li>
            <li className="nav-item">
              <span className="nav-link">Contacto</span>
            </li>
          </ul>

          <CartWidget />
        </div>

      </div>
    </nav>
  )
}

export default NavBar
