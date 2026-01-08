import './App.css'

function App() {
  return (
    <div
      style={{
        width: '100vw',
        height: '100vh',
        backgroundImage: 'url("/imgbomelec.jpg")',
        backgroundSize: 'cover',        // Hace que cubra toda la pantalla
        backgroundPosition: 'center',   // Centra la imagen
        backgroundRepeat: 'no-repeat',  // Evita que se repita
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        alignItems: 'center',
        color: 'white',
        textShadow: '2px 2px 4px rgba(0,0,0,0.7)'
      }}
    >
      <h1 style={{ fontSize: '4rem' }}>BOME-ELEC</h1>
      <p style={{ fontSize: '2rem' }}>Servicios eléctricos</p>
    </div>
  )
}

export default App
