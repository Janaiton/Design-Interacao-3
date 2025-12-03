const template = document.createElement('template');
template.innerHTML = `
  <style>
    nav {
      display:flex;
      gap:0.5rem;
      justify-content:center;
      background:#f3f4f6;
      padding:0.5rem;
    }
    a {
      text-decoration:none;
      color:#0b1220;
      padding:0.4rem 0.8rem;
      border-radius:6px;
    }
    a.active {
      background:#0b1220;
      color:#fff;
    }
  </style>
  <nav>
    <a id="home" href="./index.html">Página 1 - CEP</a>
    <a id="pagina2" href="./pagina2.html">Página 2 - Promise.all</a>
  </nav>
`;

export class MeuMenu extends HTMLElement {
  constructor() {
    super();
    const shadow = this.attachShadow({mode:'open'});
    shadow.appendChild(template.content.cloneNode(true));

    // allow external attribute "active" to highlight current page
    this._active = this.getAttribute('active') || null;
  }

  connectedCallback() {
    if (this._active) {
      const el = this.shadowRoot.getElementById(this._active);
      if (el) el.classList.add('active');
    }
  }
}

customElements.define('meu-menu', MeuMenu);
