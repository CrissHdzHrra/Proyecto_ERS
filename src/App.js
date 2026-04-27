import React, { useState } from 'react';
import { GoogleOAuthProvider, GoogleLogin } from '@react-oauth/google';
import logo from './logo.png';
import './App.css';

function App() {
  const [user, setUser] = useState(null); 

  const handleSuccess = (credentialResponse) => {
    console.log(credentialResponse);
    setUser(true); 
  };

  const handleLogout = () => {
    setUser(null); 
  };

  return (
    <GoogleOAuthProvider clientId="125554306450-bt9fn58of13ntu5o2jn234ra8lha9s08.apps.googleusercontent.com">
      <div className="App">
        <header className="App-header">
          
          {!user ? (
            /* --- VISTA ANTES DE INICIAR SESIÓN --- Se puede cambiar*/
            <>
              <img src={logo} className="App-logo" alt="logo" />
              <h5>Hola, soy Cris y esta es mi pagina con Reyes Lara!</h5> 
              <a className="App-link" href="https://www.linkedin.com/in/criss-redstripe/" target="_blank" rel="noopener noreferrer">
                LINKEDIN DE MI PERFIL
              </a>
              <a href="/CentroDescarga.html">DOCUMENTACION PARCIAL 1</a>
              <a href="/Parcialdos.html">DOCUMENTACION PARCIAL 2</a>
              
              <div style={{ marginTop: '20px' }}>
                <GoogleLogin
                  onSuccess={handleSuccess}
                  onError={() => console.log('Login Failed')}
                />
              </div>
            </>
          ) : (
            <>
              <h1 className="titulo-parcial">EVALUACIÓN PARCIAL 3</h1>
              
              <a href="/Doc_ERS.pdf" className="btn-p3">
                DESCARGAR DOCUMENTO ERS DEL PROYECTO
              </a>
              
              <a href="https://psylinesx.atlassian.net/jira/software/projects/KAN/boards/1" target="_blank" rel="noreferrer" className="btn-p3">
                TABLERO JIRA PROYECTO PSYLINES 
              </a>
              
              <button onClick={handleLogout} className="btn-p3 btn-cerrar">
                CERRAR SESIÓN PARCIAL 3
              </button>
            </>
          )}

        </header>
      </div>
    </GoogleOAuthProvider>
  );
}

export default App;