// Pega o elemento container do HTML onde vamos colocar os cards
const container = document.getElementById('container-personagens');

// Função principal para buscar e exibir os personagens
function buscarPersonagens() {
    // A URL da API que vamos consumir
    const url = 'https://rickandmortyapi.com/api/character';

    // 1. Fazendo a requisição para a API com fetch
    fetch(url)
        .then(response => {
            // 2. Convertendo a resposta da requisição para o formato JSON
            return response.json();
        })
        .then(dados => {
            // 3. Agora que temos os dados, vamos manipular o DOM
            console.log(dados.results); // Dica: use console.log para ver os dados que a API retornou!

            // 4. Para cada personagem na lista de resultados, criamos um card
            dados.results.forEach(personagem => {
                // Criando os elementos HTML
                const card = document.createElement('div');
                card.classList.add('card'); // Adiciona a classe CSS para estilização

                const imagem = document.createElement('img');
                imagem.src = personagem.image;
                imagem.alt = `Imagem de ${personagem.name}`;

                const infoDiv = document.createElement('div');
                infoDiv.classList.add('card-info');

                const nome = document.createElement('h2');
                nome.textContent = personagem.name;

                const status = document.createElement('p');
                status.textContent = `Status: ${personagem.status}`;
                
                const especie = document.createElement('p');
                especie.textContent = `Espécie: ${personagem.species}`;

                // Montando o card: adicionando os elementos filhos
                infoDiv.appendChild(nome);
                infoDiv.appendChild(status);
                infoDiv.appendChild(especie);

                card.appendChild(imagem);
                card.appendChild(infoDiv);

                // 5. Adicionando o card pronto ao container na página HTML
                container.appendChild(card);
            });
        })
        .catch(error => {
            // Tratamento de erro, caso a API falhe
            console.error('Erro ao buscar personagens:', error);
        });
}

// Chama a função para iniciar o processo quando a página carregar
buscarPersonagens();