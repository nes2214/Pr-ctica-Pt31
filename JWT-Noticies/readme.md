# Exemple JSON Web Tokens (servidor Node.js i client JS vanilla).

Instruccions per muntar back-end del projecte.

## 1. Instal·la node i nvm (o un únic npm):

A Windows pots usar `bun`; que automàticament els instal·la:

- https://xtec.dev/typescript/bun

A Linux:

- https://nodejs.org/en/download

**nvm ->** Permet gestionar diferents versions del npm (node package manager). 

---

## 2. Instal·la paquets npm:

```sh
npm install body-parser cors express jsonwebtoken
```

Això actualitzarà el `package.json`.

Si et surten vulnerabilitats posa el que et diu el terminal per solucionar-les, per exemple:
```sh
npm audit
```

---

## 3. Arrenca el servidor auth.js amb node.

```sh
node auth.js
```

Ja tens obert el servidor local al port 3000.

```sh
miquel@miquel-System:~/Downloads/examen_act2/exemplejwt$ node ./auth.js
Servidor actiu a http://localhost:3000
```

---

## 4. Arrenca la pàgina 

Obre la pàgina en un servidor local (Apache) o el plugin Live Preview de VSCode.

Ja tens obert el client al port 3001.

Aquesta pàgina permet consultar articles cienttífics a qui estigui autenticat amb token.

---

## Observacions

Aquest exemple és **insegur, perquè usa IP's fixes.**

Però tal i com està **no podem usar url relatives "/login"** ja que necessitem aixecar **el servidor en un port (node.js a 3000)** i el **client en un altre (HTML/JS.js a 3001)**.

Quan hi ha ports diferents, el client no redirigeix correctament, s'origina un bloqueig/problema de CORS (Cross-Origin Resource Sharing).

El problema de CORS també passa si obres la pàgina sense servidor local (no se'n fia de peticions des de pàgines desconegudes).

CORS és un mecanisme de seguretat que permet **controlar les sol·licituds HTTP asíncrones que es poden fer des d'un navegador a un servidor amb un domini diferent del de la pàgina carregada originalment.**

Per poder-ho muntar bé tenim dues opcions, n'hem d'aplicar almenys una:
1. Configurar **redireccions de ports** al servidor web (a NGix o Apache)
2. Usar un framework oficial per mapejar els ports i altres configuracions: React amb Vite o Angular.

### Fonts:

- https://stackabuse.com/authentication-and-authorization-with-jwts-in-express-js/
- https://www.arquitecturajava.com/creando-un-jwt-token-con-node-js/
- https://diegochavez-dc.medium.com/solucionar-el-bloqueo-de-cors-en-nuestro-servidor-de-nodejs-f3adf3133b21
