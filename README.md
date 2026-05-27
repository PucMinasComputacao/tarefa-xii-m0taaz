# Trabalho Prático - Semana 12

Nesta atividade, você vai utilizar a Fetch API para consumir dados reais de filmes a partir da The Movie DB (TMDBLinks to an external site.) e montar uma página que liste os resultados em cards, incluindo uma funcionalidade de pesquisa ou filtro. A ideia é que você pratique o fluxo completo de requisição assíncrona → tratamento dos dados → renderização no DOM → interação do usuário.

A atividade foi pensada para ser concluída em até 1h no laboratório, usando Visual Studio Code e um navegador.

 

Habilidades a serem trabalhadas
Consumo de APIs externas por meio de requisições assíncronas com Fetch API
Processamento de dados em JSON retornado pela APIs RESTful
Apresentação dinâmica de dados em páginas via manipulação do DOM
Implementação de lógicas de programação para montagem de componentes e pesquisa ou filtro de dados
Tratamento básico de erros em requisições

## Informações Gerais

- <b>Nome:</b> Rafael Mota Azevedo
- <b>Matricula:</b> 918434

- <b>End Point escolhido:</b> Filmes mais bem avaliados (Top Rated).

- <b>Breve descrição do fluxo:</b> Quando o site carrega, a função "init()" executa e puxa o "fetchMovies()", o qual requisita a API do TMDB usando um "fetch()". Depois a resposta é convertida para JSON e o array de filmes é retornado. Logo após, a função "renderMovies()" limpa o container de filmes e vê a lista recebida. Assim, para cada filme, a função "createMovieCard()" cria os cards com pôster, título, ano, nota e sinopse no container da página (com o css deixando-o em grid). Com isso, quando o usuário pesquisa por um nome, a função "searchMovies()" pega o texto digitado, pega o "fetchMovies(query)" de novo e, com esse termo, atualiza a lista exibida.

## Prints do trabalho

<<  COLOQUE A IMAGEM - TELA DA LISTA DDDE FILMES CARREGADA - AQUI >>

![Print Tela da Lista](public/images/Screenshot1.png)

<<  COLOQUE A IMAGEM - TELA DO RESULTADO APÓS USAR A PESQUISA/FILTRO - AQUI >>

![Print Tela do Resultado da Pesquisa](public/images/Screenshot2.png)