
import { useState } from 'react';
import { registrarUsuario, iniciarSesion } from '../database/db';

function Auth({ cerrar, alIniciarSesion }) {
  const [modo, setModo] = useState('login');
  const [nombre, setNombre] = useState('');
  const [correo, setCorreo] = useState('');
  const [password, setPassword] = useState('');
  const [confirmar, setConfirmar] = useState('');
  const [cargando, setCargando] = useState(false);

  async function manejarEnvio(e) {
    e.preventDefault();

    if (password.length < 8) {
      alert('La contraseña debe tener al menos 8 caracteres.');
      return;
    }

    if (modo === 'registro' && password !== confirmar) {
      alert('Las contraseñas no coinciden.');
      return;
    }

    setCargando(true);

    try {
      if (modo === 'registro') {
        if (!nombre.trim()) {
          alert('Ingresa tu nombre.');
          return;
        }

        const resultado = await registrarUsuario({
          nombre,
          correo,
          password
        });

        if (!resultado.success) {
          alert(resultado.message);
          return;
        }

        alert('¡Registro exitoso! Ahora puedes iniciar sesión.');
        setModo('login');
        setPassword('');
        setConfirmar('');
      } else {
        const resultado = await iniciarSesion(correo, password);

        if (!resultado.success) {
          alert(resultado.message);
          return;
        }

        alIniciarSesion(resultado.usuario);
        cerrar();
      }
    } catch (error) {
      console.error(error);
      alert('Ocurrió un error. Intenta nuevamente.');
    } finally {
      setCargando(false);
    }
  }

  return (
    <div className="fondo-modal" onClick={cerrar}>
      <div className="auth-panel" onClick={e => e.stopPropagation()}>
        <button className="cerrar" onClick={cerrar}>✕</button>

        <div className="auth-logo">
          <span>COOL</span> CENTER
        </div>

        <h2>
          {modo === 'login' ? 'Bienvenido de nuevo' : 'Crear una cuenta'}
        </h2>

        <p>
          {modo === 'login'
            ? 'Inicia sesión para continuar.'
            : 'Regístrate para formar parte de Cool Center.'}
        </p>

        <form onSubmit={manejarEnvio}>
          {modo === 'registro' && (
            <label>
              Nombre completo
              <input
                type="text"
                value={nombre}
                onChange={e => setNombre(e.target.value)}
                placeholder="Tu nombre"
                required
              />
            </label>
          )}

          <label>
            Correo electrónico
            <input
              type="email"
              value={correo}
              onChange={e => setCorreo(e.target.value)}
              placeholder="correo@ejemplo.com"
              required
            />
          </label>

          <label>
            Contraseña
            <input
              type="password"
              value={password}
              onChange={e => setPassword(e.target.value)}
              placeholder="Mínimo 8 caracteres"
              minLength={8}
              required
            />
          </label>

          {modo === 'registro' && (
            <label>
              Confirmar contraseña
              <input
                type="password"
                value={confirmar}
                onChange={e => setConfirmar(e.target.value)}
                placeholder="Repite tu contraseña"
                required
              />
            </label>
          )}

          <button className="boton-primario" type="submit" disabled={cargando}>
            {cargando
              ? 'Procesando...'
              : modo === 'login' ? 'Iniciar sesión' : 'Registrarme'}
          </button>
        </form>

        <div className="cambiar-modo">
          {modo === 'login'
            ? '¿Todavía no tienes cuenta?'
            : '¿Ya tienes una cuenta?'}

          <button onClick={() => {
            setModo(modo === 'login' ? 'registro' : 'login');
            setPassword('');
            setConfirmar('');
          }}>
            {modo === 'login' ? 'Crear cuenta' : 'Iniciar sesión'}
          </button>
        </div>
      </div>
    </div>
  );
}

export default Auth;