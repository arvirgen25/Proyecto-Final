
const DB_NAME = 'CoolCenterDB';
const DB_VERSION = 1;
const STORE_NAME = 'usuarios';

function abrirBaseDatos() {
  return new Promise((resolve, reject) => {
    const request = indexedDB.open(DB_NAME, DB_VERSION);

    request.onupgradeneeded = () => {
      const db = request.result;

      if (!db.objectStoreNames.contains(STORE_NAME)) {
        db.createObjectStore(STORE_NAME, { keyPath: 'correo' });
      }
    };

    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error);
  });
}

function convertirBase64(buffer) {
  return btoa(String.fromCharCode(...new Uint8Array(buffer)));
}

async function generarHash(password, salt) {
  const encoder = new TextEncoder();

  const key = await crypto.subtle.importKey(
    'raw',
    encoder.encode(password),
    'PBKDF2',
    false,
    ['deriveBits']
  );

  const resultado = await crypto.subtle.deriveBits(
    {
      name: 'PBKDF2',
      salt,
      iterations: 100000,
      hash: 'SHA-256'
    },
    key,
    256
  );

  return convertirBase64(resultado);
}

export async function registrarUsuario(usuario) {
  const db = await abrirBaseDatos();

  try {
    const salt = crypto.getRandomValues(new Uint8Array(16));
    const hash = await generarHash(usuario.password, salt);

    const nuevoUsuario = {
      nombre: usuario.nombre,
      correo: usuario.correo.toLowerCase().trim(),
      salt: convertirBase64(salt),
      hash,
      fechaRegistro: new Date().toISOString()
    };

    await new Promise((resolve, reject) => {
      const transaction = db.transaction(STORE_NAME, 'readwrite');
      const store = transaction.objectStore(STORE_NAME);

      store.add(nuevoUsuario);

      transaction.oncomplete = resolve;
      transaction.onerror = () => reject(transaction.error);
      transaction.onabort = () => reject(transaction.error);
    });

    return { success: true };
  } catch (error) {
    if (error.name === 'ConstraintError') {
      return { success: false, message: 'Este correo ya está registrado.' };
    }

    throw error;
  } finally {
    db.close();
  }
}

export async function iniciarSesion(correo, password) {
  const db = await abrirBaseDatos();

  try {
    const usuario = await new Promise((resolve, reject) => {
      const transaction = db.transaction(STORE_NAME, 'readonly');
      const request = transaction.objectStore(STORE_NAME)
        .get(correo.toLowerCase().trim());

      request.onsuccess = () => resolve(request.result);
      request.onerror = () => reject(request.error);
    });

    if (!usuario) {
      return { success: false, message: 'Correo o contraseña incorrectos.' };
    }

    const salt = Uint8Array.from(
      atob(usuario.salt),
      char => char.charCodeAt(0)
    );

    const hash = await generarHash(password, salt);

    if (hash !== usuario.hash) {
      return { success: false, message: 'Correo o contraseña incorrectos.' };
    }

    return {
      success: true,
      usuario: {
        nombre: usuario.nombre,
        correo: usuario.correo
      }
    };
  } finally {
    db.close();
  }
}