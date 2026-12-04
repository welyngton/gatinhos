# 🐱 Gatinhos Animados

Site feito em **Angular** com **45 caixinhas de exemplos** de animações de gatinhos: andando e trotando
com passada de gato de verdade, pendurados, seguindo o mouse, seguindo o cursor do teclado, espiando
atrás de botões, mexendo as patinhas, correndo em volta da página, batendo em botões aleatórios,
caçando, se espreguiçando, bocejando, dormindo enroladinhos e muito mais.

Pelagens prontas: **pretinho, branquinho, preto e branco (frajola), cinza rajado e laranjinha** —
e qualquer cor personalizada.

Cada caixinha mostra a **animação ao vivo**, botões para **trocar a pelagem** (ou escolher uma cor),
a **tabela de parâmetros** (inputs) explicados e o **código completo do componente**.

👉 **Veja ao vivo:** https://welyngton.github.io/gatinhos/

Todos os gatinhos são desenhos originais em SVG + CSS (nenhuma imagem externa).

## Como rodar

```bash
npm install
npm start          # abre em http://localhost:4200
npm run build      # gera a versão de produção em dist/
```

## Como o projeto está organizado

```
src/app/
├── compartilhado/          # peças reutilizáveis
│   ├── gato-frente.ts      # 🐱 gato sentado de frente (poses, olhar, orelhas, bocejo, lambida...)
│   ├── gato-perfil.ts      # 🐈 gato de lado com pernas articuladas e ciclo de caminhada real
│   ├── animacao.ts         # criarLoop() com requestAnimationFrame, lerp(), limitar(), aleatorio()
│   └── cores.ts            # pelagens (preto, branco, frajola, rajado, laranja) e utilitários de cor
├── gatinhos/               # 1 arquivo = 1 animação (componentes standalone)
│   ├── gato-correndo.ts
│   ├── gato-pendurado.ts
│   ├── gato-segue-mouse.ts
│   ├── gato-cursor-texto.ts
│   ├── gato-espiao-botao.ts
│   ├── gato-bate-botoes.ts
│   └── ...
├── vitrine/                # a "caixinha" de exemplo e o bloco de código
├── catalogo.ts             # lista de exemplos exibidos na página
└── codigos.gerados.ts      # gerado automaticamente (código + parâmetros)
```

### Ideias principais

- **Componentes standalone + signals** (`input()`, `signal()`, `computed()`), sem NgModules e sem zone.js.
- **Dois desenhos base** (`app-gato-frente` e `app-gato-perfil`) sabem mexer patas, rabo e olhos.
  Os exemplos só decidem *onde* o gato está e *o que* ele faz.
- **Movimento de gato de verdade** (`compartilhado/esqueleto-gato.ts`): o `app-gato-perfil` é movido
  por um esqueleto com pernas de 3 ossos calculadas por cinemática inversa — as patas ficam paradas no
  chão enquanto apoiam. Andar em sequência lateral (traseira → dianteira do mesmo lado → o outro lado),
  trote em diagonal, galope rotatório com a coluna encolhendo e esticando, ombros/escápulas e quadril
  subindo e descendo, cabeça estável e pulo completo (agacha, impulso, voo, pouso com as dianteiras,
  amortece). `ritmoDasPatas()` e `marchaPara()` casam o passo com a velocidade.
- **Pelagens**: todo gato aceita `pelagem="preto" | "branco" | "frajola" | "rajado" | "laranja"` e,
  se quiser, `cor`, `corDetalhe` e `corOlhos` personalizadas.
- Animações simples usam só **CSS `@keyframes`**; as interativas (mouse, teclado, laser, bordas)
  usam **`requestAnimationFrame`** através do helper `criarLoop()`.
- **Parâmetros documentados no próprio código**: cada `input()` tem um comentário `/** ... */`.
  O script `scripts/gerar-codigos.mjs` lê esses comentários e monta as tabelas de parâmetros
  do site automaticamente — a documentação nunca fica desatualizada.

## Usando um gatinho no seu projeto

Copie `src/app/compartilhado/` e o arquivo do exemplo que quiser, e use no template:

```html
<app-gato-correndo pelagem="frajola" [velocidade]="50" direcao="esquerda" />
<app-gato-correndo pelagem="laranja" marcha="trote" [velocidade]="130" />
<app-gato-espiao-botao lado="cima" pelagem="preto" texto="Salvar" />
<app-gato-cursor-texto pelagem="rajado" cor="#8b5cf6" />
```

## Criando um exemplo novo

1. Crie `src/app/gatinhos/meu-gato.ts` (use os outros como modelo e documente cada `input()`).
2. Adicione um item em `src/app/catalogo.ts`.
3. `npm start` — a caixinha aparece com demo, parâmetros e código.

## Publicação

O workflow `.github/workflows/deploy.yml` compila com `--base-href /gatinhos/` e publica no
GitHub Pages a cada push na branch `main`.
