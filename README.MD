# Snake Game — Cozy Pixel Art Edition

![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)
![Canvas API](https://img.shields.io/badge/Canvas_API-4A3348?style=for-the-badge)
![Web Audio API](https://img.shields.io/badge/Web_Audio_API-FF6B7A?style=for-the-badge)
![Version](https://img.shields.io/badge/Version-2.0.0-7ED67E?style=for-the-badge)
![Status](https://img.shields.io/badge/Status-Concluído-56A85A?style=for-the-badge)

## Sobre o projeto

Recriação do clássico Snake Game, desenvolvida utilizando HTML5, CSS3 e JavaScript Vanilla, sem frameworks ou dependências JavaScript externas.

O projeto combina os fundamentos do desenvolvimento web com conceitos de desenvolvimento de jogos, renderização gráfica, gerenciamento de estado e programação de animações.

A segunda versão apresenta uma identidade visual Cozy Pixel Art, inspirada em jogos retrô de 8 bits, com cores pastéis, sprites personalizados, animações e efeitos sonoros.

A lógica original foi preservada durante o processo de redesign.

## Demonstração

<!-- Adicionar screenshot do jogo -->
<!-- Adicionar link da aplicação após o deploy -->

## Funcionalidades

### Gameplay

- Movimentação automática da cobra.
- Movimentação fluida com requestAnimationFrame.
- Interpolação linear de movimento (LERP).
- Sistema de alimentação e crescimento.
- Geração de comida em posições livres.
- Detecção de colisões com paredes e corpo.
- Proteção contra inversões indevidas de direção.
- Sistema de pontuação em tempo real.
- Condição de vitória.
- Reinicialização de partidas.

### Interface

- Identidade visual Cozy Pixel Art.
- Sprites personalizados em 8 bits.
- Cabeça da cobra com orientação dinâmica.
- Tabuleiro quadriculado.
- Tipografia retrô.
- Animações CSS.
- Botões interativos.
- Interface personalizada de Game Over e Vitória.
- Layout responsivo.
- Controles direcionais para dispositivos móveis.
- Indicadores visuais de foco.

### Áudio

- Efeito sonoro ao mudar de direção.
- Efeito sonoro ao coletar comida.
- Efeito sonoro de Game Over.
- Efeito sonoro de vitória.
- Síntese de áudio em tempo real.
- Sons gerados sem arquivos MP3 ou WAV.

### Persistência

- Armazenamento local do recorde.
- Recuperação automática da maior pontuação.
- Preservação do recorde após atualizar a página.

## Tecnologias utilizadas

| Tecnologia | Aplicação |
| --- | --- |
| HTML5 | Estrutura semântica |
| CSS3 | Estilização e responsividade |
| JavaScript ES6+ | Lógica e gerenciamento do jogo |
| Canvas API | Renderização gráfica e sprites |
| Web Audio API | Síntese de efeitos sonoros |
| LocalStorage | Persistência do recorde |
| RequestAnimationFrame | Renderização de animações |
| Flexbox | Organização dos componentes |
| CSS Grid | Controles direcionais |
| Google Fonts | Tipografia Press Start 2P |
| Git | Controle de versionamento |
| GitHub | Hospedagem do código-fonte |

## Implementações técnicas

### Game Loop

O jogo utiliza requestAnimationFrame para sincronizar a renderização gráfica com a frequência de atualização do navegador.

A lógica da partida é executada em passos fixos, separando a velocidade de movimentação da cobra da frequência de renderização.

Essa abordagem proporciona uma experiência visual mais fluida sem alterar as regras originais do jogo.

### Linear Interpolation (LERP)

A interpolação linear calcula posições intermediárias entre os estados anteriores e atuais dos segmentos da cobra.

A fórmula utilizada segue o princípio:

```javascript
const posicao = anterior + (atual - anterior) * progresso;
```

Essa técnica permite suavizar o deslocamento entre as células do tabuleiro.

### Delta Time

O Delta Time representa o tempo transcorrido entre dois quadros consecutivos.

Esse valor é utilizado para controlar o avanço da lógica e da renderização, contribuindo para uma experiência consistente em diferentes dispositivos.

### Fixed Time Step

A lógica do jogo funciona em intervalos fixos de 150 milissegundos, enquanto a renderização acompanha a frequência de atualização do navegador.

Essa separação permite manter a velocidade da partida sem limitar a animação à frequência das atualizações lógicas.

### Renderização em Pixel Art

Os elementos gráficos são representados por matrizes de caracteres.

Cada caractere corresponde a uma cor definida em uma paleta, enquanto os pontos representam áreas transparentes.

Exemplo de sprite:

```javascript
const spriteCorpo = [
    "..oooooo..",
    ".ollllggo.",
    "olllggggdo",
    "ollgggggdo",
    "ogggggggdo",
    "ogggggggdo",
    "ogggggggdo",
    "oggggggddo",
    ".oddddddo.",
    "..oooooo.."
];
```

Os sprites são renderizados utilizando a Canvas API, dispensando arquivos externos de imagem.

Também é utilizado um sistema de rotação de sprites para representar a direção da cabeça da cobra.

### Web Audio API

Os efeitos sonoros são sintetizados diretamente pelo navegador.

A implementação utiliza:

- AudioContext.
- OscillatorNode.
- GainNode.
- Controle de frequência.
- Controle de volume.
- Rampas exponenciais.
- Sequências de notas.

Essa abordagem permite gerar efeitos sonoros inspirados em jogos de 8 bits sem depender de arquivos externos de áudio.

### Gerenciamento de estado

A aplicação controla diferentes informações durante o ciclo de vida da partida:

- Estado da partida.
- Posição atual da cobra.
- Posição anterior da cobra.
- Direção de movimentação.
- Posição da comida.
- Pontuação atual.
- Maior pontuação.
- Estado da animação.
- Tempo acumulado.
- Controle de mudanças de direção.

### Persistência de dados

O recorde é armazenado utilizando LocalStorage.

Dessa forma, o jogador pode fechar ou atualizar a aplicação sem perder sua maior pontuação, desde que os dados locais do navegador sejam preservados.

## Identidade visual

A interface utiliza uma estética Cozy Pixel Art, combinando cores suaves, elementos retrô e uma tipografia inspirada em jogos clássicos.

### Paleta de cores

| Cor | Hexadecimal |
| --- | --- |
| Rosa pastel | `#FFD9E2` |
| Creme | `#FFF6E9` |
| Verde pastel | `#7ED67E` |
| Verde escuro | `#2F5D3A` |
| Vermelho rosado | `#FF6B7A` |
| Roxo escuro | `#4A3348` |

### Tipografia

Press Start 2P — Google Fonts.

## Como jogar

1. Clique no botão Iniciar.
2. Utilize as setas direcionais para movimentar a cobra.
3. Colete as maçãs para aumentar seu tamanho e pontuação.
4. Evite colidir com as paredes e com o próprio corpo.
5. Supere seu recorde.

### Controles

| Tecla | Ação |
| --- | --- |
| Arrow Up | Mover para cima |
| Arrow Down | Mover para baixo |
| Arrow Left | Mover para esquerda |
| Arrow Right | Mover para direita |

Em dispositivos móveis, utilize os controles direcionais disponibilizados na interface.

## Regras do jogo

- Cada maçã coletada adiciona 10 pontos.
- A cobra cresce a cada alimento coletado.
- Não é permitido inverter diretamente a direção da cobra.
- Colidir com as paredes encerra a partida.
- Colidir com o próprio corpo encerra a partida.
- Preencher todas as células disponíveis resulta em vitória.

## Estrutura do projeto

```text
snake-game/
│
├── index.html     # Estrutura da aplicação
├── style.css      # Interface, animações e responsividade
├── script.js      # Lógica, sprites e renderização
├── sons.js        # Síntese e reprodução de efeitos sonoros
└── README.md      # Documentação do projeto
```

## Como executar localmente

### Clone o repositório

```bash
git clone https://github.com/whothatboy/SNAKE-GAME.git
```

### Acesse o diretório

```bash
cd SNAKE-GAME
```

Abra o projeto em sua IDE de preferência e execute o arquivo `index.html` utilizando um servidor local, como o Live Server.

Não é necessário instalar pacotes, frameworks ou configurar um ambiente de build.

A conexão com a internet é utilizada para carregar a fonte do Google Fonts. Caso ela esteja indisponível, a aplicação utiliza uma fonte alternativa.

## Evolução do projeto

### V1.0.0 — Neon Arcade Edition

- Desenvolvimento da estrutura HTML.
- Implementação da identidade visual neon.
- Criação da lógica principal.
- Sistema de movimentação e colisões.
- Pontuação e recorde.
- Controles para dispositivos móveis.
- Refatoração do código.
- Otimização da movimentação com requestAnimationFrame.
- Implementação de interpolação linear.

### V2.0.0 — Cozy Pixel Art Edition

- Redesign completo da interface.
- Nova identidade visual.
- Sprites personalizados.
- Renderização em Pixel Art.
- Rotação dinâmica da cabeça da cobra.
- Tabuleiro quadriculado.
- Tipografia retrô.
- Novas animações CSS.
- Implementação da Web Audio API.
- Efeitos sonoros em 8 bits.
- Preservação das mecânicas originais.

## Aprendizados

Durante o desenvolvimento deste projeto, foram estudados e aplicados conceitos como:

- HTML semântico.
- CSS responsivo.
- Flexbox e CSS Grid.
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
- Princípio DRY.
- Refatoração de código.
- Controle de versionamento com Git.

A segunda versão também incorporou conceitos de renderização de sprites, animações CSS e síntese de áudio.

## Possíveis melhorias futuras

- Sistema de níveis de dificuldade.
- Seleção de temas visuais.
- Alternância entre os temas Neon e Cozy Pixel Art.
- Sistema de pausa.
- Controle de volume.
- Botão para ativar ou desativar sons.
- Suporte à preferência por movimento reduzido.
- Otimização da renderização de sprites.
- Diferentes modos de jogo.
- Ranking de jogadores.
- Configurações personalizadas.

## Desenvolvimento

Projeto desenvolvido como parte da minha jornada de aprendizado em desenvolvimento web e construção de portfólio.

A estrutura e as mecânicas principais foram construídas durante um processo de aprendizado prático, com auxílio de inteligência artificial para orientação, revisão de código, refatoração, otimização e aprimoramento visual.

## Autor

Desenvolvido por **WHOTHATBOY**.

[![GitHub](https://img.shields.io/badge/GitHub-WHOTHATBOY-181717?style=for-the-badge&logo=github)](https://github.com/whothatboy)

---

Projeto desenvolvido para fins educacionais e composição de portfólio em desenvolvimento web.