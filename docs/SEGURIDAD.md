# Seguridad

Revisión hecha el 21/11/2026 al dejar de depender de Lovable.

## Problemas encontrados y corregidos

| Problema | Riesgo | Solución |
| --- | --- | --- |
| `.env` con claves de Supabase subido a git | Exposición de credenciales del backend | Eliminado del repo y añadido a `.gitignore` |
| El navegador escribía directamente en la base de datos (Supabase, clave pública + política `INSERT ... WITH CHECK (true)`) | Cualquiera podía llenar la tabla de spam sin límite saltándose el formulario | Formulario reenviado a un endpoint propio con validación y límites (ver abajo) |
| Dependencias con vulnerabilidades altas (`vite` 8.1.5, `zod` 3.x) | Ejecución de comandos en desarrollo / agotamiento de memoria | `vite` actualizado a 8.1.6; `zod` eliminado (no se usaba). `npm audit`: 0 vulnerabilidades |
| Unos 45 paquetes y 46 componentes de interfaz sin usar (shadcn, Supabase, Drizzle, React Query…) | Más superficie de ataque y de cadena de suministro | Eliminados |
| Google Fonts cargado desde Google | Envío de la IP del visitante a terceros (RGPD) e impide una CSP estricta | Montserrat incluida en la propia web |
| Scripts de Lovable (reporte de errores, configuración de Vite) | Dependencia de un tercero en producción | Eliminados |
| Sin cabeceras de seguridad | Clickjacking, sniffing de MIME, XSS sin mitigar | Añadidas (ver abajo) |

## Capa de seguridad añadida

**Navegador (cabeceras y CSP)**

- Content-Security-Policy por página con hash SHA-256 de cada script inline
  (`scripts/postbuild.mjs`): solo se ejecuta el código de la propia web; nada
  de `unsafe-inline` ni `unsafe-eval` para scripts.
- `public/.htaccess`: HTTPS forzado + HSTS, `frame-ancestors 'none'` y
  `X-Frame-Options: DENY`, `nosniff`, `Referrer-Policy`, `Permissions-Policy`,
  `Cross-Origin-Opener-Policy`/`Resource-Policy`, sin listado de carpetas.
- Bloqueo de archivos ocultos, copias de seguridad, código fuente y cualquier
  PHP que no sea el del formulario.

**Formulario (`public/api/contact.php`)**

- Solo `POST` con JSON y desde los orígenes permitidos (protección CSRF).
- Límite de tamaño (16 KB) y validación en servidor de todos los campos.
- Anti-spam: campo trampa invisible y tiempo mínimo de relleno.
- Límite de 5 envíos por IP y hora (IPs guardadas solo como hash).
- Texto saneado contra inyección de cabeceras y escapado en el email (sin XSS).
- La clave de Resend vive fuera de la carpeta pública y nunca llega al navegador.

**Build**

- El postbuild falla si encuentra en `dist/` claves o referencias a
  Supabase/Lovable.
- Sin source maps en producción.

## Pendiente (fuera del código)

- Desconectar el proyecto en Lovable y revocar su acceso a GitHub
  (github.com → Settings → Applications).
- Ver si el proyecto de Lovable Cloud/Supabase guarda solicitudes de contacto
  antiguas. Si las hay, exportarlas y después borrar el proyecto: sus claves
  públicas siguen en el historial de git.
- ~~Publicar una política de privacidad y enlazarla desde el formulario.~~
  Hecho: `/politica-de-privacidad`, con casilla obligatoria en el formulario.
- Activar la autenticación en dos pasos en GitHub, Dinahosting y Resend.

## Mantenimiento

- `npm run audit` cada mes y antes de cada publicación.
- Si se añade cualquier recurso externo (analítica, mapas, vídeo…), hay que
  añadir su dominio a `BASE_CSP` en `scripts/postbuild.mjs`.

## Revisión del 04/12/2026

Comprobado en la web publicada: `wp-login.php`, `xmlrpc.php`, `.git`, `.env`,
`index.php` y cualquier PHP que no sea el formulario responden 403 o 404, y
las cabeceras de seguridad y HSTS están activas. `npm audit`: 0
vulnerabilidades. No hay secretos en el historial de git (solo la clave
pública de Supabase ya mencionada).

**Cambios aplicados**

- `.htaccess`: el bloqueo de scripts cubre también las extensiones que usan
  las puertas traseras (`.phtml`, `.php5`, `.phar`, `.cgi`, `.pl`, `.sh`…), por
  si quedara algún archivo del WordPress antiguo en el servidor. Sin CGI.
- Despliegue (`.github/workflows/deploy.yml`):
  - acciones de GitHub fijadas a un commit concreto (su autor no puede
    cambiar el código que se ejecuta al publicar);
  - permisos de solo lectura sobre el repositorio y sin credenciales guardadas
    tras el checkout;
  - `npm ci --ignore-scripts`: sin scripts de instalación de terceros, la vía
    habitual de los paquetes maliciosos;
  - `npm audit --audit-level=high`: no se publica con una vulnerabilidad grave.
- Dependabot (`.github/dependabot.yml`): pull request automática cuando hay un
  parche de seguridad en dependencias o acciones. Nada se publica sin revisarlo.

**Lo que tiene que hacer el titular (no se puede hacer desde el código)**

La web es estática: no hay WordPress, base de datos ni plugins que hackear. La
vía de ataque real son las cuentas que la publican.

1. **2FA en GitHub** (Settings → Password and authentication): es la cuenta
   que publica la web.
2. **2FA en el panel de Dinahosting** y en Resend, con contraseñas únicas.
3. **FTP**: contraseña larga y única, guardada solo en el secret
   `FTP_PASSWORD`. Borrar las cuentas FTP que no se usen.
4. **Proteger la rama `main`** (Settings → Branches): sin borrados ni
   force-push.
5. **Limpiar `www` por FTP**: borrar lo que no sea de esta web (restos del
   WordPress antiguo, `backup_wp`…). El `.htaccess` impide ejecutarlos, pero es
   mejor que no estén.
6. **Clave de Resend** de tipo "Sending access", limitada a efilogic.com.
7. **Repositorio privado** (opcional): ahora es público. No contiene secretos,
   pero en privado nadie puede estudiar el código.

**Si algo va mal**: cambiar primero la contraseña del FTP y del panel,
actualizar el secret `FTP_PASSWORD` y volver a publicar: cada push a `main`
sube de nuevo la versión limpia desde GitHub.

## Listas de bloqueo (revisión del 04/12/2026)

Por el hackeo de la web antigua (WordPress), algunas listas siguen marcando
el dominio aunque la web actual está limpia.

| Dónde | Estado | Efecto |
| --- | --- | --- |
| Quad9 (DNS 9.9.9.9) | **Bloqueado** por el feed "ADAMnetworks – ClickFix Victims" | Redes, empresas y routers que usan Quad9 no resuelven efilogic.com |
| VirusTotal | 3 de ~95: alphaMountain.ai y SOCRadar (malicioso), Gridinsoft (sospechoso). Último análisis hace 1 mes | Filtros corporativos y antivirus que usan esas fuentes |
| Google Safe Browsing | Limpio | — |
| Spamhaus DBL/ZEN, SURBL, URIBL, Barracuda, SpamCop, UCEPROTECT… | Limpio (dominio e IP 82.98.178.132) | — |
| Cloudflare 1.1.1.2/1.1.1.3, OpenDNS, CleanBrowsing, AdGuard | Resuelven bien | — |

"ClickFix" es el ataque en el que la web hackeada muestra un falso CAPTCHA
que pide pegar un comando en Windows. La web actual no tiene nada de eso:
solo carga scripts propios y no responde ninguna ruta de WordPress.

**Pasos para salir (en este orden)**

1. Limpiar `www` por FTP (ver checklist anterior): los revisores pueden
   rastrear el servidor y no debe quedar ningún resto del WordPress.
2. VirusTotal: botón "Reanalyze" en la ficha del dominio, para que los
   motores vuelvan a pasar por la web limpia.
3. Quad9 / ADAMnetworks: pedir la retirada como falso positivo a ADAMnetworks
   (adamnet.works, contacto/soporte) y avisar a Quad9 por su formulario de
   soporte ("false positive"). Comprobar con
   `curl https://api.quad9.net/search/efilogic.com` (`"blocked": false`).
4. alphaMountain.ai, SOCRadar y Gridinsoft: cada uno tiene un formulario de
   reclasificación o de falso positivo en su web.
5. Preventivo, en los filtros corporativos más comunes: Cisco Talos
   (talosintelligence.com, Reputation Center → dispute), FortiGuard (consulta
   del dominio → solicitar revisión), Palo Alto (urlfiltering.paloaltonetworks.com)
   y Microsoft SmartScreen (formulario "report incorrectly flagged site").
6. Google Search Console del dominio: confirmar que "Problemas de seguridad"
   está vacío.

Mensaje modelo para las solicitudes:

> efilogic.com was compromised in its previous WordPress version. The site has
> been fully rebuilt as a static site (no CMS, no third-party scripts), the old
> files have been removed from the server and all credentials rotated. Please
> re-review the domain and remove it from your list. Thank you.

Suelen tardar entre 1 y 7 días. Volver a comprobar Quad9 y VirusTotal pasada
una semana.
