document.addEventListener('DOMContentLoaded', () => {
    const toggleActive = (event) => {
        if (event.target.tagName === 'BUTTON') {
            event.target.classList.toggle('active');
        }
    };

    const toggleSingleActive = (event) => {
        if (event.target.tagName === 'BUTTON') {
            const parent = event.currentTarget;
            parent.querySelectorAll('button').forEach(btn => {
                btn.classList.remove('active');
            });
            event.target.classList.add('active');
        }
    }

    // Seleção única (Tipo de Cabelo, Química)
    document.getElementById('tipo-cabelo').addEventListener('click', toggleSingleActive);
    document.getElementById('tem-quimica').addEventListener('click', toggleSingleActive);

    // Seleção múltipla (Dias)
    document.getElementById('dias-disponiveis').addEventListener('click', toggleActive);

    // Adiciona um evento de clique básico para o botão Gerar
    document.querySelector('.botao-gerar').addEventListener('click', () => {
        const resultadoDiv = document.querySelector('.cronograma-resultado p');
        resultadoDiv.innerHTML = "Gerando... Aguarde um momento! ⏳";

        // Simulação de geração de cronograma (substituiria por lógica real)
        setTimeout(() => {
            resultadoDiv.innerHTML = `
                        <strong>Semana 1:</strong><br>
                        Seg: Hidratação 💧<br>
                        Qua: Nutrição 🥑<br>
                        Sáb: Reconstrução 💪<br><br>
                        <strong>Semana 2:</strong><br>
                        Seg: Nutrição 🥑<br>
                        Qui: Hidratação 💧<br>
                        Dom: Hidratação 💧
                    `;
        }, 1500);
    });
});