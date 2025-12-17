// -------------------------------
// ELEMENTS DEL DOM
// -------------------------------
const form = document.getElementById('login-form');
const msg = document.getElementById('msg');
const resultat = document.getElementById('resultat');
const logoutBtn = document.getElementById('logout');
const newsContainer = document.getElementById('news');

// -------------------------------
// EXECUTAR COMPROVA TOKEN AUTOMÀTIC
// -------------------------------
const isSignedPage = resultat !== null;
if (isSignedPage) {
  comprovaToken();
}

// -------------------------------
// LOGIN (només login.html)
// -------------------------------
if (form) {
  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    msg.textContent = '';

    const username = form.username.value.trim();
    const password = form.password.value.trim();

    if (!username || !password) {
      msg.textContent = 'Omple tots els camps!';
      return;
    }

    try {
      const resp = await fetch('http://127.0.0.1:3000/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username, password })
      });

      const data = await resp.json();

      if (!resp.ok) {
        msg.textContent = data.message || 'Error login';
        return;
      }

      // Guardem token al localStorage (simplificat)
      localStorage.setItem('token', data.token);
      window.location.href = 'signed.html';

    } catch (err) {
      msg.textContent = 'No es pot connectar al servidor';
      console.error(err);
    }
  });
}

async function comprovaToken() {
  const token = localStorage.getItem('token');
  if (!token) return window.location.href = 'login.html';

  try {
    // Podríem afegir check real, aquí només comprovem existència
    resultat.textContent = 'Benvingut! 🎉';
    carregaNoticies();
  } catch (err) {
    console.error(err);
    window.location.href = 'login.html';
  }
}

async function carregaNoticies() {
  const token = localStorage.getItem('token');
  try {
    const resp = await fetch('http://127.0.0.1:3000/noticies', {
      headers: { 'Authorization': 'Bearer ' + token }
    });
    const dades = await resp.json();

    newsContainer.innerHTML = dades.map(n => `
      <article>
        <h4>${n.title}</h4>
        <p>${n.content}</p>
        <small>Autor: ${n.author}</small><br>
        <a href="${n.url}" target="_blank">Llegir més</a>
      </article>
    `).join('');
  } catch (err) {
    newsContainer.innerHTML = '<p>Error carregant notícies.</p>';
    console.error(err);
  }
}

// -------------------------------
// LOGOUT
// -------------------------------
if (logoutBtn) {
  logoutBtn.onclick = () => {
    localStorage.removeItem('token');
    window.location.href = 'login.html';
  };
}
