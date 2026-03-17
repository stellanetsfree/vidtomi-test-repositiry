document.addEventListener('DOMContentLoaded', () => {
    const themeToggle = document.getElementById('theme-toggle');
    const icon = themeToggle.querySelector('i');
    const currentTheme = localStorage.getItem('theme') || 'light';

    // 저장된 테마 적용
    if (currentTheme === 'dark') {
        document.documentElement.setAttribute('data-theme', 'dark');
        icon.classList.replace('fa-moon', 'fa-sun');
    }

    themeToggle.addEventListener('click', () => {
        let theme = document.documentElement.getAttribute('data-theme');
        
        if (theme === 'dark') {
            document.documentElement.removeAttribute('data-theme');
            icon.classList.replace('fa-sun', 'fa-moon');
            localStorage.setItem('theme', 'light');
        } else {
            document.documentElement.setAttribute('data-theme', 'dark');
            icon.classList.replace('fa-moon', 'fa-sun');
            localStorage.setItem('theme', 'dark');
        }
    });
});

// Partnership Form Web Component
class PartnershipForm extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode: 'open' });
  }

  connectedCallback() {
    this.render();
  }

  render() {
    this.shadowRoot.innerHTML = `
      <style>
        :host {
          display: block;
          margin-top: 40px;
          text-align: left;
        }
        .form-container {
          background-color: var(--container-bg, #ffffff);
          padding: 25px;
          border-radius: 15px;
          border: 2px solid var(--accent-color, #E67E22);
          box-shadow: 0 4px 10px var(--shadow-color, rgba(0, 0, 0, 0.1));
          transition: background-color 0.3s, border-color 0.3s;
        }
        h3 {
          margin-top: 0;
          color: var(--accent-color, #E67E22);
          font-size: 1.5em;
          text-align: center;
          margin-bottom: 20px;
        }
        .form-group {
          margin-bottom: 15px;
        }
        label {
          display: block;
          margin-bottom: 5px;
          font-weight: 700;
          color: var(--text-primary, #333);
        }
        input, textarea {
          width: 100%;
          padding: 12px;
          border: 1px solid #ccc;
          border-radius: 8px;
          font-family: 'Nanum Gothic', sans-serif;
          font-size: 1rem;
          box-sizing: border-box;
          background-color: var(--container-bg, #fff);
          color: var(--text-primary, #333);
        }
        input:focus, textarea:focus {
          outline: none;
          border-color: var(--accent-color, #E67E22);
          box-shadow: 0 0 5px var(--accent-color, rgba(230, 126, 34, 0.5));
        }
        button {
          width: 100%;
          background-color: var(--accent-color, #E67E22);
          color: white;
          border: none;
          padding: 12px;
          border-radius: 25px;
          font-size: 1.1em;
          font-weight: 700;
          cursor: pointer;
          transition: background-color 0.3s, transform 0.2s;
          margin-top: 10px;
        }
        button:hover {
          background-color: var(--accent-hover, #D35400);
          transform: translateY(-2px);
        }
      </style>
      <div class="form-container">
        <h3>제휴 문의 🤝</h3>
        <form action="https://formspree.io/f/mlgpodab" method="POST">
          <div class="form-group">
            <label for="name">성함/기관명</label>
            <input type="text" id="name" name="name" placeholder="홍길동" required>
          </div>
          <div class="form-group">
            <label for="email">이메일 주소</label>
            <input type="email" id="email" name="email" placeholder="example@email.com" required>
          </div>
          <div class="form-group">
            <label for="message">문의 내용</label>
            <textarea id="message" name="message" rows="4" placeholder="제휴하고 싶은 내용을 적어주세요." required></textarea>
          </div>
          <button type="submit">문의 보내기</button>
        </form>
      </div>
    `;
  }
}
customElements.define('partnership-form', PartnershipForm);
