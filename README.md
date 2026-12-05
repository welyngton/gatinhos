# 🐱 Gatinhos Animados

🐕 **Site irmão:** [Cãezinhos Animados](https://welyngton.github.io/caezinhos/) ([código](https://github.com/welyngton/caezinhos))

Site feito em **Angular** com **102 caixinhas de exemplos** de animações de gatinhos: **mini gatinhos em
pixel art** (19 ações: andar, trotar, correr, pular, sentar, lamber a pata, bocejar, dormir, amassar
pãozinho, espreguiçar, espreitar, arrepiar...), o **galope de um gato de verdade** (silhuetas das fotos de
Muybridge, 1887), pendurados, seguindo o mouse, seguindo o cursor do teclado, espiando
atrás de botões, mexendo as patinhas, correndo em volta da página, batendo em botões aleatórios,
caçando, se espreguiçando, bocejando, dormindo enroladinhos e muito mais.

Pelagens prontas: **pretinho, branquinho, preto e branco (frajola), cinza rajado e laranjinha** —
e qualquer cor personalizada.

Cada caixinha mostra a **animação ao vivo**, botões para **trocar a pelagem** (ou escolher uma cor),
a **tabela de parâmetros** (inputs) explicados e o **código completo do componente**.

👉 **Veja ao vivo:** https://welyngton.github.io/gatinhos/

Os gatinhos são desenhos originais em SVG + CSS. A única exceção é o galope real: silhuetas recortadas
das fotos de Eadweard Muybridge, *Animal Locomotion*, prancha 719 (1887, domínio público), recortadas
pelo projeto [qflow-kit](https://github.com/llkhacquan/qflow-kit) (MIT) e vetorizadas com potrace.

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
│   ├── pixel-gato.ts       # 👾 motor dos sprites: poses → grade de 32 × 22 pixels
│   ├── mini-gato.ts        # 👾 <app-mini-gato acao="...">: pinta e anima os sprites
│   ├── gato-perfil.ts      # 🐈 gato de lado (usa o mini gato) para andar, trotar, galopar e pular
│   ├── galope-real.ts      # 📷 silhuetas do galope real (Muybridge)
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
- **Mini gatinhos em pixel art** (`compartilhado/pixel-gato.ts`): cada pose é descrita com formas simples
  (elipses e "cápsulas") e rasterizada numa grade de 32 × 22 pixels com contorno de 1 pixel, como um sprite
  de videogame. As poses seguem as fotos de Muybridge: andar em sequência lateral, trote em diagonal,
  galope em 6 quadros e pulo em 8. `ritmoDasPatas()` e `marchaPara()` casam o passo com a velocidade.
- **Galope real** (`compartilhado/galope-real.ts`): 9 silhuetas de um gato de verdade galopando.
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
