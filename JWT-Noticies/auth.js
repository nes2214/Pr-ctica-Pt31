// server.js
const express = require('express');
const jwt = require('jsonwebtoken');
const bodyParser = require('body-parser');
const cors = require('cors');

const app = express();
app.use(bodyParser.json());
app.use(cors({
  origin: ['http://127.0.0.1:3000','http://127.0.0.1:3001', 'http://127.0.0.1:5501', ],
  methods: ['GET','POST'],
  allowedHeaders: ['Content-Type','Authorization']
}));
app.use(express.static('public')); // servir HTML, CSS i JS

const SECRET_KEY = 'la_meva_clau_super_secreta';

// --- USUARIS SIMULATS ---
const usuaris = [
  { id: 1, username: 'maria', password: 'maria123' },
  { id: 2, username: 'pau', password: 'Admin1234-' }
];

// --- NOTÍCIES SIMULADES ---
const noticies = [
   {
    id: 1,
    title: 'Long‑read sequencing reduces time & cost for rare disease diagnoses',
    content: 'Un nou estudi demostra que la seqüenciació de llarga lectura pot diagnosticar malalties rares en dies en lloc d’anys. (UCSC Genomics Institute, 2025)',
    author: 'Investigadors UCSC',
    url: 'https://www.sciencedaily.com/releases/2025/01/250124151012.htm'
  },
  {
    id: 2,
    title: 'Digital microbe collection revifa l’estudi del microbioma humà',
    content: 'Creada la col·lecció digital de microbis més gran (APOLLO), amb ~247 000 models metabòlics per estudiar la microbiota humana. (University of Galway, 2025)',
    author: 'Equip APOLLO',
    url: 'https://www.sciencedaily.com/releases/2025/02/250213143910.htm'
  },
  {
    id: 3,
    title: 'IA descobreix com es comuniquen els microbis intestinals',
    content: 'Investigadors de la University of Tokyo usen xarxes neuronals per desxifrar les senyals químiques del microbioma intestinal, identificant vincles amb salut i malalties. (2025)',
    author: 'University of Tokyo',
    url: 'https://www.sciencedaily.com/releases/2025/11/251109013246.htm'
  },
  {
    id: 4,
    title: 'Novetats en genòmica: detecció millorada d’infeccions intestinals',
    content: 'Un estudi amb >1000 mostres fa un salt en el diagnòstic de malalties intestinals amb tècniques metagenòmiques i metatranscriptòmiques. (University of Liverpool, 2025)',
    author: 'University of Liverpool',
    url: 'https://www.sciencedaily.com/releases/2025/05/250520121546.htm'
  },
  {
    id: 5,
    title: 'La dieta (font de proteïnes) modifica el microbioma intestinal',
    content: 'Investigació mostra que diferents fonts de proteïnes poden alterar significativament la composició i funcionalitat del microbioma de ratolins. (NC State University, 2025)',
    author: 'NC State Univ.',
    url: 'https://www.sciencedaily.com/releases/2025/04/250430142243.htm'
  }
];

// --- LOGIN ---
app.post('/login', (req, res) => {
  const { username, password } = req.body;
  const usuari = usuaris.find(u => u.username === username && u.password === password);

  if (!usuari) return res.status(401).json({ message: 'Usuari o password incorrectes' });

  // Creem JWT amb id i username, caduca en 1h
  const token = jwt.sign({ id: usuari.id, username: usuari.username }, SECRET_KEY, { expiresIn: '1h' });
  res.json({ token });
});

// --- MIDDLEWARE D’AUTENTICACIÓ ---
function authMiddleware(req, res, next) {
  const authHeader = req.headers['authorization'];
  const token = authHeader && authHeader.split(' ')[1];

  if (!token) return res.status(401).json({ message: 'Token no proporcionat' });

  jwt.verify(token, SECRET_KEY, (err, usuari) => {
    if (err) return res.status(403).json({ message: 'Token invàlid' });
    req.user = usuari; // guardem usuari al request
    next();
  });
}

// --- RUTA PROTEGIDA: NOTÍCIES ---
app.get('/noticies', authMiddleware, (req, res) => {
  res.json(noticies);
});

// --- INICI DEL SERVIDOR ---
app.listen(3000, () => 
  console.log('Servidor actiu a http://localhost:3000')
);