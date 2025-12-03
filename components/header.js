const template = document.createElement('template');
template.innerHTML = `
  <style>
    header {
      background: linear-gradient(90deg,#0f172a,#0b1220);
      color: #fff;
      padding: 1rem;
      text-align: center;
    }
    header h1 { margin: 0; font-size: 1.4rem; }
  </style>
  <header>
    <h1>Trabalho - Web Components & APIs</h1>
  </header>
`;

export class MeuHeader extends HTMLElement {
  constructor() {
    super();
    const shadow = this.attachShadow({mode: 'open'});
    shadow.appendChild(template.content.cloneNode(true));
  }
}

customElements.define('meu-header', MeuHeader);
