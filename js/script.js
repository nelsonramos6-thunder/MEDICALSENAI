async function askAI() {
    const questionInput = document.getElementById('question');
    const responseDiv = document.getElementById('response');
    const questionText = questionInput.value.trim();

    // 1. Validação simples para não enviar campo vazio
    if (!questionText) {
        alert("Por favor, digite uma pergunta!");
        return;
    }

    // 2. Feedback visual de carregamento
    responseDiv.style.display = "block";
    responseDiv.innerText = "Buscando resposta médica...";

    // Limpa o campo de entrada para a próxima pergunta
    questionInput.value = "";

    // 3. Credenciais da sua API Azure
    const apiKey = "";
    const url = "";

    // 4. Estrutura da requisição com a instrução para REMOVER o Markdown
    const data = {
        model: "gpt-5.4",
        messages: [
            {
                // Este papel (system) dita as regras de comportamento do modelo
                role: "system",
                content: "Você é o assistente virtual MED HEALTH IA. Responda APENAS em texto puro e limpo. Nunca utilize formatações Markdown como asteriscos (**), cerquilhas (#), listas com traços (-) ou qualquer tipo de tag. Se precisar listar itens, use números (1., 2., 3.) seguidos de quebras de linha normais."

            },
            {
                role: "user",
                content: questionText
            }
        ],
        max_completion_tokens: 4096,
        reasoning_effort: "medium"
    };

    try {
        // 5. Chamada de rede via Fetch API
        const response = await fetch(url, {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                "Authorization": `Bearer ${apiKey}`
            },
            body: JSON.stringify(data)
        });

        if (!response.ok) {
            throw new Error(`Erro na API: ${response.status} - ${response.statusText}`);
        }

        const result = await response.json();
        
        // 6. Captura a resposta limpa enviada pela IA
        const aiResponse = result.choices[0].message.content;
        
        // 7. Renderiza o texto puro diretamente na tela
        responseDiv.innerText = aiResponse;

    } catch (error) {
        console.error("Erro na requisição:", error);
        responseDiv.innerText = "Desculpe, a MED HEALTH IA encontrou um erro ao processar sua solicitação.";
    }
}

// ==========================================
// CÓDIGO ADICIONADO PARA ATIVAR O ENTER
// ==========================================
// Aguarda o HTML carregar e adiciona o evento de escuta no input
document.addEventListener("DOMContentLoaded", () => {
    const questionInput = document.getElementById('question');

    if (questionInput) {
        questionInput.addEventListener("keydown", function(event) {
            // Se a tecla pressionada for o Enter
            if (event.key === "Enter") {
                event.preventDefault(); // Impede comportamentos indesejados da página
                askAI(); // Dispara a função de busca
            }
        });
    }
});