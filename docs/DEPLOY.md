# Publicar en Dinahosting

La web es HTML estático más un único archivo PHP (el formulario). No necesita
Node.js en el servidor.

## 1. Preparar Resend (una sola vez)

1. Crea una cuenta en [resend.com](https://resend.com).
2. En **Domains**, añade `efilogic.com` y crea en el DNS de Dinahosting los
   registros que te indique (SPF, DKIM). Espera a que aparezca como *Verified*.
3. En **API Keys**, crea una clave con permiso **Sending access** limitada al
   dominio `efilogic.com`.

## 2. Configurar el hosting (una sola vez)

En el panel de Dinahosting:

1. **PHP**: selecciona PHP 8.1 o superior para el dominio.
2. **SSL**: activa el certificado gratuito (Let's Encrypt) para `efilogic.com`
   y `www.efilogic.com`.
3. Por FTP/SFTP o el gestor de archivos, sube
   `deploy/efilogic-config.example.php` **fuera** de `public_html`, junto a
   ella, con el nombre `efilogic-config.php`:

   ```
   /                       ← raíz de tu cuenta
   ├── efilogic-config.php ← aquí (privado)
   └── public_html/        ← la web
   ```

4. Edita `efilogic-config.php` y pon la clave de Resend, el email que recibe
   las solicitudes y una cadena aleatoria en `RATE_LIMIT_SALT`.

## 3. Publicar cambios: automático con GitHub Actions

Cada push a `main` ejecuta `.github/workflows/deploy.yml`: lint, tests, build
y subida por FTP de `dist/client/` (incluido `.htaccess`) a `/www/` del
hosting. Tarda uno o dos minutos y no borra nada del servidor.

Necesita tres secrets en GitHub (Settings → Secrets and variables → Actions):
`FTP_HOST`, `FTP_USER` y `FTP_PASSWORD`. El usuario FTP debe ser el de la
cuenta cuya carpeta `www` publica efilogic.com; la cuenta `efilogic-market`
tiene otra `www` que el dominio no sirve.

### Formulario de contacto: secrets de Resend

El despliegue también crea `efilogic-config.php` a partir de estos secrets y lo
sube a la raíz de la cuenta FTP, junto a `www/` (fuera de la parte pública):

| Secret | Obligatorio | Valor |
|---|---|---|
| `RESEND_API_KEY` | Sí | Clave de Resend (`re_…`) con permiso *Sending access* |
| `CONTACT_TO` | Sí | Email que recibe las solicitudes (varios, separados por comas) |
| `CONTACT_FROM` | No | Remitente; por defecto `Web Efilogic <web@efilogic.com>` (dominio verificado en Resend) |
| `RATE_LIMIT_SALT` | No | Cadena aleatoria larga; si falta, se genera en cada despliegue |

Si faltan `RESEND_API_KEY` o `CONTACT_TO`, el paso se salta y se conserva el
`efilogic-config.php` que haya en el servidor (por ejemplo, uno subido a mano
según el apartado 2). Sin ninguno de los dos, el formulario responde
`not_configured` y la web muestra «No hemos podido enviar tu solicitud».

## 3b. Subida manual (si el despliegue automático no está disponible)

```sh
./deploy/package.sh
```

Esto instala dependencias, pasa lint y tests, compila y crea
`efilogic-web-AAAAMMDD-HHMM.zip`.

1. Haz copia del contenido actual de `public_html` (por si hay que volver atrás).
2. Vacía la carpeta pública (`www/` en Dinahosting; excepto `.well-known/` si
   existe) y descomprime el `.zip` dentro. Comprueba que `.htaccess` se ha subido (es un archivo oculto).

## 4. Comprobar tras publicar

- `http://efilogic.com` redirige a `https://www.efilogic.com/`.
- Navega por varias páginas y abre una que no exista: debe salir la 404.
- Envía el formulario de contacto y comprueba que llega el email.
- Revisa las cabeceras en [securityheaders.com](https://securityheaders.com)
  (objetivo: A o A+) y el SSL en [ssllabs.com](https://www.ssllabs.com/ssltest/).

## Dominio

El dominio canónico es `https://www.efilogic.com`. Si se quiere usar otro,
cámbialo en `src/content/site.ts` (`SITE_URL`), `public/.htaccess`,
`public/robots.txt` y `ALLOWED_ORIGINS` de `efilogic-config.php`.
