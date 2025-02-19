// Configuração do Supabase
const SUPABASE_URL = 'SUA_URL_DO_SUPABASE';
const SUPABASE_KEY = 'SUA_CHAVE_DO_SUPABASE';
const supabase = supabase.createClient(SUPABASE_URL, SUPABASE_KEY);

// Função para enviar dados ao Supabase
async function enviarDados(event) {
    event.preventDefault();

    const modelo = document.getElementById('modelo').value;
    const parcela = parseInt(document.getElementById('parcela').value);
    const valor_mensal = parseFloat(document.getElementById('valor_mensal').value);
    const valor_carta_credito = parseFloat(document.getElementById('valor_carta_credito').value) || null;
    const nome_arquivo = document.getElementById('nome_arquivo').value;

    const { data, error } = await supabase
        .from('motos')
        .insert([
            {
                Modelo: modelo,
                Parcela: parcela,
                Valor_Mensal: valor_mensal,
                Valor_Carta_Credito: valor_carta_credito,
                "Nome do Arquivo": nome_arquivo,
                id_modelo_motos: null
            }
        ]);

    if (error) {
        document.getElementById('mensagem').textContent = 'Erro ao enviar dados: ' + error.message;
        document.getElementById('mensagem').style.color = 'red';
    } else {
        document.getElementById('mensagem').textContent = 'Dados enviados com sucesso!';
        document.getElementById('mensagem').style.color = 'green';
        document.getElementById('consorcioForm').reset();
    }
}

// Adicionar evento ao formulário
document.getElementById('consorcioForm').addEventListener('submit', enviarDados);