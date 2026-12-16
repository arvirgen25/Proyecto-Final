
import { useState, useEffect } from 'react';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import './App.css';
import Auth from './components/Auth';

const productos = [
  { id: 1, nombre: 'Laptop HP 15.6 pulgadas', precio: 8999, categoria: 'Computadoras', emoji: '💻', marca: 'HP', descripcion: 'Laptop ideal para trabajo y estudio.', stock: 12, color: 'Gris', garantia: '1 año', modelo: 'HP 15', procesador: 'Intel Core i5', ram: '8 GB', almacenamiento: '512 GB SSD', pantalla: '15.6 pulgadas', sistema: 'Windows 11' },
  { id: 2, nombre: 'Laptop Lenovo IdeaPad', precio: 10599, categoria: 'Computadoras', emoji: '💻', marca: 'Lenovo', descripcion: 'Equipo portátil para productividad.', stock: 8, color: 'Gris', garantia: '1 año', modelo: 'IdeaPad 3', procesador: 'Intel Core i5', ram: '16 GB', almacenamiento: '512 GB SSD', pantalla: '15.6 pulgadas', sistema: 'Windows 11' },
  { id: 3, nombre: 'Monitor Samsung 24 pulgadas', precio: 2899, categoria: 'Monitores', emoji: '🖥️', marca: 'Samsung', descripcion: 'Monitor Full HD para oficina y entretenimiento.', stock: 15, color: 'Negro', garantia: '1 año', modelo: 'Essential S3', resolucion: '1920 x 1080', pantalla: '24 pulgadas', panel: 'IPS', frecuencia: '75 Hz', conexiones: 'HDMI' },
  { id: 4, nombre: 'Monitor LG UltraWide', precio: 4599, categoria: 'Monitores', emoji: '🖥️', marca: 'LG', descripcion: 'Monitor panorámico para multitarea.', stock: 6, color: 'Negro', garantia: '1 año', modelo: 'UltraWide 29WQ', resolucion: '2560 x 1080', pantalla: '29 pulgadas', panel: 'IPS', frecuencia: '100 Hz', conexiones: 'HDMI' },
  { id: 5, nombre: 'Mouse Logitech inalámbrico', precio: 399, categoria: 'Accesorios', emoji: '🖱️', marca: 'Logitech', descripcion: 'Mouse inalámbrico cómodo y práctico.', stock: 30, color: 'Negro', garantia: '1 año', modelo: 'M170', conexion: 'USB inalámbrico', botones: '3', alimentacion: 'Pila AA', alcance: '10 metros', compatibilidad: 'Windows y Mac' },
  { id: 6, nombre: 'Teclado mecánico gamer', precio: 899, categoria: 'Accesorios', emoji: '⌨️', marca: 'Redragon', descripcion: 'Teclado mecánico con iluminación.', stock: 20, color: 'Negro', garantia: '1 año', modelo: 'K552', conexion: 'USB', teclas: '87', iluminacion: 'RGB', tipo: 'Mecánico', compatibilidad: 'Windows' },
  { id: 7, nombre: 'Audífonos Sony Bluetooth', precio: 1299, categoria: 'Audio', emoji: '🎧', marca: 'Sony', descripcion: 'Audífonos inalámbricos con gran sonido.', stock: 14, color: 'Negro', garantia: '1 año', modelo: 'WH-CH520', conexion: 'Bluetooth', bateria: '50 horas', microfono: 'Integrado', peso: '147 g', carga: 'USB-C' },
  { id: 8, nombre: 'Bocina JBL portátil', precio: 1599, categoria: 'Audio', emoji: '🔊', marca: 'JBL', descripcion: 'Bocina portátil resistente al agua.', stock: 10, color: 'Azul', garantia: '1 año', modelo: 'Flip Essential', conexion: 'Bluetooth', bateria: '10 horas', potencia: '20 W', resistencia: 'IPX7', carga: 'USB-C' },
  { id: 9, nombre: 'Tablet Samsung Galaxy', precio: 5499, categoria: 'Tablets', emoji: '📱', marca: 'Samsung', descripcion: 'Tablet para entretenimiento y productividad.', stock: 9, color: 'Gris', garantia: '1 año', modelo: 'Galaxy Tab A9', pantalla: '8.7 pulgadas', ram: '4 GB', almacenamiento: '64 GB', bateria: '5100 mAh', sistema: 'Android' },
  { id: 10, nombre: 'iPad Apple', precio: 8999, categoria: 'Tablets', emoji: '📱', marca: 'Apple', descripcion: 'Tablet para estudio y creatividad.', stock: 5, color: 'Plata', garantia: '1 año', modelo: 'iPad', pantalla: '10.9 pulgadas', almacenamiento: '64 GB', conexion: 'Wi-Fi', sistema: 'iPadOS', procesador: 'Apple A14' },
  { id: 11, nombre: 'Disco SSD Kingston 1TB', precio: 1499, categoria: 'Almacenamiento', emoji: '💾', marca: 'Kingston', descripcion: 'Unidad SSD para mejorar el rendimiento.', stock: 18, color: 'Negro', garantia: '3 años', modelo: 'NV2', capacidad: '1 TB', conexion: 'NVMe PCIe', velocidad: '3500 MB/s', formato: 'M.2', tipo: 'SSD' },
  { id: 12, nombre: 'Memoria USB SanDisk 128GB', precio: 249, categoria: 'Almacenamiento', emoji: '💽', marca: 'SanDisk', descripcion: 'Memoria portátil de alta capacidad.', stock: 40, color: 'Negro', garantia: '1 año', modelo: 'Ultra Flair', capacidad: '128 GB', conexion: 'USB 3.0', velocidad: '150 MB/s', material: 'Metal', formato: 'USB' },
  { id: 13, nombre: 'Impresora HP multifuncional', precio: 2199, categoria: 'Impresoras', emoji: '🖨️', marca: 'HP', descripcion: 'Imprime, escanea y copia documentos.', stock: 7, color: 'Blanco', garantia: '1 año', modelo: 'DeskJet', conexion: 'Wi-Fi y USB', funciones: 'Imprimir, escanear y copiar', impresion: 'Color', tecnologia: 'Inyección de tinta', formato: 'A4' },
  { id: 14, nombre: 'Webcam Logitech HD', precio: 799, categoria: 'Accesorios', emoji: '📷', marca: 'Logitech', descripcion: 'Cámara web para videollamadas.', stock: 16, color: 'Negro', garantia: '1 año', modelo: 'C270', resolucion: '720p', conexion: 'USB', microfono: 'Integrado', compatibilidad: 'Windows y Mac', enfoque: 'Fijo' },
  { id: 15, nombre: 'Router TP-Link Wi-Fi', precio: 999, categoria: 'Redes', emoji: '📡', marca: 'TP-Link', descripcion: 'Router para conexión inalámbrica.', stock: 11, color: 'Negro', garantia: '1 año', modelo: 'Archer C6', frecuencia: 'Dual Band', velocidad: '1200 Mbps', puertos: '4 LAN', antenas: '4', seguridad: 'WPA2' },
  { id: 16, nombre: 'Smartwatch Xiaomi', precio: 1199, categoria: 'Accesorios', emoji: '⌚', marca: 'Xiaomi', descripcion: 'Reloj inteligente con funciones deportivas.', stock: 13, color: 'Negro', garantia: '1 año', modelo: 'Redmi Watch', pantalla: 'LCD', bateria: 'Hasta 12 días', conexion: 'Bluetooth', resistencia: '5 ATM', compatibilidad: 'Android y iOS' },
  { id: 17, nombre: 'Tarjeta gráfica NVIDIA', precio: 7499, categoria: 'Componentes', emoji: '🎮', marca: 'NVIDIA', descripcion: 'Tarjeta gráfica para juegos y diseño.', stock: 4, color: 'Negro', garantia: '1 año', modelo: 'RTX 4060', memoria: '8 GB GDDR6', interfaz: 'PCI Express', conexiones: 'HDMI y DisplayPort', arquitectura: 'Ada Lovelace', uso: 'Gaming' },
  { id: 18, nombre: 'Procesador AMD Ryzen 5', precio: 3299, categoria: 'Componentes', emoji: '⚙️', marca: 'AMD', descripcion: 'Procesador para computadoras de escritorio.', stock: 8, color: 'Plateado', garantia: '1 año', modelo: 'Ryzen 5 5600', nucleos: '6', hilos: '12', frecuencia: '4.4 GHz', socket: 'AM4', tipo: 'Escritorio' },
  { id: 19, nombre: 'Micrófono USB profesional', precio: 1399, categoria: 'Audio', emoji: '🎙️', marca: 'Fifine', descripcion: 'Micrófono para grabación y streaming.', stock: 9, color: 'Negro', garantia: '1 año', modelo: 'K669', conexion: 'USB', patron: 'Cardioide', frecuencia: '20 Hz - 20 kHz', control: 'Volumen', uso: 'Streaming' },
  { id: 20, nombre: 'Silla gamer ergonómica', precio: 3499, categoria: 'Mobiliario', emoji: '🪑', marca: 'Cool Center', descripcion: 'Silla cómoda para largas sesiones.', stock: 6, color: 'Negro y rojo', garantia: '1 año', modelo: 'Gaming Pro', material: 'Cuero sintético', soporte: 'Reclinable', altura: 'Ajustable', ruedas: '5', capacidad: '120 kg' }
];

const categorias = ['Todos', ...new Set(productos.map(p => p.categoria))];

function App() {
  const [busqueda, setBusqueda] = useState('');
  const [categoria, setCategoria] = useState('Todos');
  const [carrito, setCarrito] = useState(() => {
  try {
    return JSON.parse(localStorage.getItem('coolCenterCarrito')) || [];
  } catch {
    return [];
  }
    const [productoContacto, setProductoContacto] = useState('');
  const [mensajeContacto, setMensajeContacto] = useState('');

  useEffect(() => {
    localStorage.setItem('coolCenterCarrito', JSON.stringify(carrito));
  }, [carrito]);

});
  const [vista, setVista] = useState('inicio');
  const [productoSeleccionado, setProductoSeleccionado] = useState(null);
  const [mostrarCarrito, setMostrarCarrito] = useState(false);
  const [mostrarAuth, setMostrarAuth] = useState(false);
  const [usuario, setUsuario] = useState(null);
  const [productos, setProductos] = useState([]);
  const [cargandoProductos, setCargandoProductos] = useState(true);

  const productosFiltrados = productos.filter(p =>
    (categoria === 'Todos' || p.categoria === categoria) &&
    (p.nombre.toLowerCase().includes(busqueda.toLowerCase()) ||
     p.marca.toLowerCase().includes(busqueda.toLowerCase()))
  );

  const totalUnidades = carrito.reduce((total, p) => total + p.cantidad, 0);
  const totalPrecio = carrito.reduce((total, p) => total + p.precio * p.cantidad, 0);
  useEffect(() => {
  async function cargarProductos() {
    try {
      const respuesta = await fetch('/productos.json');

      if (!respuesta.ok) {
        throw new Error('No se pudieron cargar los productos');
      }

      const datos = await respuesta.json();

      setProductos(datos);

    } catch (error) {
      console.error('Error al cargar productos:', error);
      toast.error('Error al cargar el inventario');

    } finally {
      setCargandoProductos(false);
    }
  }

  cargarProductos();
}, []);
const categorias = [
  'Todos',
  ...new Set(productos.map(p => p.categoria))
];

  function agregarAlCarrito(producto) {
    setCarrito(actual => {
      const existe = actual.find(p => p.id === producto.id);
      if (existe) {
        return actual.map(p => p.id === producto.id ? { ...p, cantidad: p.cantidad + 1 } : p);
      }
      return [...actual, { ...producto, cantidad: 1 }];
    });
    toast.success('Producto agregado al carrito');
  }

  function cambiarCantidad(id, cambio) {
    setCarrito(actual => actual
      .map(p => p.id === id ? { ...p, cantidad: p.cantidad + cambio } : p)
      .filter(p => p.cantidad > 0)
    );
  }

  function eliminarProducto(id) {
    setCarrito(actual => actual.filter(p => p.id !== id));
    toast.info('Producto eliminado del carrito');
  }

  return (
    <div className="app">
      <header className="encabezado">
        <div className="barra-superior">
          <button className="logo" onClick={() => { setVista('inicio'); setCategoria('Todos'); }}>
            <span>COOL</span> CENTER
            <small>Tu tienda de tecnología</small>
          </button>

          <div className="buscador-principal">
            <input
              value={busqueda}
              onChange={e => { setBusqueda(e.target.value); setVista('inventario'); }}
              placeholder="Buscar productos, marcas y más..."
            />
            <button onClick={() => setVista('inventario')}>⌕</button>
          </div>

          <div className="acciones">
            <button onClick={() => setVista('inventario')}>
              Inventario
            </button>

            {usuario ? (
              <>
                <span>Hola, {usuario.nombre}</span>
                <button onClick={() => setUsuario(null)}>
                  Cerrar sesión
                </button>
              </>
            ) : (
              <button onClick={() => setMostrarAuth(true)}>
                Mi cuenta
              </button>
            )}

            <button onClick={() => setMostrarCarrito(true)} className="boton-carrito">
              🛒 <span>Carrito</span>
              <b>{totalUnidades}</b>
            </button>
          </div>
        </div>

        <nav className="navegacion">
          <button onClick={() => { setVista('inicio'); setCategoria('Todos'); }}>Inicio</button>
          <button onClick={() => { setVista('inventario'); setCategoria('Todos'); }}>Todos los productos</button>
          <button onClick={() => setVista('contacto')}>Contacto</button>
          <span>Envíos a todo México</span>
        </nav>
      </header>

      <main className="contenido">
        {vista === 'inicio' && (
          <>
            <section className="bienvenida">
              <div>
                <span className="etiqueta">TECNOLOGÍA PARA TODOS</span>
                <h1>Encuentra lo que necesitas en <strong>Cool Center</strong></h1>
                <p>Descubre computadoras, accesorios y tecnología al mejor precio.</p>
                <button onClick={() => setVista('inventario')}>Explorar productos →</button>
              </div>
              <div className="imagen-bienvenida">💻</div>
            </section>

            <section className="seccion">
              <div className="titulo-seccion">
                <div>
                  <h2>Explora nuestras categorías</h2>
                  <p>Encuentra fácilmente lo que estás buscando.</p>
                </div>
              </div>
              <div className="categorias">
                {categorias.filter(c => c !== 'Todos').map((c, i) => (
                  <button key={c} onClick={() => { setCategoria(c); setVista('inventario'); }}>
                    <span>{['💻','🖥️','🖱️','🎧','📱','💾','🖨️','📡','⚙️','🪑'][i % 10]}</span>
                    {c}
                  </button>
                ))}
              </div>
            </section>

            <section className="seccion">
              <div className="titulo-seccion">
                <div>
                  <h2>Productos destacados</h2>
                  <p>Algunos de nuestros productos disponibles.</p>
                </div>
                <button className="ver-todos" onClick={() => setVista('inventario')}>Ver todos →</button>
              </div>
              <div className="rejilla-productos">
                {!cargandoProductos && productos.slice(0, 4).map(p => (
  <TarjetaProducto
    key={p.id}
    producto={p}
    agregar={agregarAlCarrito}
    detalles={() => setProductoSeleccionado(p)}
  />
))}
              </div>
            </section>
          </>
        )}

        {vista === 'inventario' && (
          <section className="seccion">
            <div className="titulo-seccion">
              <div>
                <h2>Nuestro inventario</h2>
                <p>{productosFiltrados.length} productos encontrados</p>
              </div>
              <button className="ver-todos" onClick={() => { setBusqueda(''); setCategoria('Todos'); }}>Limpiar filtros</button>
            </div>

            <div className="filtros">
              {categorias.map(c => (
                <button key={c} className={categoria === c ? 'activo' : ''} onClick={() => setCategoria(c)}>{c}</button>
              ))}
            </div>
{cargandoProductos && (
  <p className="vacio">Cargando productos...</p>
)}
            <div className="rejilla-productos">
              {productosFiltrados.map(p => (
                <TarjetaProducto key={p.id} producto={p} agregar={agregarAlCarrito} detalles={() => setProductoSeleccionado(p)} />
              ))}
            </div>
            {!cargandoProductos && productosFiltrados.length === 0 && (
  <p className="vacio">
    No encontramos productos con esa búsqueda.
  </p>
)}
          </section>
        )}

        
{vista === 'contacto' && (
  <section className="formulario-contacto">
    <h2>Contacta con Cool Center</h2>
    <p>Estamos para ayudarte con tus productos y consultas.</p>

    <form onSubmit={e => {
      e.preventDefault();

      toast.success('Mensaje enviado correctamente');

      e.target.reset();
      setProductoContacto('');
      setMensajeContacto('');
    }}>
      <label>
        Nombre
        <input
          required
          name="nombre"
          placeholder="Tu nombre completo"
        />
      </label>

      <label>
        Correo electrónico
        <input
          required
          type="email"
          name="correo"
          placeholder="correo@ejemplo.com"
        />
      </label>

      <label>
        Producto relacionado
        <select
          value={productoContacto}
          onChange={e => {
            const id = e.target.value;
            setProductoContacto(id);

            const producto = productos.find(
              p => p.id === Number(id)
            );

            setMensajeContacto(
              producto
                ? `Hola, quisiera obtener más información sobre ${producto.nombre}. Su precio es ${producto.precio.toLocaleString('es-MX', { style: 'currency', currency: 'MXN' })}. ¿Podrían proporcionarme más detalles?`
                : ''
            );
          }}
        >
          <option value="">Selecciona un producto</option>

          {productos.map(p => (
            <option key={p.id} value={p.id}>
              {p.nombre}
            </option>
          ))}
        </select>
      </label>

      <label>
        Mensaje
        <textarea
          required
          rows="6"
          value={mensajeContacto}
          onChange={e => setMensajeContacto(e.target.value)}
          placeholder="Escribe tu consulta..."
        />
      </label>

      <button type="submit">
        Enviar mensaje
      </button>
    </form>
  </section>
)}

      </main>

      <footer>
        <strong>COOL CENTER</strong>
        <p>Tu tienda de tecnología. Gracias por tu preferencia.</p>
        <small>Proyecto académico de Desarrollo Web del Lado del Cliente.</small>
      </footer>

      {productoSeleccionado && (
        <div className="fondo-modal" onClick={() => setProductoSeleccionado(null)}>
          <div className="modal" onClick={e => e.stopPropagation()}>
            <button className="cerrar" onClick={() => setProductoSeleccionado(null)}>✕</button>
            <div className="detalle-imagen">{productoSeleccionado.emoji}</div>
            <div className="detalle-contenido">
              <span className="etiqueta">{productoSeleccionado.categoria}</span>
              <h2>{productoSeleccionado.nombre}</h2>
              <h3>{productoSeleccionado.precio.toLocaleString('es-MX', { style: 'currency', currency: 'MXN' })}</h3>
              <p>{productoSeleccionado.descripcion}</p>
              <h4>Características del producto</h4>
              <ul>
                {Object.entries(productoSeleccionado)
                  .filter(([key]) => !['id', 'nombre', 'precio', 'categoria', 'emoji', 'descripcion'].includes(key))
                  .map(([key, value]) => (
                    <li key={key}><strong>{key.charAt(0).toUpperCase() + key.slice(1)}:</strong> {value}</li>
                  ))}
              </ul>
              <button className="boton-primario" onClick={() => agregarAlCarrito(productoSeleccionado)}>Agregar al carrito</button>
            </div>
          </div>
        </div>
      )}

      {mostrarCarrito && (
        <div className="fondo-modal" onClick={() => setMostrarCarrito(false)}>
          <div className="panel-carrito" onClick={e => e.stopPropagation()}>
            <div className="titulo-carrito">
              <h2>Mi carrito ({totalUnidades})</h2>
              <button className="cerrar" onClick={() => setMostrarCarrito(false)}>✕</button>
            </div>
            {carrito.length === 0 ? <p className="vacio">Tu carrito está vacío.</p> : (
              <>
                {carrito.map(p => (
                  <div className="producto-carrito" key={p.id}>
                    <span>{p.emoji}</span>
                    <div className="info-carrito">
                      <strong>{p.nombre}</strong>
                      <p>{p.precio.toLocaleString('es-MX', { style: 'currency', currency: 'MXN' })}</p>
                      <div className="cantidad">
                        <button onClick={() => cambiarCantidad(p.id, -1)}>−</button>
                        {p.cantidad}
                        <button onClick={() => cambiarCantidad(p.id, 1)}>+</button>
                        <button className="eliminar" onClick={() => eliminarProducto(p.id)}>Eliminar</button>
                      </div>
                    </div>
                  </div>
                ))}
                <div className="total-carrito">
                  <strong>Total</strong>
                  <strong>{totalPrecio.toLocaleString('es-MX', { style: 'currency', currency: 'MXN' })}</strong>
                </div>
                <button className="boton-primario" onClick={() => toast.info('La sección de pagos se implementará posteriormente.')}>Continuar compra</button>
              </>
            )}
          </div>
        </div>
      )}
        {mostrarAuth && (
          <Auth
            cerrar={() => setMostrarAuth(false)}
            alIniciarSesion={setUsuario}
          />
        )}
      <ToastContainer position="top-right" autoClose={2500} />
    </div>
  );
}

function TarjetaProducto({ producto, agregar, detalles }) {
  return (
    <article className="tarjeta">
      <div className="producto-imagen">{producto.emoji}</div>
      <div className="tarjeta-info">
        <span className="categoria-texto">{producto.categoria}</span>
        <h3>{producto.nombre}</h3>
        <p className="precio">{producto.precio.toLocaleString('es-MX', { style: 'currency', currency: 'MXN' })}</p>
        <p className="disponibilidad">✓ Disponible: {producto.stock}</p>
        <button className="boton-primario" onClick={() => agregar(producto)}>Agregar al carrito</button>
        <button className="boton-detalles" onClick={detalles}>Ver detalles</button>
      </div>
    </article>
  );
}

export default App;