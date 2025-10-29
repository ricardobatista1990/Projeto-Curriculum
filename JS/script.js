// ===============================
// script.js - Simulação OCC
// ===============================

// Base de dados simulada de Contabilistas Certificados
const baseDeDadosSimulada = {
    "92330": {
        nome: "José Ricardo Borges Batista",
        situacao: "Em Pleno Exercício de Funções (Ativo)",
        dataInscricao: "2015-03-01"
    },
    "92331": {
        nome: "Ana Ferreira",
        situacao: "Suspenso",
        dataInscricao: "2018-07-15"
    },
    "92332": {
        nome: "João Silva",
        situacao: "Em Pleno Exercício de Funções (Ativo)",
        dataInscricao: "2012-11-20"
    }
};

/**
 * Simula a consulta de um Contabilista Certificado (CC)
 */
function consultarCC() {
    const inputElement = document.getElementById('cedulaInput');
    const resultadoElement = document.getElementById('resultado-consulta');
    
    // Limpar resultados anteriores
    resultadoElement.innerHTML = '';
    
    const cedula = inputElement.value.trim();

    // Validação básica
    if (cedula === "") {
        resultadoElement.style.color = 'red';
        resultadoElement.innerHTML = "Por favor, insira o número da Cédula Profissional.";
        return;
    }

    if (!/^\d+$/.test(cedula)) {
        resultadoElement.style.color = 'red';
        resultadoElement.innerHTML = "Número inválido. Use apenas dígitos.";
        return;
    }

    // Consultar base simulada
    const ccData = baseDeDadosSimulada[cedula];

    if (ccData) {
        // Contabilista encontrado
        resultadoElement.style.color = '#1a73e8';
        resultadoElement.innerHTML = `
            <p>✅ Contabilista Certificado Encontrado</p>
            <p><strong>Nome:</strong> ${ccData.nome}</p>
            <p><strong>Cédula n.º:</strong> ${cedula}</p>
            <p><strong>Situação:</strong> <span style="color: ${ccData.situacao.includes('Ativo') ? 'green' : 'orange'};">${ccData.situacao}</span></p>
            <p><strong>Inscrição desde:</strong> ${ccData.dataInscricao}</p>
        `;
    } else {
        // Não encontrado
        resultadoElement.style.color = 'red';
        resultadoElement.innerHTML = `
            <p>❌ Atenção: A Cédula n.º ${cedula} não foi encontrada na nossa base de dados simulada, ou o Contabilista não se encontra no Pleno Exercício de Funções.</p>
        `;
    }
}

// Permitir "Enter" para consultar
document.getElementById('cedulaInput').addEventListener('keypress', function(e) {
    if (e.key === 'Enter') {
        consultarCC();
    }
});
