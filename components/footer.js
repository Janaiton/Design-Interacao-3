const template = document.createElement('template');
template.innerHTML = `
  <style>
    footer {
      background:#0b1220;
      color:#fff;
      padding:1rem;
      text-align:center;
      margin-top:2rem;
    }
    footer small { opacity:0.8 }
  </style>
  <footer>
    <small>Janaiton — Projeto de Web Components e APIs</small>
  </footer>
`;

export class MeuFooter extends HTMLElement {
  constructor() {
    super();
    const shadow = this.attachShadow({mode:'open'});
    shadow.appendChild(template.content.cloneNode(true));
  }
}

customElements.define('meu-footer', MeuFooter);
