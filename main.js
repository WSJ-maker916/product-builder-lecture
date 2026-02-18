class LottoNumbers extends HTMLElement {
    constructor() {
        super();
        this.attachShadow({ mode: 'open' });
    }

    static get observedAttributes() {
        return ['numbers'];
    }

    attributeChangedCallback(name, oldValue, newValue) {
        if (name === 'numbers') {
            this.render();
        }
    }

    render() {
        const numbers = JSON.parse(this.getAttribute('numbers') || '[]');
        const styles = numbers.map((number, index) => {
            const hue = (360 / 6) * index;
            return `
                .number-${index} {
                    background: hsl(${hue}, 80%, 70%);
                }
            `;
        }).join('\n');

        this.shadowRoot.innerHTML = `
            <style>
                .lotto-numbers-wrapper {
                    display: flex;
                    justify-content: center;
                    gap: 12px;
                    flex-wrap: wrap;
                }
                .lotto-number {
                    width: 60px;
                    height: 60px;
                    border-radius: 50%;
                    display: flex;
                    justify-content: center;
                    align-items: center;
                    font-size: 1.8em;
                    font-weight: bold;
                    color: white;
                    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
                    transform: scale(0);
                    animation: pop-in 0.5s ease-out forwards;
                }

                @keyframes pop-in {
                    to {
                        transform: scale(1);
                    }
                }

                ${styles}
            </style>
            <div class="lotto-numbers-wrapper">
                ${numbers.map((number, index) => `
                    <div
                        class="lotto-number number-${index}"
                        style="animation-delay: ${index * 100}ms"
                    >
                        ${number}
                    </div>
                `).join('')}
            </div>
        `;
    }
}

customElements.define('lotto-numbers', LottoNumbers);

document.getElementById('generator-btn').addEventListener('click', () => {
    const numbers = new Set();
    while (numbers.size < 6) {
        numbers.add(Math.floor(Math.random() * 45) + 1);
    }

    const container = document.getElementById('lotto-numbers-container');
    container.innerHTML = ''; // Clear previous numbers

    const lottoNumbersElement = document.createElement('lotto-numbers');
    lottoNumbersElement.setAttribute('numbers', JSON.stringify([...numbers].sort((a, b) => a - b)));

    container.appendChild(lottoNumbersElement);
});
