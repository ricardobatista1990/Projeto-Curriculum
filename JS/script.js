// Ficheiro: script.js

// Dados de simulação (Isto NÃO É uma ligação à base de dados real da OCC)
const baseDeDadosSimulada = {
    "92330": {
        nome: "Ricardo Batista",
        situacao: "Em Pleno Exercício de Funções (Ativo)",
        dataInscricao: "2015-03-01"
    },

};

/**
 * Simula a consulta de um Contabilista Certificado (CC)
 * com base no número de cédula inserido.
 */
function consultarCC() {
    // 1. Obter o valor da cédula
    const inputElement = document.getElementById('cedulaInput');
    const resultadoElement = document.getElementById('resultado-consulta');
    
    // Limpar o resultado anterior
    resultadoElement.innerHTML = '';
    
    const cedula = inputElement.value.trim();

    // 2. Validação básica da entrada
    if (cedula === "") {
        resultadoElement.style.color = 'red';
        resultadoElement.innerHTML = "Por favor, insira o número da Cédula Profissional.";
        return;
    }

    // 3. Consultar na base de dados simulada
    const ccData = baseDeDadosSimulada[cedula];

    // 4. Apresentar o resultado
    if (ccData) {
        // Encontrado: formatar e exibir os dados
        resultadoElement.style.color = '#1a73e8'; // Azul
        resultadoElement.innerHTML = `
            <p>✅ **Contabilista Certificado Encontrado**</p>
            <p><strong>Nome:</strong> ${ccData.nome}</p>
            <p><strong>Cédula n.º:</strong> ${cedula}</p>
            <p><strong>Situação:</strong> <span style="color: ${ccData.situacao.includes('Ativo') ? 'green' : 'orange'};">${ccData.situacao}</span></p>
            <p><strong>Inscrição desde:</strong> ${ccData.dataInscricao}</p>
        `;
    } else {
        // Não encontrado
        resultadoElement.style.color = 'red';
        resultadoElement.innerHTML = `
            <p>❌ **Atenção:** A Cédula n.º ${cedula} não foi encontrada na nossa base de dados simulada, ou o Contabilista não se encontra no Pleno Exercício de Funções.</p>
        `;
    }
}