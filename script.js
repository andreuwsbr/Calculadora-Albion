// Função Corrigida para formatar o valor sem zeros à esquerda na parte inteira
function mascaraMoeda(input) {
    // 1. Limpa o valor, mantendo apenas dígitos
    let valor = input.value.replace(/\D/g, "");
    
    if (!valor) {
        input.value = "";
        return;
    }

    // 2. Garante o mínimo de 3 dígitos (para centavos)
    while (valor.length < 3) {
        valor = "0" + valor;
    }

    // 3. Separa parte inteira e centavos
    let parteInteira = valor.slice(0, -2);
    let centavos = valor.slice(-2);
    
    // CORREÇÃO: Remove zeros à esquerda da parte inteira
    parteInteira = parteInteira.replace(/^0+/, '');
    if (parteInteira === '') {
        parteInteira = '0';
    }
    
    // 4. Aplica o separador de milhar (ponto)
    let valorFormatado = "";
    let contador = 0;
    for (let i = parteInteira.length - 1; i >= 0; i--) {
        valorFormatado = parteInteira[i] + valorFormatado;
        contador++;
        if (contador % 3 === 0 && i !== 0) {
            valorFormatado = "." + valorFormatado;
        }
    }
    
    // 5. Atribui o novo valor formatado ao input (Ex: 1.000,00)
    input.value = valorFormatado + "," + centavos;
}

// Função principal de cálculo
function calcularEExibir() {
    let valorInicialString = document.getElementById('valor_inicial').value; 
    
    // LIMPEZA FINAL para o cálculo: Remove pontos de milhar, substitui vírgula por ponto.
    valorInicialString = valorInicialString.replace(/\./g, '').replace(',', '.'); 
    
    const valorInicial = parseFloat(valorInicialString) || 0; 
    const percentual = parseFloat(document.getElementById('percentual').value) || 0;

    // Define o formatador da moeda brasileira
    const formatador = new Intl.NumberFormat('pt-BR', {
        style: 'currency',
        currency: 'BRL',
    });
    
    // 2. Validação
    if (isNaN(valorInicial) || isNaN(percentual) || valorInicial < 0 || percentual < 0) {
        document.getElementById('valor_final').textContent = "Erro de Valor";
        document.getElementById('valor_desconto_display').textContent = formatador.format(0);
        return;
    }

    // 3. Processamento
    const percentualLimitado = Math.min(percentual, 100); 
    const fatorDesconto = percentualLimitado / 100;
    
    // Uso de Math.round para evitar imprecisão de ponto flutuante no JS
    const valorDoDesconto = Math.round((valorInicial * fatorDesconto) * 100) / 100;
    const valorFinal = Math.round((valorInicial - valorDoDesconto) * 100) / 100;

    // 4. Exibição dos Resultados Formatados
    document.getElementById('valor_final').textContent = formatador.format(valorFinal);
    document.getElementById('valor_desconto_display').textContent = formatador.format(valorDoDesconto);
}

// Inicialização: Aplica a máscara e calcula ao carregar a página
mascaraMoeda(document.getElementById('valor_inicial'));
calcularEExibir();