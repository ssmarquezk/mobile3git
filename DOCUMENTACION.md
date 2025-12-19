# Documentación del Proyecto Mobile3

## Descripción General

Mobile3 es una aplicación móvil desarrollada con Ionic y Angular que permite la gestión de tutoriales. La aplicación cuenta con funcionalidades de autenticación, creación y administración de contenido educativo, y persistencia de datos tanto en el backend como en el dispositivo móvil.

## Tecnologías Utilizadas

### Frontend
- **Ionic Framework**: Framework para el desarrollo de aplicaciones móviles híbridas
- **Angular**: Framework de desarrollo web para la lógica de la aplicación
- **TypeScript**: Lenguaje de programación principal
- **HTML/CSS**: Para la estructura y estilos de la interfaz
- **Capacitor**: Para la integración nativa con dispositivos móviles

### Backend
- **Spring Boot**: Framework Java para el desarrollo del backend
- **Spring Data JPA**: Para la persistencia de datos
- **Spring Security**: Para la seguridad y autenticación
- **H2 Database**: Base de datos embebida para desarrollo
- **Lombok**: Para reducir el código boilerplate
- **Maven**: Para la gestión de dependencias

## Módulos de Capacitor Implementados

### Capacitor Preferences (Almacenamiento Local)
**Descripción**: Módulo utilizado para el almacenamiento local de datos en el dispositivo móvil, reemplazando al localStorage tradicional del navegador.

**Implementación**:
- **Instalación**: npm install @capacitor/preferences
- **Uso**: Se utiliza para almacenar la información del usuario autenticado y las fotos de perfil

**Ubicación en el código**:
- **Importación**: import { Preferences } from '@capacitor/preferences';
- **Páginas donde se utiliza**:
  - src/app/pages/login/login.page.ts: Almacenamiento del usuario después del login
  - src/app/home/home.page.ts: Carga de la información del usuario en la página de inicio
  - src/app/pages/mi-usuario/mi-usuario.page.ts: Carga y almacenamiento de la foto de perfil
  - src/app/pages/agregar-tutorial/agregar-tutorial.page.ts: Carga de la información del usuario para crear tutoriales

**Ejemplo de uso**:
```typescript
// Almacenar datos
await Preferences.set({
  key: 'currentUser',
  value: JSON.stringify(usuario)
});

// Recuperar datos
const { value } = await Preferences.get({ key: 'currentUser' });
```

### Capacitor Camera (Cámara del Dispositivo)
**Descripción**: Módulo utilizado para acceder a la cámara del dispositivo móvil y tomar fotografías.

**Implementación**:
- **Instalación**: npm install @capacitor/camera
- **Uso**: Se utiliza para tomar fotos de perfil de los usuarios

**Ubicación en el código**:
- **Importación**: import { Camera, CameraResultType, CameraSource } from '@capacitor/camera';
- **Página donde se utiliza**: src/app/pages/mi-usuario/mi-usuario.page.ts

**Ejemplo de uso**:
```typescript
const image = await Camera.getPhoto({
  quality: 50,
  allowEditing: false,
  resultType: CameraResultType.Uri,
  source: CameraSource.Camera
});
```

## Estructura del Proyecto

### Directorios Principales
- src/: Código fuente de la aplicación
  - app/: Componentes, páginas y servicios de la aplicación
    - pages/: Páginas de la aplicación
      - admin/: Panel de administración
      - agregar-tutorial/: Creación de nuevos tutoriales
      - login/: Autenticación de usuarios
      - mi-usuario/: Perfil del usuario con foto
      - perfil/: Información del usuario
      - tutoriales/: Lista de tutoriales
      - tutorial-detalle/: Detalle de un tutorial específico
    - services/: Servicios para comunicación con el backend
    - config/: Configuración de iconos
  - assets/: Recursos estáticos
  - environments/: Configuración de entornos

## Controladores del Backend

### TutorialesRestController
**Ubicación**: web3.web3.controller.TutorialesRestController

**Descripción**: Controlador REST encargado de gestionar los tutoriales en el sistema.

**Endpoints**:
- GET /api/tutoriales: Obtiene todos los tutoriales
- GET /api/tutoriales/{id}: Obtiene un tutorial específico por ID
- POST /api/tutoriales: Crea un nuevo tutorial
- PUT /api/tutoriales/{id}: Actualiza un tutorial existente
- DELETE /api/tutoriales/{id}: Elimina un tutorial por ID
- GET /api/tutoriales/usuario/{usuarioId}: Obtiene los tutoriales de un usuario específico

### Usuarios y Seguridad
**Configuración de seguridad**: web3.web3.security.SecurityConfig

El backend permite acceso público a ciertos endpoints:
- /api/tutoriales/**: Acceso público para ver tutoriales
- /api/usuarios/**: Acceso público para operaciones de usuario
- /admin/**: Acceso restringido para administradores
- Otros endpoints: Acceso público o restringido según configuración

## Flujo de Datos

### Autenticación
1. El usuario ingresa su email en la página de login
2. La aplicación consulta a GET /api/usuarios?email=usuario@email.com
3. Si se encuentra el usuario, se almacena en Capacitor Preferences con la clave 'currentUser'
4. El usuario es redirigido a la página de inicio
5. En otras páginas, se recupera la información del usuario desde Capacitor Preferences

### Creación de Tutoriales
1. El usuario accede a la página de agregar tutorial
2. Se carga automáticamente la información del usuario autenticado (ID y nombre completo)
3. El usuario completa los campos: título, descripción, URL de imagen, cuerpo
4. Al guardar, se envía un POST a /api/tutoriales con la estructura:
   ```json
   {
     "titulo": "...",
     "descripcion": "...",
     "urlImagen": "...",
     "cuerpo": "...",
     "usuarioId": 1,
     "nombreUsuario": "Nombre Apellido"
   }
   ```

### Visualización de Tutoriales por Usuario
1. En la página 'mi-usuario', se carga la información del usuario autenticado
2. Se obtienen todos los tutoriales del backend
3. Se filtran los tutoriales cuyo usuarioId o usuario.id coincida con el ID del usuario actual
4. Se muestran solo los tutoriales pertenecientes al usuario

### Almacenamiento de Foto de Perfil
1. El usuario toma una foto usando la cámara del dispositivo
2. La foto se almacena localmente en Capacitor Preferences usando la clave userPhoto_[id_usuario]
3. Al ingresar a la página 'mi-usuario', se busca la foto usando el ID del usuario como clave
4. Si se encuentra la foto, se muestra; si no, se muestra un placeholder

## Componentes Principales

### Página de Login
- Verifica la existencia del email en la base de datos
- Almacena la información del usuario autenticado
- Redirige a la página de inicio si las credenciales son válidas

### Página de Mi Usuario
- Muestra la información del usuario autenticado
- Permite tomar y visualizar la foto de perfil
- Lista los tutoriales creados por el usuario

### Página de Agregar Tutorial
- Permite crear nuevos tutoriales
- Autocompleta los campos usuarioId y nombreUsuario con la información del usuario autenticado
- Valida los campos obligatorios antes de enviar

## Seguridad y Persistencia

### Almacenamiento Local
- Se utiliza Capacitor Preferences en lugar de localStorage para mejor compatibilidad nativa
- La información sensible se almacena localmente en el dispositivo
- Las fotos de perfil se almacenan usando el ID del usuario como clave

### Validación de Datos
- Validación de campos obligatorios en formularios
- Verificación de existencia de usuarios antes de autenticar
- Validación de tipos de datos en la comunicación con el backend

## Configuración del Entorno

### Variables de Entorno
- baseUrl: URL del backend remoto (en producción y desarrollo)
- tutoriales: Endpoint para operaciones de tutoriales
- usuarios: Endpoint para operaciones de usuarios

### Configuración de Iconos
- Se registran los iconos necesarios en src/app/config/icons.config.ts
- Se importa la configuración en src/main.ts para que estén disponibles globalmente

## Despliegue

### Backend
- Desplegado en Koyeb con la URL: https://graceful-ericka-organizacion1-6f5b03ef.koyeb.app
- Configuración CORS habilitada para permitir solicitudes desde el frontend

### Frontend
- Aplicación Ionic que se compila a APK para Android
- Configuración para evitar el uso de proxy en producción gracias a la configuración CORS del backend
