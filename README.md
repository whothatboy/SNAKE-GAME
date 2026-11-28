# Snake Game

![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)
![Canvas API](https://img.shields.io/badge/Canvas_API-171717?style=for-the-badge)
![Status](https://img.shields.io/badge/Status-Concluído-39FF14?style=for-the-badge&logoColor=black)

## Sobre o projeto

Recriação do clássico Snake Game, desenvolvida utilizando HTML5, CSS3 e JavaScript Vanilla, sem frameworks ou dependências externas.

O projeto foi desenvolvido com o objetivo de aprofundar conhecimentos em lógica de programação, manipulação do DOM, gerenciamento de estado, renderização gráfica e desenvolvimento de interfaces responsivas.

A aplicação possui uma identidade visual inspirada em jogos arcade, com elementos neon, movimentação fluida e suporte para computadores e dispositivos móveis.

## Demonstração

<!-- Adicionar screenshot do projeto -->
<!-- Adicionar link da aplicação após o deploy -->

## Funcionalidades

- Movimentação automática da cobra.
- Animação fluida com requestAnimationFrame.
- Interpolação linear de movimento (LERP).
- Sistema de alimentação e crescimento.
- Geração de comida em posições livres do tabuleiro.
- Detecção de colisões com paredes e corpo.
- Sistema de pontuação em tempo real.
- Persistência do recorde utilizando LocalStorage.
- Proteção contra inversões indevidas de direção.
- Gerenciamento do estado da partida.
- Interface personalizada de Game Over e Vitória.
- Reinicialização de partidas.
- Controles pelo teclado.
- Controles direcionais para dispositivos móveis.
- Interface responsiva.
- Recursos básicos de acessibilidade.

## Tecnologias utilizadas

| Tecnologia | Aplicação |
| --- | --- |
| HTML5 | Estrutura semântica da aplicação |
| CSS3 | Estilização e responsividade |
| JavaScript | Lógica e gerenciamento do jogo |
| Canvas API | Renderização gráfica |
| LocalStorage | Persistência do recorde |
| Flexbox | Organização dos elementos |
| CSS Grid | Layout dos controles mobile |

## Implementações técnicas

### Game Loop

O jogo utiliza requestAnimationFrame para sincronizar a renderização gráfica com a frequência de atualização do navegador.

A lógica de movimentação é executada em intervalos fixos, mantendo a velocidade da partida independente da taxa de renderização.

### Linear Interpolation (LERP)

A interpolação linear é utilizada para calcular posições intermediárias entre os segmentos da cobra, proporcionando uma experiência visual mais fluida.

Essa implementação evita os saltos visuais entre as células do tabuleiro, preservando as regras originais do jogo.

### Delta Time

O tempo transcorrido entre os quadros é utilizado para controlar a execução da lógica e da renderização, contribuindo para uma experiência consistente em diferentes dispositivos.

### Gerenciamento de estado

A aplicação controla diferentes informações durante o ciclo de vida da partida:

- Estado da partida.
- Direção da cobra.
- Posição dos segmentos.
- Posição da comida.
- Pontuação atual.
- Maior pontuação.
- Estado da animação.
- Controle de mudanças de direção.

### Persistência de dados

O recorde do jogador é armazenado utilizando LocalStorage, permitindo que a maior pontuação seja preservada mesmo após fechar ou atualizar a página.

### Responsividade

A interface foi desenvolvida utilizando Flexbox, CSS Grid e Media Queries, adaptando-se a diferentes tamanhos de tela e oferecendo controles específicos para dispositivos com tela sensível ao toque como mecanismo principal de apontamento.

## Como jogar

1. Clique no botão "Iniciar".
2. Utilize as setas direcionais para movimentar a cobra.
3. Colete as comidas para aumentar seu tamanho e pontuação.
4. Evite colidir com as paredes e com o próprio corpo.
5. Supere seu recorde.

### Controles

| Tecla | Ação |
| --- | --- |
| Arrow Up | Mover para cima |
| Arrow Down | Mover para baixo |
| Arrow Left | Mover para esquerda |
| Arrow Right | Mover para direita |

Em dispositivos móveis, utilize os botões direcionais disponíveis na interface.

## Regras do jogo

- Cada comida coletada adiciona 10 pontos.
- A cobra cresce a cada comida coletada.
- Não é permitido inverter diretamente a direção da cobra.
- Colidir com as paredes encerra a partida.
- Colidir com o próprio corpo encerra a partida.
- Preencher todas as células disponíveis resulta em vitória.

## Estrutura do projeto

```text
snake-game/
│
├── index.html     # Estrutura da aplicação
├── style.css      # Estilização e responsividade
├── script.js      # Lógica e renderização do jogo
└── README.md      # Documentação do projeto
```

## Como executar localmente

Clone o repositório:

```bash
git clone https://github.com/whothatboy/snake-game.git
```

Acesse o diretório:

```bash
cd snake-game
```

Abra o projeto no Visual Studio Code:

```bash
code .
```

Execute o arquivo index.html utilizando a extensão Live Server.

Não é necessário instalar dependências ou configurar um ambiente de build.

## Aprendizados

Durante o desenvolvimento deste projeto, foram aplicados e aprofundados os seguintes conceitos:

- HTML semântico.
- CSS responsivo.
- Variáveis e constantes.
- Arrays e objetos.
- Funções e parâmetros.
- Estruturas condicionais.
- Estruturas de repetição.
- Manipulação do DOM.
- Manipulação de eventos.
- Canvas API.
- Game Loop.
- Delta Time.
- Fixed Time Step.
- Linear Interpolation.
- RequestAnimationFrame.
- Gerenciamento de estado.
- LocalStorage.
- Separação de responsabilidades.
- Princípio DRY (Don't Repeat Yourself).
- Refatoração de código.
- Legibilidade e manutenibilidade.

## Possíveis melhorias futuras

- Sistema de níveis de dificuldade.
- Personalização da aparência da cobra.
- Efeitos sonoros.
- Sistema de pausa.
- Diferentes modos de jogo.
- Ranking de jogadores.
- Configurações de velocidade.

## Autor

Desenvolvido por **WHOTHATBOY**.

[![GitHub](https://img.shields.io/badge/GitHub-WHOTHATBOY-181717?style=for-the-badge&logo=github)](https://github.com/whothatboy)

---

Projeto desenvolvido para fins educacionais e composição de portfólio em desenvolvimento web.
