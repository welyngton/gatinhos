// ⚠️ ARQUIVO GERADO AUTOMATICAMENTE por scripts/gerar-codigos.mjs — não edite à mão.
import { CodigoFonte } from './vitrine/tipos';

export const CODIGOS: Record<string, CodigoFonte> = {
  "chuva-gatinhos.ts": {
    "pasta": "src/app/gatinhos",
    "fonte": "import { Component, computed, input } from '@angular/core';\nimport { GatoFrente } from '../compartilhado/gato-frente';\nimport { pelagemAleatoria } from '../compartilhado/cores';\nimport { aleatorio } from '../compartilhado/animacao';\n\n/**\n * 🌧️ Chuva de gatinhos! Cada gato cai girando, com posição,\n * tamanho, velocidade e cor sorteados. Só CSS depois do sorteio.\n */\n@Component({\n  selector: 'app-chuva-gatinhos',\n  imports: [GatoFrente],\n  template: `\n    @for (g of gotas(); track $index) {\n      <div class=\"gota\" [style.left.%]=\"g.x\" [style.animation-duration.s]=\"g.duracao\" [style.animation-delay.s]=\"g.atraso\">\n        <app-gato-frente [cor]=\"g.cor\" [tamanho]=\"g.tamanho\" [piscar]=\"false\" [abanarRabo]=\"false\" />\n      </div>\n    }\n  `,\n  styles: `\n    :host { display: block; position: relative; width: 100%; height: 100%; overflow: hidden; background: linear-gradient(#dff3ff, #fff); }\n    .gota { position: absolute; top: 0; animation: cair linear infinite; }\n    @keyframes cair {\n      from { transform: translateY(-80px) rotate(0); }\n      to { transform: translateY(260px) rotate(360deg); }\n    }\n  `,\n})\nexport class ChuvaGatinhos {\n  /** Quantos gatinhos caem ao mesmo tempo. */\n  readonly quantidade = input(12);\n  /** Menor tempo de queda, em segundos (gatinhos mais rápidos). */\n  readonly tempoMin = input(2);\n  /** Maior tempo de queda, em segundos (gatinhos mais lentos). */\n  readonly tempoMax = input(5);\n\n  protected readonly gotas = computed(() =>\n    Array.from({ length: this.quantidade() }, () => {\n      const duracao = aleatorio(this.tempoMin(), this.tempoMax());\n      return {\n        x: aleatorio(0, 92),\n        tamanho: aleatorio(22, 44),\n        duracao,\n        atraso: -aleatorio(0, duracao), // começa \"no meio\" para já ter gatos na tela\n        cor: pelagemAleatoria(),\n      };\n    }),\n  );\n}\n",
    "parametros": [
      {
        "nome": "quantidade",
        "tipo": "number",
        "padrao": "12",
        "descricao": "Quantos gatinhos caem ao mesmo tempo."
      },
      {
        "nome": "tempoMin",
        "tipo": "number",
        "padrao": "2",
        "descricao": "Menor tempo de queda, em segundos (gatinhos mais rápidos)."
      },
      {
        "nome": "tempoMax",
        "tipo": "number",
        "padrao": "5",
        "descricao": "Maior tempo de queda, em segundos (gatinhos mais lentos)."
      }
    ]
  },
  "corrida-gatinhos.ts": {
    "pasta": "src/app/gatinhos",
    "fonte": "import { Component, computed, input } from '@angular/core';\nimport { GatoPerfil } from '../compartilhado/gato-perfil';\nimport { LISTA_PELAGENS } from '../compartilhado/cores';\nimport { aleatorio } from '../compartilhado/animacao';\n\n/**\n * 🏁 Corrida de gatinhos: vários gatos, cada um na sua raia e com\n * velocidade sorteada. Mostra como reaproveitar o `app-gato-perfil`\n * dentro de um `@for`.\n */\n@Component({\n  selector: 'app-corrida-gatinhos',\n  imports: [GatoPerfil],\n  template: `\n    @for (corredor of corredores(); track $index) {\n      <div class=\"raia\">\n        <div class=\"corredor\" [style.animation-duration]=\"corredor.duracao + 's'\" [style.animation-delay]=\"corredor.atraso + 's'\">\n          <app-gato-perfil [cor]=\"corredor.cor\" [tamanho]=\"tamanho()\" [correndo]=\"true\" [velocidade]=\"5 / corredor.duracao\" />\n        </div>\n      </div>\n    }\n  `,\n  styles: `\n    :host { display: flex; flex-direction: column; justify-content: space-evenly; width: 100%; height: 100%; overflow: hidden; }\n    .raia { position: relative; flex: 1; border-bottom: 2px dashed #e7d7c9; }\n    .corredor { position: absolute; bottom: 2px; animation: correr 4s linear infinite; }\n    @keyframes correr { from { left: -90px; } to { left: 100%; } }\n  `,\n})\nexport class CorridaGatinhos {\n  /** Quantos gatinhos participam da corrida. */\n  readonly quantidade = input(3);\n  /** Largura de cada gatinho em pixels. */\n  readonly tamanho = input(56);\n  /** Tempo mínimo (s) para cruzar a pista; cada gato sorteia um valor entre o mínimo e o máximo. */\n  readonly tempoMin = input(2.5);\n  /** Tempo máximo (s) para cruzar a pista. */\n  readonly tempoMax = input(6);\n\n  /** Sorteia cor, duração e atraso de cada corredor. */\n  protected readonly corredores = computed(() =>\n    Array.from({ length: this.quantidade() }, (_, i) => ({\n      cor: LISTA_PELAGENS[i % LISTA_PELAGENS.length],\n      duracao: aleatorio(this.tempoMin(), this.tempoMax()),\n      atraso: -aleatorio(0, 3),\n    })),\n  );\n}\n",
    "parametros": [
      {
        "nome": "quantidade",
        "tipo": "number",
        "padrao": "3",
        "descricao": "Quantos gatinhos participam da corrida."
      },
      {
        "nome": "tamanho",
        "tipo": "number",
        "padrao": "56",
        "descricao": "Largura de cada gatinho em pixels."
      },
      {
        "nome": "tempoMin",
        "tipo": "number",
        "padrao": "2.5",
        "descricao": "Tempo mínimo (s) para cruzar a pista; cada gato sorteia um valor entre o mínimo e o máximo."
      },
      {
        "nome": "tempoMax",
        "tipo": "number",
        "padrao": "6",
        "descricao": "Tempo máximo (s) para cruzar a pista."
      }
    ]
  },
  "gato-acenando.ts": {
    "pasta": "src/app/gatinhos",
    "fonte": "import { Component, input } from '@angular/core';\nimport { GatoFrente } from '../compartilhado/gato-frente';\n\n/**\n * 👋 Gatinho acenando com a patinha e um balão de fala.\n *\n * Usa a pose `bracos=\"aceno\"` do `app-gato-frente`.\n */\n@Component({\n  selector: 'app-gato-acenando',\n  imports: [GatoFrente],\n  template: `\n    <div class=\"balao\">{{ mensagem() }}</div>\n    <app-gato-frente [cor]=\"cor()\" [tamanho]=\"tamanho()\" bracos=\"aceno\" [velocidade]=\"velocidade()\" />\n  `,\n  styles: `\n    :host { display: flex; align-items: center; justify-content: center; gap: 4px; width: 100%; height: 100%; }\n    .balao {\n      position: relative; padding: 8px 14px; border-radius: 16px; background: #fff; border: 2px solid #3b2a2a;\n      font-weight: 700; animation: flutuar 2s ease-in-out infinite;\n    }\n    .balao::after {\n      content: ''; position: absolute; right: -10px; top: 50%; border: 6px solid transparent; border-left: 8px solid #3b2a2a;\n      transform: translateY(-50%);\n    }\n    @keyframes flutuar { 0%, 100% { transform: translateY(0); } 50% { transform: translateY(-5px); } }\n  `,\n})\nexport class GatoAcenando {\n  /** Texto do balão de fala. */\n  readonly mensagem = input('Oiê!');\n  /** Cor da pelagem. */\n  readonly cor = input('#f3e9dc');\n  /** Largura do gatinho em pixels. */\n  readonly tamanho = input(90);\n  /** Velocidade do aceno (1 = normal). */\n  readonly velocidade = input(1);\n}\n",
    "parametros": [
      {
        "nome": "mensagem",
        "tipo": "string",
        "padrao": "'Oiê!'",
        "descricao": "Texto do balão de fala."
      },
      {
        "nome": "cor",
        "tipo": "string",
        "padrao": "'#f3e9dc'",
        "descricao": "Cor da pelagem."
      },
      {
        "nome": "tamanho",
        "tipo": "number",
        "padrao": "90",
        "descricao": "Largura do gatinho em pixels."
      },
      {
        "nome": "velocidade",
        "tipo": "number",
        "padrao": "1",
        "descricao": "Velocidade do aceno (1 = normal)."
      }
    ]
  },
  "gato-amassando.ts": {
    "pasta": "src/app/gatinhos",
    "fonte": "import { Component, input } from '@angular/core';\nimport { GatoFrente } from '../compartilhado/gato-frente';\n\n/**\n * 🍞 Gatinho \"amassando pãozinho\" numa almofada: as patinhas da frente\n * sobem e descem alternadas, e a almofada afunda a cada apertão.\n *\n * Toda a mágica das patinhas está no input `amassar` do `app-gato-frente`.\n */\n@Component({\n  selector: 'app-gato-amassando',\n  imports: [GatoFrente],\n  template: `\n    <div class=\"cena\" [style.--ritmo]=\"0.8 / velocidade() + 's'\">\n      <app-gato-frente [cor]=\"cor()\" [tamanho]=\"tamanho()\" [amassar]=\"true\" [velocidade]=\"velocidade()\" [olharY]=\"0.4\" [listras]=\"true\" />\n      <div class=\"almofada\"></div>\n    </div>\n  `,\n  styles: `\n    :host { display: flex; align-items: flex-end; justify-content: center; width: 100%; height: 100%; padding-bottom: 10px; box-sizing: border-box; }\n    .cena { display: flex; flex-direction: column; align-items: center; }\n    .almofada {\n      width: 150px; height: 26px; margin-top: -14px; border-radius: 50%;\n      background: radial-gradient(circle at 50% 40%, #ffb4c6, #e5738f);\n      animation: afundar calc(var(--ritmo) / 2) ease-in-out infinite;\n    }\n    @keyframes afundar { 0%, 100% { transform: scaleY(1); } 50% { transform: scaleY(.85); } }\n  `,\n})\nexport class GatoAmassando {\n  /** Cor da pelagem. */\n  readonly cor = input('#f4a261');\n  /** Largura do gatinho em pixels. */\n  readonly tamanho = input(90);\n  /** Velocidade das patinhas (1 = normal, 2 = o dobro). */\n  readonly velocidade = input(1);\n}\n",
    "parametros": [
      {
        "nome": "cor",
        "tipo": "string",
        "padrao": "'#f4a261'",
        "descricao": "Cor da pelagem."
      },
      {
        "nome": "tamanho",
        "tipo": "number",
        "padrao": "90",
        "descricao": "Largura do gatinho em pixels."
      },
      {
        "nome": "velocidade",
        "tipo": "number",
        "padrao": "1",
        "descricao": "Velocidade das patinhas (1 = normal, 2 = o dobro)."
      }
    ]
  },
  "gato-bate-botoes.ts": {
    "pasta": "src/app/gatinhos",
    "fonte": "import { Component, DestroyRef, ElementRef, computed, inject, input, signal, viewChildren } from '@angular/core';\nimport { GatoPerfil } from '../compartilhado/gato-perfil';\n\n/**\n * 💥 Gatinho atrapalhado que corre até um botão ALEATÓRIO, dá uma\n * cabeçada nele (o botão treme) e parte para o próximo.\n *\n * Ciclo:\n * 1. Sorteia um botão diferente do atual.\n * 2. Calcula a posição ao lado do botão e manda o gato para lá\n *    (uma `transition` de CSS faz a corrida; a duração depende da distância).\n * 3. Ao chegar, marca o botão como \"batido\" por um instante e repete.\n *\n * Clicar num botão também chama o gatinho até ele.\n */\n@Component({\n  selector: 'app-gato-bate-botoes',\n  imports: [GatoPerfil],\n  template: `\n    <div class=\"grade\">\n      @for (rotulo of rotulos(); track $index) {\n        <button #botao type=\"button\" [class.batido]=\"batido() === $index\" (click)=\"irPara($index)\">{{ rotulo }}</button>\n      }\n    </div>\n    <div\n      class=\"gato\"\n      [style.transition-duration.s]=\"duracaoCorrida()\"\n      [style.transform]=\"'translate(' + x() + 'px,' + y() + 'px) scaleX(' + (esquerda() ? -1 : 1) + ')'\"\n    >\n      <app-gato-perfil [cor]=\"cor()\" [tamanho]=\"tamanho()\" [correndo]=\"correndo()\" [velocidade]=\"2\" />\n    </div>\n  `,\n  styles: `\n    :host { display: block; position: relative; width: 100%; height: 100%; overflow: hidden; }\n    .grade { display: grid; grid-template-columns: repeat(3, 1fr); gap: 22px 40px; padding: 26px 40px; }\n    button {\n      padding: 8px 4px; border: none; border-radius: 8px; background: #8ecae6; color: #023047; font: 600 13px inherit;\n      box-shadow: 0 3px 0 #5fa8c9; cursor: pointer;\n    }\n    button.batido { animation: tremer .45s; background: #ffb703; }\n    .gato { position: absolute; left: 0; top: 0; transition-property: transform; transition-timing-function: ease-in-out; pointer-events: none; z-index: 1; }\n    @keyframes tremer {\n      0%, 100% { transform: translate(0) rotate(0); }\n      20% { transform: translate(-4px, -2px) rotate(-6deg); }\n      40% { transform: translate(4px, 1px) rotate(5deg); }\n      60% { transform: translate(-3px, 0) rotate(-3deg); }\n      80% { transform: translate(2px, -1px) rotate(2deg); }\n    }\n  `,\n})\nexport class GatoBateBotoes {\n  /** Textos dos botões (a quantidade de botões vem daqui). */\n  readonly rotulos = input(['Miau', 'Ração', 'Soneca', 'Novelo', 'Petisco', 'Caixa']);\n  /** Cor da pelagem. */\n  readonly cor = input('#f4a261');\n  /** Largura do gatinho em pixels. */\n  readonly tamanho = input(50);\n  /** Velocidade de corrida em pixels por segundo. */\n  readonly velocidade = input(260);\n  /** Milissegundos de \"tontura\" depois de cada batida, antes de correr de novo. */\n  readonly pausa = input(500);\n\n  private readonly host = inject(ElementRef).nativeElement as HTMLElement;\n  private readonly botoes = viewChildren<ElementRef<HTMLButtonElement>>('botao');\n  private timer?: ReturnType<typeof setTimeout>;\n  private atual = -1;\n\n  protected readonly x = signal(0);\n  protected readonly y = signal(150);\n  protected readonly esquerda = signal(false);\n  protected readonly correndo = signal(false);\n  protected readonly batido = signal(-1);\n  protected readonly duracaoCorrida = signal(0);\n  protected readonly totalBotoes = computed(() => this.rotulos().length);\n\n  constructor() {\n    this.timer = setTimeout(() => this.proximoBotao(), 600);\n    inject(DestroyRef).onDestroy(() => clearTimeout(this.timer));\n  }\n\n  /** Sorteia um botão diferente do atual. */\n  private proximoBotao(): void {\n    let sorteado = this.atual;\n    while (sorteado === this.atual && this.totalBotoes() > 1) {\n      sorteado = Math.floor(Math.random() * this.totalBotoes());\n    }\n    this.irPara(sorteado);\n  }\n\n  /** Manda o gato até o botão `indice` e agenda a batida. */\n  protected irPara(indice: number): void {\n    const botao = this.botoes()[indice]?.nativeElement;\n    if (!botao) return;\n    clearTimeout(this.timer);\n    this.atual = indice;\n\n    // Posição do botão relativa à caixa\n    const caixa = this.host.getBoundingClientRect();\n    const r = botao.getBoundingClientRect();\n    const meioY = r.top - caixa.top + r.height / 2 - this.tamanho() * 0.45;\n\n    // Vem pela esquerda se o gato está à esquerda do botão; senão, pela direita\n    const vemDaEsquerda = this.x() + this.tamanho() / 2 < r.left - caixa.left + r.width / 2;\n    const destinoX = vemDaEsquerda ? r.left - caixa.left - this.tamanho() + 6 : r.right - caixa.left - 6;\n\n    const distancia = Math.hypot(destinoX - this.x(), meioY - this.y());\n    const segundos = Math.max(distancia / this.velocidade(), 0.2);\n\n    this.esquerda.set(!vemDaEsquerda);\n    this.duracaoCorrida.set(segundos);\n    this.correndo.set(true);\n    this.x.set(destinoX);\n    this.y.set(meioY);\n\n    // Chegou: BUM! O botão treme, o gato descansa e vai para o próximo\n    this.timer = setTimeout(() => {\n      this.correndo.set(false);\n      this.batido.set(indice);\n      this.timer = setTimeout(() => {\n        this.batido.set(-1);\n        this.proximoBotao();\n      }, this.pausa());\n    }, segundos * 1000);\n  }\n}\n",
    "parametros": [
      {
        "nome": "rotulos",
        "tipo": "string[]",
        "padrao": "['Miau', 'Ração', 'Soneca', 'Novelo', 'Petisco', 'Caixa']",
        "descricao": "Textos dos botões (a quantidade de botões vem daqui)."
      },
      {
        "nome": "cor",
        "tipo": "string",
        "padrao": "'#f4a261'",
        "descricao": "Cor da pelagem."
      },
      {
        "nome": "tamanho",
        "tipo": "number",
        "padrao": "50",
        "descricao": "Largura do gatinho em pixels."
      },
      {
        "nome": "velocidade",
        "tipo": "number",
        "padrao": "260",
        "descricao": "Velocidade de corrida em pixels por segundo."
      },
      {
        "nome": "pausa",
        "tipo": "number",
        "padrao": "500",
        "descricao": "Milissegundos de \"tontura\" depois de cada batida, antes de correr de novo."
      }
    ]
  },
  "gato-caixa-papelao.ts": {
    "pasta": "src/app/gatinhos",
    "fonte": "import { Component, input, signal } from '@angular/core';\nimport { GatoFrente } from '../compartilhado/gato-frente';\n\n/**\n * 📦 Gatinho escondido numa caixa de papelão.\n *\n * Passe o mouse para ele espiar; clique para ele pular para fora\n * (clique de novo para ele voltar). As abas da caixa abrem junto.\n */\n@Component({\n  selector: 'app-gato-caixa-papelao',\n  imports: [GatoFrente],\n  host: { '(click)': 'fora.set(!fora())' },\n  template: `\n    <div class=\"caixa\" [class.fora]=\"fora()\">\n      <!-- Janela com overflow: hidden; corta o gato na altura do fundo da caixa -->\n      <div class=\"janela\">\n        <div class=\"gato\">\n          <app-gato-frente [cor]=\"cor()\" [tamanho]=\"tamanho()\" [bracos]=\"fora() ? 'aceno' : 'baixo'\" />\n        </div>\n      </div>\n      <div class=\"aba esq\"></div>\n      <div class=\"aba dir\"></div>\n      <div class=\"frente\">{{ etiqueta() }}</div>\n    </div>\n  `,\n  styles: `\n    :host { display: flex; align-items: flex-end; justify-content: center; width: 100%; height: 100%; padding-bottom: 10px; box-sizing: border-box; cursor: pointer; user-select: none; }\n    .caixa { position: relative; width: 130px; height: 80px; }\n    .frente {\n      position: absolute; inset: 0; z-index: 2; background: #c8a27a; border: 2px solid #8b6a47; border-radius: 4px;\n      display: flex; align-items: center; justify-content: center; font: 700 12px monospace; color: #6b4f33;\n    }\n    .aba { position: absolute; top: 0; width: 65px; height: 22px; background: #b88f66; border: 2px solid #8b6a47; z-index: 3; transition: transform .3s; }\n    .aba.esq { left: 0; transform-origin: 0 0; }\n    .aba.dir { right: 0; transform-origin: 100% 0; }\n    /* O gato fica dentro da caixa (atrás da frente), cortado pela janela */\n    .janela { position: absolute; left: -20px; right: -20px; bottom: 0; height: 240px; overflow: hidden; z-index: 1; pointer-events: none; }\n    .gato { position: absolute; left: 50%; bottom: 0; transform: translate(-50%, 45%); transition: transform .4s cubic-bezier(.34, 1.56, .64, 1); }\n    :host(:hover) .gato { transform: translate(-50%, -18%); }\n    :host(:hover) .aba.esq { transform: rotate(-120deg); }\n    :host(:hover) .aba.dir { transform: rotate(120deg); }\n    .fora .gato { transform: translate(-50%, -55%) !important; }\n    .fora .aba.esq { transform: rotate(-160deg); }\n    .fora .aba.dir { transform: rotate(160deg); }\n  `,\n})\nexport class GatoCaixaPapelao {\n  /** Cor da pelagem. */\n  readonly cor = input('#d4a373');\n  /** Largura do gatinho em pixels. */\n  readonly tamanho = input(80);\n  /** Texto escrito na caixa. */\n  readonly etiqueta = input('FRÁGIL • MIAU');\n\n  /** `true` quando o gato pulou para fora da caixa. */\n  protected readonly fora = signal(false);\n}\n",
    "parametros": [
      {
        "nome": "cor",
        "tipo": "string",
        "padrao": "'#d4a373'",
        "descricao": "Cor da pelagem."
      },
      {
        "nome": "tamanho",
        "tipo": "number",
        "padrao": "80",
        "descricao": "Largura do gatinho em pixels."
      },
      {
        "nome": "etiqueta",
        "tipo": "string",
        "padrao": "'FRÁGIL • MIAU'",
        "descricao": "Texto escrito na caixa."
      }
    ]
  },
  "gato-contorno.ts": {
    "pasta": "src/app/gatinhos",
    "fonte": "import { Component, ElementRef, inject, input, signal } from '@angular/core';\nimport { GatoPerfil } from '../compartilhado/gato-perfil';\nimport { criarLoop } from '../compartilhado/animacao';\n\n/**\n * 🔄 Gatinho correndo em volta das BORDAS — da caixa ou da página inteira.\n *\n * O perímetro é tratado como uma \"pista\" de comprimento\n * 2 × (largura + altura). A variável `percorrido` diz quantos pixels\n * o gato já andou; a partir dela descobrimos em qual lado ele está,\n * a posição (x, y) e o giro (0°, 90°, 180°, 270°).\n */\n@Component({\n  selector: 'app-gato-contorno',\n  imports: [GatoPerfil],\n  template: `\n    <div class=\"gato\" [class.fixo]=\"pagina()\" [style.transform]=\"transformacao()\">\n      <app-gato-perfil [cor]=\"cor()\" [tamanho]=\"tamanho()\" [correndo]=\"true\" [velocidade]=\"velocidade() / 120\" />\n    </div>\n  `,\n  styles: `\n    :host { display: block; position: relative; width: 100%; height: 100%; }\n    .gato { position: absolute; left: 0; top: 0; pointer-events: none; transform-origin: 0 0; }\n    .gato.fixo { position: fixed; z-index: 1000; }\n  `,\n})\nexport class GatoContorno {\n  /** Cor da pelagem. */\n  readonly cor = input('#e76f51');\n  /** Largura do gatinho em pixels. */\n  readonly tamanho = input(50);\n  /** Velocidade em pixels por segundo. */\n  readonly velocidade = input(180);\n  /** `false` = corre na borda da caixa; `true` = corre na borda da janela do navegador. */\n  readonly pagina = input(false);\n\n  private readonly host = inject(ElementRef).nativeElement as HTMLElement;\n  private percorrido = 0;\n  protected readonly transformacao = signal('');\n\n  constructor() {\n    criarLoop((dt) => {\n      // Tamanho da \"pista\": a caixa ou a janela\n      const largura = this.pagina() ? document.documentElement.clientWidth : this.host.clientWidth;\n      const altura = this.pagina() ? innerHeight : this.host.clientHeight;\n      const T = this.tamanho(); // comprimento do gato\n      const H = T * 0.68; // altura do gato\n      // Comprimento útil de cada lado (descontando o próprio gato)\n      const Lh = largura - T;\n      const Lv = altura - T;\n      const perimetro = 2 * (Lh + Lv);\n      if (Lh <= 0 || Lv <= 0) return; // área pequena demais (ou invisível)\n\n      this.percorrido = (this.percorrido + this.velocidade() * dt) % perimetro;\n      let e = this.percorrido;\n\n      // O giro é aplicado a partir do canto superior esquerdo do gato\n      let x: number, y: number, giro: number;\n      if (e < Lh) {\n        [x, y, giro] = [e, altura - H, 0]; // chão: indo para a direita\n      } else if ((e -= Lh) < Lv) {\n        [x, y, giro] = [largura - H, altura - e, -90]; // parede direita: subindo\n      } else if ((e -= Lv) < Lh) {\n        [x, y, giro] = [largura - e, H, 180]; // teto: de ponta-cabeça, indo para a esquerda\n      } else {\n        e -= Lh;\n        [x, y, giro] = [H, e, 90]; // parede esquerda: descendo\n      }\n      this.transformacao.set(`translate(${x}px, ${y}px) rotate(${giro}deg)`);\n    });\n  }\n}\n",
    "parametros": [
      {
        "nome": "cor",
        "tipo": "string",
        "padrao": "'#e76f51'",
        "descricao": "Cor da pelagem."
      },
      {
        "nome": "tamanho",
        "tipo": "number",
        "padrao": "50",
        "descricao": "Largura do gatinho em pixels."
      },
      {
        "nome": "velocidade",
        "tipo": "number",
        "padrao": "180",
        "descricao": "Velocidade em pixels por segundo."
      },
      {
        "nome": "pagina",
        "tipo": "boolean",
        "padrao": "false",
        "descricao": "`false` = corre na borda da caixa; `true` = corre na borda da janela do navegador."
      }
    ]
  },
  "gato-correndo.ts": {
    "pasta": "src/app/gatinhos",
    "fonte": "import { Component, computed, input } from '@angular/core';\nimport { GatoPerfil } from '../compartilhado/gato-perfil';\n\n/**\n * 🏃 Gatinho correndo de um lado ao outro da caixa, sem parar.\n *\n * A travessia é feita só com CSS (`@keyframes`), então não gasta\n * JavaScript a cada quadro. O componente ocupa 100% do elemento pai.\n */\n@Component({\n  selector: 'app-gato-correndo',\n  imports: [GatoPerfil],\n  template: `\n    <div\n      class=\"pista\"\n      [class.esquerda]=\"direcao() === 'esquerda'\"\n      [style.--duracao]=\"velocidade() + 's'\"\n      [style.--tamanho]=\"tamanho() + 'px'\"\n    >\n      <app-gato-perfil [cor]=\"cor()\" [tamanho]=\"tamanho()\" [correndo]=\"true\" [velocidade]=\"ritmoPatas()\" />\n    </div>\n  `,\n  styles: `\n    :host { display: block; width: 100%; height: 100%; position: relative; overflow: hidden; }\n    .pista { position: absolute; bottom: 12px; animation: atravessar var(--duracao) linear infinite; }\n    /* Indo para a esquerda: espelha o desenho e inverte a animação */\n    .pista.esquerda { animation-direction: reverse; }\n    .pista.esquerda app-gato-perfil { transform: scaleX(-1); }\n\n    @keyframes atravessar {\n      from { left: calc(var(--tamanho) * -1); }\n      to { left: 100%; }\n    }\n  `,\n})\nexport class GatoCorrendo {\n  /** Cor da pelagem. */\n  readonly cor = input('#f4a261');\n  /** Segundos que o gatinho leva para atravessar a caixa (menor = mais rápido). */\n  readonly velocidade = input(4);\n  /** Largura do gatinho em pixels. */\n  readonly tamanho = input(100);\n  /** Sentido da corrida. */\n  readonly direcao = input<'direita' | 'esquerda'>('direita');\n\n  /** Quanto mais rápida a travessia, mais rápido mexem as patinhas. */\n  protected readonly ritmoPatas = computed(() => 4 / this.velocidade());\n}\n",
    "parametros": [
      {
        "nome": "cor",
        "tipo": "string",
        "padrao": "'#f4a261'",
        "descricao": "Cor da pelagem."
      },
      {
        "nome": "velocidade",
        "tipo": "number",
        "padrao": "4",
        "descricao": "Segundos que o gatinho leva para atravessar a caixa (menor = mais rápido)."
      },
      {
        "nome": "tamanho",
        "tipo": "number",
        "padrao": "100",
        "descricao": "Largura do gatinho em pixels."
      },
      {
        "nome": "direcao",
        "tipo": "'direita' | 'esquerda'",
        "padrao": "'direita'",
        "descricao": "Sentido da corrida."
      }
    ]
  },
  "gato-cursor-texto.ts": {
    "pasta": "src/app/gatinhos",
    "fonte": "import { Component, ElementRef, inject, input, signal, viewChild } from '@angular/core';\nimport { GatoPerfil } from '../compartilhado/gato-perfil';\n\n/**\n * ⌨️ Gatinho que segue o CURSOR DO TECLADO (o \"caret\") enquanto você digita.\n *\n * Como funciona:\n * - A área de texto é uma `div` com `contenteditable`.\n * - A cada tecla/clique, pegamos a seleção atual (`getSelection()`),\n *   medimos o retângulo do cursor e posicionamos o gato logo acima dele.\n * - Uma `transition` de CSS faz o gato \"andar\" até a nova posição.\n */\n@Component({\n  selector: 'app-gato-cursor-texto',\n  imports: [GatoPerfil],\n  host: { '(document:selectionchange)': 'seguirCursor()' },\n  template: `\n    <div class=\"gato\" [style.transform]=\"'translate(' + x() + 'px,' + y() + 'px) scaleX(' + (esquerda() ? -1 : 1) + ')'\">\n      <app-gato-perfil [cor]=\"cor()\" [tamanho]=\"tamanho()\" [correndo]=\"andando()\" [velocidade]=\"2\" />\n    </div>\n    <div #editor class=\"editor\" contenteditable=\"true\" spellcheck=\"false\" (input)=\"seguirCursor()\">{{ textoInicial() }}</div>\n  `,\n  styles: `\n    :host { display: block; position: relative; width: 100%; height: 100%; padding: 46px 12px 10px; box-sizing: border-box; }\n    .gato { position: absolute; left: 0; top: 0; transition: transform .35s ease-out; pointer-events: none; z-index: 1; }\n    .editor {\n      height: 100%; overflow: auto; padding: 8px 10px; border-radius: 10px; border: 2px dashed #e0c9b5;\n      background: #fffdf9; font: 16px/1.6 inherit; outline: none; white-space: pre-wrap;\n    }\n    .editor:focus { border-color: #f4a261; }\n  `,\n})\nexport class GatoCursorTexto {\n  /** Cor da pelagem. */\n  readonly cor = input('#9aa5b1');\n  /** Largura do gatinho em pixels. */\n  readonly tamanho = input(46);\n  /** Texto que já aparece na área editável. */\n  readonly textoInicial = input('Clique aqui e digite... o gatinho vai atrás do cursor!');\n\n  private readonly host = inject(ElementRef).nativeElement as HTMLElement;\n  private readonly editor = viewChild.required<ElementRef<HTMLElement>>('editor');\n  private paradaTimer?: ReturnType<typeof setTimeout>;\n\n  protected readonly x = signal(12);\n  protected readonly y = signal(10);\n  protected readonly andando = signal(false);\n  protected readonly esquerda = signal(false);\n\n  /** Mede onde está o cursor de texto e manda o gato para lá. */\n  protected seguirCursor(): void {\n    const selecao = getSelection();\n    const editor = this.editor().nativeElement;\n    if (!selecao || selecao.rangeCount === 0 || !editor.contains(selecao.anchorNode)) return;\n\n    // Retângulo do cursor; em linhas vazias ele pode vir vazio, então usamos o editor\n    const faixa = selecao.getRangeAt(0).cloneRange();\n    faixa.collapse(false);\n    const ret = faixa.getClientRects()[0] ?? editor.getBoundingClientRect();\n    const base = this.host.getBoundingClientRect();\n\n    const novoX = ret.left - base.left - this.tamanho() / 2;\n    const novoY = ret.top - base.top - this.tamanho() * 0.68 + 2;\n\n    this.esquerda.set(novoX < this.x());\n    this.x.set(novoX);\n    this.y.set(novoY);\n\n    // Mexe as patinhas enquanto a transição acontece\n    this.andando.set(true);\n    clearTimeout(this.paradaTimer);\n    this.paradaTimer = setTimeout(() => this.andando.set(false), 350);\n  }\n}\n",
    "parametros": [
      {
        "nome": "cor",
        "tipo": "string",
        "padrao": "'#9aa5b1'",
        "descricao": "Cor da pelagem."
      },
      {
        "nome": "tamanho",
        "tipo": "number",
        "padrao": "46",
        "descricao": "Largura do gatinho em pixels."
      },
      {
        "nome": "textoInicial",
        "tipo": "string",
        "padrao": "'Clique aqui e digite... o gatinho vai atrás do cursor!'",
        "descricao": "Texto que já aparece na área editável."
      }
    ]
  },
  "gato-dormindo.ts": {
    "pasta": "src/app/gatinhos",
    "fonte": "import { Component, computed, input } from '@angular/core';\nimport { GatoFrente } from '../compartilhado/gato-frente';\n\n/**\n * 😴 Gatinho dormindo: olhos fechados, respiração lenta e\n * letrinhas \"Z\" subindo e sumindo.\n */\n@Component({\n  selector: 'app-gato-dormindo',\n  imports: [GatoFrente],\n  template: `\n    <div class=\"cena\">\n      @for (z of zs(); track $index) {\n        <span class=\"z\" [style.animation-delay]=\"z.atraso\" [style.font-size.px]=\"z.tamanho\">z</span>\n      }\n      <app-gato-frente [cor]=\"cor()\" [tamanho]=\"tamanho()\" [dormindo]=\"true\" [abanarRabo]=\"false\" />\n    </div>\n  `,\n  styles: `\n    :host { display: flex; align-items: flex-end; justify-content: center; width: 100%; height: 100%; padding-bottom: 8px; box-sizing: border-box; }\n    .cena { position: relative; }\n    .z { position: absolute; right: 0; top: 10px; font-weight: 800; color: #6c7a89; opacity: 0; animation: subir 3s ease-out infinite; }\n    @keyframes subir {\n      0% { transform: translate(0, 0) rotate(-10deg); opacity: 0; }\n      20% { opacity: 1; }\n      100% { transform: translate(30px, -60px) rotate(15deg); opacity: 0; }\n    }\n  `,\n})\nexport class GatoDormindo {\n  /** Cor da pelagem. */\n  readonly cor = input('#4a4453');\n  /** Largura do gatinho em pixels. */\n  readonly tamanho = input(90);\n  /** Quantas letrinhas \"Z\" ficam subindo. */\n  readonly quantidadeZ = input(3);\n\n  protected readonly zs = computed(() =>\n    Array.from({ length: this.quantidadeZ() }, (_, i) => ({ atraso: `${i}s`, tamanho: 14 + i * 5 })),\n  );\n}\n",
    "parametros": [
      {
        "nome": "cor",
        "tipo": "string",
        "padrao": "'#4a4453'",
        "descricao": "Cor da pelagem."
      },
      {
        "nome": "tamanho",
        "tipo": "number",
        "padrao": "90",
        "descricao": "Largura do gatinho em pixels."
      },
      {
        "nome": "quantidadeZ",
        "tipo": "number",
        "padrao": "3",
        "descricao": "Quantas letrinhas \"Z\" ficam subindo."
      }
    ]
  },
  "gato-espiao-botao.ts": {
    "pasta": "src/app/gatinhos",
    "fonte": "import { Component, input } from '@angular/core';\nimport { GatoFrente } from '../compartilhado/gato-frente';\n\n/** Lado do botão de onde o gatinho aparece. */\nexport type LadoEspiao = 'cima' | 'esquerda' | 'direita';\n\n/**\n * 🫣 Botão com um gatinho espião: ao passar o mouse (ou focar com Tab),\n * um gato aparece espiando por trás do botão.\n *\n * Como funciona: o gato fica dentro de uma \"janela\" com `overflow: hidden`\n * encostada no botão. Escondido, ele está deslocado para fora da janela;\n * no `:hover` ele desliza para dentro e aparece.\n * Para os lados, a mesma janela é girada 90°.\n */\n@Component({\n  selector: 'app-gato-espiao-botao',\n  imports: [GatoFrente],\n  template: `\n    <span class=\"janela\" [class]=\"lado()\" [style.--t]=\"tamanho() + 'px'\">\n      <span class=\"gato\">\n        <app-gato-frente [cor]=\"cor()\" [tamanho]=\"tamanho()\" [olharY]=\"0.8\" [abanarRabo]=\"false\" />\n      </span>\n    </span>\n    <button type=\"button\" class=\"botao\">{{ texto() }}</button>\n  `,\n  styles: `\n    :host { display: inline-block; position: relative; margin: 8px; }\n    .botao {\n      position: relative; z-index: 1; padding: 10px 18px; border: none; border-radius: 12px;\n      background: #f4a261; color: #fff; font: 600 15px inherit; cursor: pointer; box-shadow: 0 3px 0 #d0824a;\n    }\n\n    /* A janela mostra só a cabeça: largura = tamanho, altura = 62% do tamanho */\n    .janela { position: absolute; width: var(--t); height: calc(var(--t) * .62); overflow: hidden; pointer-events: none; }\n    .janela.cima { left: 50%; bottom: 100%; transform: translateX(-50%); }\n    .janela.esquerda { left: 0; top: 50%; transform: translate(-50%, -50%) translateX(calc(var(--t) * -.31)) rotate(-90deg); }\n    .janela.direita { left: 100%; top: 50%; transform: translate(-50%, -50%) translateX(calc(var(--t) * .31)) rotate(90deg); }\n\n    /* Escondido: o gato fica abaixo da janela. No hover, sobe até a cabeça aparecer\n       (-16% compensa o espaço vazio que o SVG reserva acima das orelhas). */\n    .gato { display: block; transform: translateY(100%); transition: transform .35s cubic-bezier(.34, 1.56, .64, 1); }\n    :host(:hover) .gato, :host(:focus-within) .gato { transform: translateY(-16%); }\n  `,\n})\nexport class GatoEspiaoBotao {\n  /** Texto do botão. */\n  readonly texto = input('Passe o mouse');\n  /** De qual lado do botão o gato aparece. */\n  readonly lado = input<LadoEspiao>('cima');\n  /** Cor da pelagem. */\n  readonly cor = input('#4a4453');\n  /** Largura do gatinho em pixels. */\n  readonly tamanho = input(56);\n}\n",
    "parametros": [
      {
        "nome": "texto",
        "tipo": "string",
        "padrao": "'Passe o mouse'",
        "descricao": "Texto do botão."
      },
      {
        "nome": "lado",
        "tipo": "'cima' | 'esquerda' | 'direita'",
        "padrao": "'cima'",
        "descricao": "De qual lado do botão o gato aparece."
      },
      {
        "nome": "cor",
        "tipo": "string",
        "padrao": "'#4a4453'",
        "descricao": "Cor da pelagem."
      },
      {
        "nome": "tamanho",
        "tipo": "number",
        "padrao": "56",
        "descricao": "Largura do gatinho em pixels."
      }
    ]
  },
  "gato-foge-mouse.ts": {
    "pasta": "src/app/gatinhos",
    "fonte": "import { Component, ElementRef, inject, input, signal } from '@angular/core';\nimport { GatoPerfil } from '../compartilhado/gato-perfil';\nimport { criarLoop, limitar } from '../compartilhado/animacao';\n\n/**\n * 🙈 Gatinho tímido que FOGE do mouse.\n *\n * Se o ponteiro chega mais perto que `raioMedo`, o gato corre na\n * direção oposta (quanto mais perto, mais rápido). Ele nunca sai da caixa.\n */\n@Component({\n  selector: 'app-gato-foge-mouse',\n  imports: [GatoPerfil],\n  host: { '(mousemove)': 'aoMoverMouse($event)', '(mouseleave)': 'mouse = null' },\n  template: `\n    <div class=\"gato\" [style.transform]=\"'translate(' + x() + 'px,' + y() + 'px) scaleX(' + (esquerda() ? -1 : 1) + ')'\">\n      <app-gato-perfil [cor]=\"cor()\" [tamanho]=\"tamanho()\" [correndo]=\"fugindo()\" [velocidade]=\"2.4\" />\n    </div>\n    <p class=\"dica\">Tente pegar o gatinho!</p>\n  `,\n  styles: `\n    :host { display: block; position: relative; width: 100%; height: 100%; overflow: hidden; }\n    .gato { position: absolute; left: 0; top: 0; pointer-events: none; }\n    .dica { position: absolute; bottom: 4px; width: 100%; text-align: center; margin: 0; font-size: 12px; color: #9c8b7a; }\n  `,\n})\nexport class GatoFogeMouse {\n  /** Cor da pelagem. */\n  readonly cor = input('#4a4453');\n  /** Largura do gatinho em pixels. */\n  readonly tamanho = input(56);\n  /** Distância (px) a partir da qual o gato fica com medo. */\n  readonly raioMedo = input(110);\n  /** Velocidade máxima de fuga em pixels por segundo. */\n  readonly velocidade = input(320);\n\n  private readonly host = inject(ElementRef).nativeElement as HTMLElement;\n  protected mouse: { x: number; y: number } | null = null;\n\n  protected readonly x = signal(120);\n  protected readonly y = signal(80);\n  protected readonly fugindo = signal(false);\n  protected readonly esquerda = signal(false);\n\n  constructor() {\n    criarLoop((dt) => {\n      if (!this.mouse) return this.fugindo.set(false);\n\n      // Vetor do mouse até o centro do gato\n      const cx = this.x() + this.tamanho() / 2;\n      const cy = this.y() + this.tamanho() * 0.34;\n      const dx = cx - this.mouse.x;\n      const dy = cy - this.mouse.y;\n      const dist = Math.hypot(dx, dy) || 1;\n\n      const medo = 1 - dist / this.raioMedo(); // 0 = tranquilo, 1 = apavorado\n      this.fugindo.set(medo > 0);\n      if (medo <= 0) return;\n\n      const passo = this.velocidade() * medo * dt;\n      const maxX = this.host.clientWidth - this.tamanho();\n      const maxY = this.host.clientHeight - this.tamanho() * 0.7;\n      let novoX = this.x() + (dx / dist) * passo;\n      let novoY = this.y() + (dy / dist) * passo;\n\n      // Encurralado num canto? Pula para o outro lado da caixa!\n      if ((novoX <= 0 || novoX >= maxX) && (novoY <= 0 || novoY >= maxY)) {\n        novoX = maxX - novoX;\n        novoY = maxY - novoY;\n      }\n      this.x.set(limitar(novoX, 0, maxX));\n      this.y.set(limitar(novoY, 0, maxY));\n      if (Math.abs(dx) > 1) this.esquerda.set(dx < 0);\n    });\n  }\n\n  protected aoMoverMouse(evento: MouseEvent): void {\n    const caixa = this.host.getBoundingClientRect();\n    this.mouse = { x: evento.clientX - caixa.left, y: evento.clientY - caixa.top };\n  }\n}\n",
    "parametros": [
      {
        "nome": "cor",
        "tipo": "string",
        "padrao": "'#4a4453'",
        "descricao": "Cor da pelagem."
      },
      {
        "nome": "tamanho",
        "tipo": "number",
        "padrao": "56",
        "descricao": "Largura do gatinho em pixels."
      },
      {
        "nome": "raioMedo",
        "tipo": "number",
        "padrao": "110",
        "descricao": "Distância (px) a partir da qual o gato fica com medo."
      },
      {
        "nome": "velocidade",
        "tipo": "number",
        "padrao": "320",
        "descricao": "Velocidade máxima de fuga em pixels por segundo."
      }
    ]
  },
  "gato-laser.ts": {
    "pasta": "src/app/gatinhos",
    "fonte": "import { Component, ElementRef, inject, input, signal } from '@angular/core';\nimport { GatoPerfil } from '../compartilhado/gato-perfil';\nimport { aleatorio, criarLoop } from '../compartilhado/animacao';\n\n/**\n * 🔴 Gatinho perseguindo um pontinho de laser.\n *\n * O laser pula para um lugar aleatório de tempos em tempos\n * (ou para onde você clicar). O gato corre atrás com velocidade\n * constante, em pixels por segundo.\n */\n@Component({\n  selector: 'app-gato-laser',\n  imports: [GatoPerfil],\n  host: { '(click)': 'aoClicar($event)' },\n  template: `\n    <span class=\"laser\" [style.transform]=\"'translate(' + laserX() + 'px,' + laserY() + 'px)'\"></span>\n    <div class=\"gato\" [style.transform]=\"'translate(' + x() + 'px,' + y() + 'px) scaleX(' + (esquerda() ? -1 : 1) + ')'\">\n      <app-gato-perfil [cor]=\"cor()\" [tamanho]=\"tamanho()\" [correndo]=\"correndo()\" [velocidade]=\"2.2\" />\n    </div>\n    <p class=\"dica\">Clique para mover o laser</p>\n  `,\n  styles: `\n    :host { display: block; position: relative; width: 100%; height: 100%; overflow: hidden; cursor: pointer; }\n    .laser {\n      position: absolute; left: -6px; top: -6px; width: 12px; height: 12px; border-radius: 50%;\n      background: #ff1744; box-shadow: 0 0 10px 4px #ff174488; transition: transform .25s ease-out;\n    }\n    .gato { position: absolute; left: 0; top: 0; pointer-events: none; }\n    .dica { position: absolute; bottom: 4px; width: 100%; text-align: center; margin: 0; font-size: 12px; color: #9c8b7a; }\n  `,\n})\nexport class GatoLaser {\n  /** Cor da pelagem. */\n  readonly cor = input('#f3e9dc');\n  /** Largura do gatinho em pixels. */\n  readonly tamanho = input(56);\n  /** Velocidade do gato em pixels por segundo. */\n  readonly velocidade = input(220);\n  /** Milissegundos entre os pulos automáticos do laser. */\n  readonly intervaloLaser = input(1500);\n\n  private readonly host = inject(ElementRef).nativeElement as HTMLElement;\n  private tempoParado = 0;\n\n  protected readonly laserX = signal(150);\n  protected readonly laserY = signal(80);\n  protected readonly x = signal(10);\n  protected readonly y = signal(100);\n  protected readonly correndo = signal(false);\n  protected readonly esquerda = signal(false);\n\n  constructor() {\n    criarLoop((dt) => {\n      // 1) De tempos em tempos o laser muda de lugar sozinho\n      this.tempoParado += dt * 1000;\n      if (this.tempoParado > this.intervaloLaser()) this.sortearLaser();\n\n      // 2) O gato corre em direção ao laser (o \"nariz\" mira o pontinho)\n      const nariz = this.tamanho() * (this.esquerda() ? 0.1 : 0.9);\n      const dx = this.laserX() - (this.x() + nariz);\n      const dy = this.laserY() - (this.y() + this.tamanho() * 0.5);\n      const dist = Math.hypot(dx, dy);\n      this.correndo.set(dist > 4);\n      if (dist <= 4) return;\n\n      const passo = Math.min(dist, this.velocidade() * dt);\n      this.x.set(this.x() + (dx / dist) * passo);\n      this.y.set(this.y() + (dy / dist) * passo);\n      if (Math.abs(dx) > 8) this.esquerda.set(dx < 0);\n    });\n  }\n\n  private sortearLaser(): void {\n    this.tempoParado = 0;\n    this.laserX.set(aleatorio(20, this.host.clientWidth - 20));\n    this.laserY.set(aleatorio(20, this.host.clientHeight - 30));\n  }\n\n  protected aoClicar(evento: MouseEvent): void {\n    const caixa = this.host.getBoundingClientRect();\n    this.tempoParado = 0;\n    this.laserX.set(evento.clientX - caixa.left);\n    this.laserY.set(evento.clientY - caixa.top);\n  }\n}\n",
    "parametros": [
      {
        "nome": "cor",
        "tipo": "string",
        "padrao": "'#f3e9dc'",
        "descricao": "Cor da pelagem."
      },
      {
        "nome": "tamanho",
        "tipo": "number",
        "padrao": "56",
        "descricao": "Largura do gatinho em pixels."
      },
      {
        "nome": "velocidade",
        "tipo": "number",
        "padrao": "220",
        "descricao": "Velocidade do gato em pixels por segundo."
      },
      {
        "nome": "intervaloLaser",
        "tipo": "number",
        "padrao": "1500",
        "descricao": "Milissegundos entre os pulos automáticos do laser."
      }
    ]
  },
  "gato-mouse-pagina.ts": {
    "pasta": "src/app/gatinhos",
    "fonte": "import { Component, input, signal } from '@angular/core';\nimport { GatoPerfil } from '../compartilhado/gato-perfil';\nimport { criarLoop } from '../compartilhado/animacao';\n\n/**\n * 🐾 Gatinho que persegue o mouse pela PÁGINA INTEIRA.\n *\n * Usa `position: fixed`, então ele \"sai\" da caixa e anda por cima de tudo.\n * Ele para a uma certa `distancia` do ponteiro (para não ficar embaixo dele)\n * e senta quando chega.\n */\n@Component({\n  selector: 'app-gato-mouse-pagina',\n  imports: [GatoPerfil],\n  host: { '(document:mousemove)': 'alvo = { x: $event.clientX, y: $event.clientY }' },\n  template: `\n    <div class=\"gato\" [style.transform]=\"'translate(' + x() + 'px,' + y() + 'px) scaleX(' + (esquerda() ? -1 : 1) + ')'\">\n      <app-gato-perfil [cor]=\"cor()\" [tamanho]=\"tamanho()\" [correndo]=\"andando()\" [velocidade]=\"1.8\" />\n    </div>\n  `,\n  styles: `\n    .gato { position: fixed; left: 0; top: 0; z-index: 1000; pointer-events: none; filter: drop-shadow(0 4px 4px rgba(0,0,0,.2)); }\n  `,\n})\nexport class GatoMousePagina {\n  /** Cor da pelagem. */\n  readonly cor = input('#4a4453');\n  /** Largura do gatinho em pixels. */\n  readonly tamanho = input(60);\n  /** Distância (px) em que o gatinho para antes de alcançar o mouse. */\n  readonly distancia = input(50);\n  /** Velocidade máxima em pixels por segundo. */\n  readonly velocidadeMax = input(420);\n\n  protected alvo = { x: innerWidth / 2, y: innerHeight / 2 };\n  protected readonly x = signal(20);\n  protected readonly y = signal(innerHeight - 80);\n  protected readonly andando = signal(false);\n  protected readonly esquerda = signal(false);\n\n  constructor() {\n    criarLoop((dt) => {\n      // Vetor do gato (centro) até o mouse\n      const cx = this.x() + this.tamanho() / 2;\n      const cy = this.y() + this.tamanho() * 0.34;\n      const dx = this.alvo.x - cx;\n      const dy = this.alvo.y - cy;\n      const dist = Math.hypot(dx, dy);\n      const falta = dist - this.distancia();\n\n      this.andando.set(falta > 2);\n      if (falta <= 2) return;\n\n      // Anda no máximo `velocidadeMax * dt` pixels neste quadro\n      const passo = Math.min(falta, this.velocidadeMax() * dt);\n      this.x.set(this.x() + (dx / dist) * passo);\n      this.y.set(this.y() + (dy / dist) * passo);\n      if (Math.abs(dx) > 4) this.esquerda.set(dx < 0);\n    });\n  }\n}\n",
    "parametros": [
      {
        "nome": "cor",
        "tipo": "string",
        "padrao": "'#4a4453'",
        "descricao": "Cor da pelagem."
      },
      {
        "nome": "tamanho",
        "tipo": "number",
        "padrao": "60",
        "descricao": "Largura do gatinho em pixels."
      },
      {
        "nome": "distancia",
        "tipo": "number",
        "padrao": "50",
        "descricao": "Distância (px) em que o gatinho para antes de alcançar o mouse."
      },
      {
        "nome": "velocidadeMax",
        "tipo": "number",
        "padrao": "420",
        "descricao": "Velocidade máxima em pixels por segundo."
      }
    ]
  },
  "gato-no-fio.ts": {
    "pasta": "src/app/gatinhos",
    "fonte": "import { Component, input } from '@angular/core';\nimport { GatoFrente } from '../compartilhado/gato-frente';\n\n/**\n * 🧶 Gatinho descendo e subindo por um fio, como um ioiô.\n *\n * O fio é uma `div` cuja altura é animada; o gato fica preso na ponta.\n * Passe o mouse em cima para ele ficar parado.\n */\n@Component({\n  selector: 'app-gato-no-fio',\n  imports: [GatoFrente],\n  template: `\n    <div class=\"ioio\" [style.--profundidade]=\"profundidade() + 'px'\" [style.--duracao]=\"duracao() + 's'\">\n      <div class=\"fio\"></div>\n      <app-gato-frente [cor]=\"cor()\" [tamanho]=\"tamanho()\" bracos=\"cima\" [abanarRabo]=\"false\" />\n    </div>\n  `,\n  styles: `\n    :host { display: flex; justify-content: center; width: 100%; height: 100%; overflow: hidden; }\n    .ioio { display: flex; flex-direction: column; align-items: center; }\n    .fio { width: 2px; background: #b08968; animation: descer var(--duracao) ease-in-out infinite alternate; }\n    /* Pausa a animação ao passar o mouse */\n    .ioio:hover .fio { animation-play-state: paused; }\n    app-gato-frente { margin-top: -4px; }\n    @keyframes descer {\n      from { height: 0; }\n      to { height: var(--profundidade); }\n    }\n  `,\n})\nexport class GatoNoFio {\n  /** Cor da pelagem. */\n  readonly cor = input('#4a4453');\n  /** Largura do gatinho em pixels. */\n  readonly tamanho = input(60);\n  /** Quantos pixels o gatinho desce. */\n  readonly profundidade = input(90);\n  /** Segundos para descer (e o mesmo para subir). */\n  readonly duracao = input(1.6);\n}\n",
    "parametros": [
      {
        "nome": "cor",
        "tipo": "string",
        "padrao": "'#4a4453'",
        "descricao": "Cor da pelagem."
      },
      {
        "nome": "tamanho",
        "tipo": "number",
        "padrao": "60",
        "descricao": "Largura do gatinho em pixels."
      },
      {
        "nome": "profundidade",
        "tipo": "number",
        "padrao": "90",
        "descricao": "Quantos pixels o gatinho desce."
      },
      {
        "nome": "duracao",
        "tipo": "number",
        "padrao": "1.6",
        "descricao": "Segundos para descer (e o mesmo para subir)."
      }
    ]
  },
  "gato-novelo.ts": {
    "pasta": "src/app/gatinhos",
    "fonte": "import { Component, input } from '@angular/core';\nimport { GatoPerfil } from '../compartilhado/gato-perfil';\n\n/**\n * 🧶 Novelo de lã rolando pela caixa com um gatinho logo atrás.\n *\n * O novelo e o gato usam a MESMA animação de travessia; o gato apenas\n * começa um pouquinho depois (`animation-delay`), por isso parece que\n * está perseguindo. O novelo ainda gira enquanto anda.\n */\n@Component({\n  selector: 'app-gato-novelo',\n  imports: [GatoPerfil],\n  template: `\n    <div class=\"trilho\" [style.--duracao]=\"duracao() + 's'\">\n      <svg class=\"novelo andar\" viewBox=\"0 0 40 40\" aria-hidden=\"true\">\n        <circle cx=\"20\" cy=\"20\" r=\"18\" [attr.fill]=\"corNovelo()\" stroke=\"#3b2a2a\" stroke-width=\"2\" />\n        <path d=\"M6 14 Q20 24 34 12 M4 22 Q20 32 36 20 M10 32 Q22 20 30 4\" stroke=\"rgba(0,0,0,.25)\" stroke-width=\"2\" fill=\"none\" />\n      </svg>\n      <div class=\"gato andar\">\n        <app-gato-perfil [cor]=\"cor()\" [tamanho]=\"tamanho()\" [correndo]=\"true\" [velocidade]=\"1.8\" />\n      </div>\n    </div>\n  `,\n  styles: `\n    :host { display: block; position: relative; width: 100%; height: 100%; overflow: hidden; }\n    .trilho { position: absolute; left: 0; right: 0; bottom: 14px; height: 70px; }\n    .andar { position: absolute; bottom: 0; animation: atravessar var(--duracao) linear infinite; }\n    .novelo { width: 34px; height: 34px; }\n    /* O gato sai depois do novelo */\n    .gato { animation-delay: calc(var(--duracao) * .22); left: -200px; }\n    .novelo { animation-name: atravessar, rolar; animation-duration: var(--duracao), 0.8s; }\n    @keyframes atravessar { from { left: -110px; } to { left: 105%; } }\n    @keyframes rolar { to { rotate: 360deg; } }\n  `,\n})\nexport class GatoNovelo {\n  /** Cor da pelagem. */\n  readonly cor = input('#9aa5b1');\n  /** Cor do novelo de lã. */\n  readonly corNovelo = input('#e5738f');\n  /** Largura do gatinho em pixels. */\n  readonly tamanho = input(70);\n  /** Segundos para atravessar a caixa. */\n  readonly duracao = input(4);\n}\n",
    "parametros": [
      {
        "nome": "cor",
        "tipo": "string",
        "padrao": "'#9aa5b1'",
        "descricao": "Cor da pelagem."
      },
      {
        "nome": "corNovelo",
        "tipo": "string",
        "padrao": "'#e5738f'",
        "descricao": "Cor do novelo de lã."
      },
      {
        "nome": "tamanho",
        "tipo": "number",
        "padrao": "70",
        "descricao": "Largura do gatinho em pixels."
      },
      {
        "nome": "duracao",
        "tipo": "number",
        "padrao": "4",
        "descricao": "Segundos para atravessar a caixa."
      }
    ]
  },
  "gato-pendurado.ts": {
    "pasta": "src/app/gatinhos",
    "fonte": "import { Component, input } from '@angular/core';\nimport { GatoFrente } from '../compartilhado/gato-frente';\n\n/**\n * 🙀 Gatinho pendurado numa barra, balançando como um pêndulo.\n *\n * O truque é girar o gato inteiro com `transform-origin` no topo\n * (onde estão as patinhas segurando a barra).\n */\n@Component({\n  selector: 'app-gato-pendurado',\n  imports: [GatoFrente],\n  template: `\n    <div class=\"barra\"></div>\n    <div class=\"pendulo\" [style.--amplitude]=\"amplitude() + 'deg'\" [style.--duracao]=\"duracao() + 's'\">\n      <app-gato-frente [cor]=\"cor()\" [tamanho]=\"tamanho()\" bracos=\"cima\" [olharY]=\"0.6\" />\n    </div>\n  `,\n  styles: `\n    :host { display: flex; flex-direction: column; align-items: center; width: 100%; height: 100%; padding-top: 14px; box-sizing: border-box; }\n    .barra { width: 70%; height: 10px; border-radius: 6px; background: linear-gradient(#a47148, #7f5539); z-index: 1; }\n    .pendulo { margin-top: -6px; transform-origin: 50% 0; animation: balancar var(--duracao) ease-in-out infinite alternate; }\n    @keyframes balancar {\n      from { transform: rotate(calc(var(--amplitude) * -1)); }\n      to { transform: rotate(var(--amplitude)); }\n    }\n  `,\n})\nexport class GatoPendurado {\n  /** Cor da pelagem. */\n  readonly cor = input('#9aa5b1');\n  /** Largura do gatinho em pixels. */\n  readonly tamanho = input(80);\n  /** Ângulo máximo do balanço, em graus. */\n  readonly amplitude = input(12);\n  /** Segundos de cada ida (ou volta) do balanço. */\n  readonly duracao = input(1.2);\n}\n",
    "parametros": [
      {
        "nome": "cor",
        "tipo": "string",
        "padrao": "'#9aa5b1'",
        "descricao": "Cor da pelagem."
      },
      {
        "nome": "tamanho",
        "tipo": "number",
        "padrao": "80",
        "descricao": "Largura do gatinho em pixels."
      },
      {
        "nome": "amplitude",
        "tipo": "number",
        "padrao": "12",
        "descricao": "Ângulo máximo do balanço, em graus."
      },
      {
        "nome": "duracao",
        "tipo": "number",
        "padrao": "1.2",
        "descricao": "Segundos de cada ida (ou volta) do balanço."
      }
    ]
  },
  "gato-perseguindo-rabo.ts": {
    "pasta": "src/app/gatinhos",
    "fonte": "import { Component, input } from '@angular/core';\nimport { GatoPerfil } from '../compartilhado/gato-perfil';\n\n/**\n * 🌀 Gatinho correndo em círculos atrás do próprio rabo.\n *\n * Truque de CSS: o gato é deslocado `raio` pixels para cima do centro e\n * o \"braço\" invisível (.orbita) gira 360°. Resultado: o gato percorre\n * um círculo, sempre \"olhando\" na direção do movimento.\n */\n@Component({\n  selector: 'app-gato-perseguindo-rabo',\n  imports: [GatoPerfil],\n  template: `\n    <div class=\"orbita\" [style.--duracao]=\"duracao() + 's'\">\n      <div class=\"gato\" [style.--raio]=\"raio() + 'px'\">\n        <app-gato-perfil [cor]=\"cor()\" [tamanho]=\"tamanho()\" [correndo]=\"true\" [velocidade]=\"2.5\" [listras]=\"true\" />\n      </div>\n    </div>\n    <span class=\"poeira\"></span>\n  `,\n  styles: `\n    :host { display: flex; align-items: center; justify-content: center; width: 100%; height: 100%; position: relative; }\n    .orbita { position: relative; width: 0; height: 0; animation: girar var(--duracao) linear infinite; }\n    /* Centraliza o gato horizontalmente e o afasta \"raio\" pixels do centro */\n    .gato { position: absolute; transform: translate(-50%, calc(-100% - var(--raio))); }\n    .poeira { position: absolute; width: 40px; height: 40px; border-radius: 50%; background: radial-gradient(#e9dccf, transparent 70%); animation: pulsar 0.6s ease-in-out infinite alternate; }\n    @keyframes girar { to { transform: rotate(360deg); } }\n    @keyframes pulsar { to { transform: scale(1.4); opacity: .4; } }\n  `,\n})\nexport class GatoPerseguindoRabo {\n  /** Cor da pelagem. */\n  readonly cor = input('#d4a373');\n  /** Largura do gatinho em pixels. */\n  readonly tamanho = input(60);\n  /** Raio do círculo em pixels. */\n  readonly raio = input(30);\n  /** Segundos por volta completa. */\n  readonly duracao = input(1.4);\n}\n",
    "parametros": [
      {
        "nome": "cor",
        "tipo": "string",
        "padrao": "'#d4a373'",
        "descricao": "Cor da pelagem."
      },
      {
        "nome": "tamanho",
        "tipo": "number",
        "padrao": "60",
        "descricao": "Largura do gatinho em pixels."
      },
      {
        "nome": "raio",
        "tipo": "number",
        "padrao": "30",
        "descricao": "Raio do círculo em pixels."
      },
      {
        "nome": "duracao",
        "tipo": "number",
        "padrao": "1.4",
        "descricao": "Segundos por volta completa."
      }
    ]
  },
  "gato-pulando.ts": {
    "pasta": "src/app/gatinhos",
    "fonte": "import { Component, input } from '@angular/core';\nimport { GatoFrente } from '../compartilhado/gato-frente';\n\n/**\n * 🦘 Gatinho pulando sem parar, com efeito de \"massinha\":\n * ele achata ao tocar o chão e estica no ar (squash & stretch).\n * A sombra diminui quando ele está lá em cima.\n */\n@Component({\n  selector: 'app-gato-pulando',\n  imports: [GatoFrente],\n  template: `\n    <div class=\"pulo\" [style.--altura]=\"-altura() + 'px'\" [style.--duracao]=\"duracao() + 's'\">\n      <app-gato-frente [cor]=\"cor()\" [tamanho]=\"tamanho()\" [olharY]=\"-0.6\" />\n    </div>\n    <div class=\"sombra\" [style.--duracao]=\"duracao() + 's'\"></div>\n  `,\n  styles: `\n    :host { display: flex; flex-direction: column; align-items: center; justify-content: flex-end; width: 100%; height: 100%; padding-bottom: 12px; box-sizing: border-box; }\n    .pulo { transform-origin: 50% 100%; animation: pular var(--duracao) cubic-bezier(.3, 0, .7, 1) infinite; }\n    .sombra { width: 70px; height: 10px; border-radius: 50%; background: rgba(0,0,0,.18); animation: sombra var(--duracao) cubic-bezier(.3, 0, .7, 1) infinite; }\n    @keyframes pular {\n      0%, 100% { transform: translateY(0) scale(1.15, .85); }   /* achatado no chão */\n      15% { transform: translateY(0) scale(.9, 1.1); }         /* impulso */\n      50% { transform: translateY(var(--altura)) scale(1); }   /* topo do pulo */\n      85% { transform: translateY(0) scale(.95, 1.05); }\n    }\n    @keyframes sombra { 0%, 100% { transform: scale(1); } 50% { transform: scale(.5); opacity: .5; } }\n  `,\n})\nexport class GatoPulando {\n  /** Cor da pelagem. */\n  readonly cor = input('#9aa5b1');\n  /** Largura do gatinho em pixels. */\n  readonly tamanho = input(64);\n  /** Altura do pulo em pixels. */\n  readonly altura = input(60);\n  /** Segundos de cada pulo completo. */\n  readonly duracao = input(1);\n}\n",
    "parametros": [
      {
        "nome": "cor",
        "tipo": "string",
        "padrao": "'#9aa5b1'",
        "descricao": "Cor da pelagem."
      },
      {
        "nome": "tamanho",
        "tipo": "number",
        "padrao": "64",
        "descricao": "Largura do gatinho em pixels."
      },
      {
        "nome": "altura",
        "tipo": "number",
        "padrao": "60",
        "descricao": "Altura do pulo em pixels."
      },
      {
        "nome": "duracao",
        "tipo": "number",
        "padrao": "1",
        "descricao": "Segundos de cada pulo completo."
      }
    ]
  },
  "gato-segue-mouse.ts": {
    "pasta": "src/app/gatinhos",
    "fonte": "import { Component, ElementRef, inject, input, signal } from '@angular/core';\nimport { GatoPerfil } from '../compartilhado/gato-perfil';\nimport { criarLoop, lerp } from '../compartilhado/animacao';\n\n/**\n * 🖱️ Gatinho que segue o mouse dentro da caixa.\n *\n * 1. `(mousemove)` guarda a posição do mouse (o \"alvo\").\n * 2. A cada quadro, o gato anda uma fração do caminho até o alvo\n *    (interpolação linear), o que deixa o movimento suave.\n * 3. Se andar para a esquerda, o desenho é espelhado.\n */\n@Component({\n  selector: 'app-gato-segue-mouse',\n  imports: [GatoPerfil],\n  host: { '(mousemove)': 'aoMoverMouse($event)' },\n  template: `\n    <div\n      class=\"gato\"\n      [style.transform]=\"'translate(' + x() + 'px,' + y() + 'px) scaleX(' + (olhandoEsquerda() ? -1 : 1) + ')'\"\n    >\n      <app-gato-perfil [cor]=\"cor()\" [tamanho]=\"tamanho()\" [correndo]=\"andando()\" [velocidade]=\"1.6\" />\n    </div>\n    <p class=\"dica\">Mexa o mouse aqui dentro 👆</p>\n  `,\n  styles: `\n    :host { display: block; position: relative; width: 100%; height: 100%; overflow: hidden; cursor: crosshair; }\n    .gato { position: absolute; left: 0; top: 0; pointer-events: none; }\n    .dica { position: absolute; bottom: 4px; width: 100%; text-align: center; margin: 0; font-size: 12px; color: #9c8b7a; }\n  `,\n})\nexport class GatoSegueMouse {\n  /** Cor da pelagem. */\n  readonly cor = input('#d4a373');\n  /** Largura do gatinho em pixels. */\n  readonly tamanho = input(70);\n  /** Fração do caminho percorrida a cada quadro (0,01 = preguiçoso, 0,3 = apressado). */\n  readonly suavidade = input(0.06);\n\n  private readonly host = inject(ElementRef<HTMLElement>).nativeElement as HTMLElement;\n  private alvo = { x: 40, y: 40 };\n\n  protected readonly x = signal(40);\n  protected readonly y = signal(40);\n  protected readonly andando = signal(false);\n  protected readonly olhandoEsquerda = signal(false);\n\n  constructor() {\n    criarLoop(() => {\n      // Centraliza o gato no ponteiro\n      const destinoX = this.alvo.x - this.tamanho() / 2;\n      const destinoY = this.alvo.y - this.tamanho() * 0.34;\n      const dx = destinoX - this.x();\n\n      this.x.set(lerp(this.x(), destinoX, this.suavidade()));\n      this.y.set(lerp(this.y(), destinoY, this.suavidade()));\n      this.andando.set(Math.hypot(dx, destinoY - this.y()) > 3);\n      if (Math.abs(dx) > 2) this.olhandoEsquerda.set(dx < 0);\n    });\n  }\n\n  protected aoMoverMouse(evento: MouseEvent): void {\n    const caixa = this.host.getBoundingClientRect();\n    this.alvo = { x: evento.clientX - caixa.left, y: evento.clientY - caixa.top };\n  }\n}\n",
    "parametros": [
      {
        "nome": "cor",
        "tipo": "string",
        "padrao": "'#d4a373'",
        "descricao": "Cor da pelagem."
      },
      {
        "nome": "tamanho",
        "tipo": "number",
        "padrao": "70",
        "descricao": "Largura do gatinho em pixels."
      },
      {
        "nome": "suavidade",
        "tipo": "number",
        "padrao": "0.06",
        "descricao": "Fração do caminho percorrida a cada quadro (0,01 = preguiçoso, 0,3 = apressado)."
      }
    ]
  },
  "gato-setas.ts": {
    "pasta": "src/app/gatinhos",
    "fonte": "import { Component, ElementRef, inject, input, signal } from '@angular/core';\nimport { GatoPerfil } from '../compartilhado/gato-perfil';\nimport { limitar } from '../compartilhado/animacao';\n\n/**\n * 🎮 Gatinho controlado pelas SETAS do teclado (ou W A S D).\n *\n * A caixa recebe foco (`tabindex=\"0\"`) e escuta `keydown`.\n * Cada tecla move o gato `passo` pixels, sem deixar sair da caixa.\n */\n@Component({\n  selector: 'app-gato-setas',\n  imports: [GatoPerfil],\n  host: { tabindex: '0', '(keydown)': 'aoTeclar($event)', '(blur)': 'andando.set(false)' },\n  template: `\n    <div class=\"gato\" [style.transform]=\"'translate(' + x() + 'px,' + y() + 'px) scaleX(' + (esquerda() ? -1 : 1) + ')'\">\n      <app-gato-perfil [cor]=\"cor()\" [tamanho]=\"tamanho()\" [correndo]=\"andando()\" [velocidade]=\"2\" [listras]=\"true\" />\n    </div>\n    <p class=\"dica\">Clique aqui e use ← ↑ → ↓ ou W A S D</p>\n  `,\n  styles: `\n    :host { display: block; position: relative; width: 100%; height: 100%; overflow: hidden; outline: none; }\n    :host(:focus) { box-shadow: inset 0 0 0 3px #f4a26166; border-radius: 12px; }\n    .gato { position: absolute; left: 0; top: 0; transition: transform .12s linear; }\n    .dica { position: absolute; bottom: 4px; width: 100%; text-align: center; margin: 0; font-size: 12px; color: #9c8b7a; }\n  `,\n})\nexport class GatoSetas {\n  /** Cor da pelagem. */\n  readonly cor = input('#d4a373');\n  /** Largura do gatinho em pixels. */\n  readonly tamanho = input(64);\n  /** Quantos pixels o gato anda a cada tecla. */\n  readonly passo = input(18);\n\n  private readonly host = inject(ElementRef).nativeElement as HTMLElement;\n  private paradaTimer?: ReturnType<typeof setTimeout>;\n\n  protected readonly x = signal(30);\n  protected readonly y = signal(50);\n  protected readonly andando = signal(false);\n  protected readonly esquerda = signal(false);\n\n  /** Mapa tecla → direção [dx, dy]. */\n  private readonly direcoes: Record<string, [number, number]> = {\n    ArrowLeft: [-1, 0], a: [-1, 0],\n    ArrowRight: [1, 0], d: [1, 0],\n    ArrowUp: [0, -1], w: [0, -1],\n    ArrowDown: [0, 1], s: [0, 1],\n  };\n\n  protected aoTeclar(evento: KeyboardEvent): void {\n    const dir = this.direcoes[evento.key.length === 1 ? evento.key.toLowerCase() : evento.key];\n    if (!dir) return;\n    evento.preventDefault(); // evita rolar a página com as setas\n\n    const larguraMax = this.host.clientWidth - this.tamanho();\n    const alturaMax = this.host.clientHeight - this.tamanho() * 0.7;\n    this.x.set(limitar(this.x() + dir[0] * this.passo(), 0, larguraMax));\n    this.y.set(limitar(this.y() + dir[1] * this.passo(), 0, alturaMax));\n    if (dir[0] !== 0) this.esquerda.set(dir[0] < 0);\n\n    this.andando.set(true);\n    clearTimeout(this.paradaTimer);\n    this.paradaTimer = setTimeout(() => this.andando.set(false), 200);\n  }\n}\n",
    "parametros": [
      {
        "nome": "cor",
        "tipo": "string",
        "padrao": "'#d4a373'",
        "descricao": "Cor da pelagem."
      },
      {
        "nome": "tamanho",
        "tipo": "number",
        "padrao": "64",
        "descricao": "Largura do gatinho em pixels."
      },
      {
        "nome": "passo",
        "tipo": "number",
        "padrao": "18",
        "descricao": "Quantos pixels o gato anda a cada tecla."
      }
    ]
  },
  "gatos-pulam-botao.ts": {
    "pasta": "src/app/gatinhos",
    "fonte": "import { Component, input, signal } from '@angular/core';\nimport { GatoFrente } from '../compartilhado/gato-frente';\nimport { pelagemAleatoria } from '../compartilhado/cores';\nimport { aleatorio } from '../compartilhado/animacao';\n\n/** Um gatinho que saltou do botão. */\ninterface Salto {\n  id: number;\n  cor: string;\n  dx: number; // deslocamento horizontal final (px)\n  altura: number; // altura do pulo (px, negativo = para cima)\n  giro: number; // rotação final (graus)\n}\n\n/**\n * 🎉 Botão que solta gatinhos pulando a cada clique, como confete.\n *\n * Cada clique cria `quantidade` saltos com direção, altura e cor\n * sorteadas. O caminho em arco é feito por `@keyframes` usando\n * variáveis CSS (`--dx`, `--altura`, `--giro`) definidas por gato.\n */\n@Component({\n  selector: 'app-gatos-pulam-botao',\n  imports: [GatoFrente],\n  template: `\n    <div class=\"palco\">\n      @for (s of saltos(); track s.id) {\n        <span class=\"saltador\" [style.--dx.px]=\"s.dx\" [style.--altura.px]=\"s.altura\" [style.--giro.deg]=\"s.giro\">\n          <app-gato-frente [cor]=\"s.cor\" [tamanho]=\"tamanho()\" />\n        </span>\n      }\n      <button type=\"button\" (click)=\"soltarGatinhos()\">{{ texto() }}</button>\n    </div>\n  `,\n  styles: `\n    :host { display: flex; align-items: center; justify-content: center; width: 100%; height: 100%; }\n    .palco { position: relative; }\n    button {\n      position: relative; z-index: 1; padding: 12px 22px; border: none; border-radius: 999px;\n      background: #2a9d8f; color: #fff; font: 600 16px inherit; cursor: pointer; box-shadow: 0 4px 0 #1f776c;\n    }\n    button:active { transform: translateY(3px); box-shadow: 0 1px 0 #1f776c; }\n    .saltador { position: absolute; left: 50%; top: 0; margin-left: -20px; pointer-events: none; animation: pular 1.1s ease-out forwards; }\n    @keyframes pular {\n      0% { transform: translate(0, 10px) scale(.2); opacity: 0; }\n      15% { opacity: 1; }\n      50% { transform: translate(calc(var(--dx) * .6), var(--altura)) scale(1) rotate(calc(var(--giro) / 2)); }\n      100% { transform: translate(var(--dx), 60px) scale(.8) rotate(var(--giro)); opacity: 0; }\n    }\n  `,\n})\nexport class GatosPulamBotao {\n  /** Texto do botão. */\n  readonly texto = input('Clique e solte os gatinhos!');\n  /** Quantos gatinhos pulam a cada clique. */\n  readonly quantidade = input(6);\n  /** Largura de cada gatinho em pixels. */\n  readonly tamanho = input(40);\n\n  protected readonly saltos = signal<Salto[]>([]);\n  private proximoId = 0;\n\n  protected soltarGatinhos(): void {\n    const novos: Salto[] = Array.from({ length: this.quantidade() }, () => ({\n      id: this.proximoId++,\n      cor: pelagemAleatoria(),\n      dx: aleatorio(-160, 160),\n      altura: aleatorio(-110, -50),\n      giro: aleatorio(-180, 180),\n    }));\n    this.saltos.update((lista) => [...lista, ...novos]);\n\n    // Remove esses gatinhos quando a animação terminar\n    const ids = new Set(novos.map((s) => s.id));\n    setTimeout(() => this.saltos.update((lista) => lista.filter((s) => !ids.has(s.id))), 1200);\n  }\n}\n",
    "parametros": [
      {
        "nome": "texto",
        "tipo": "string",
        "padrao": "'Clique e solte os gatinhos!'",
        "descricao": "Texto do botão."
      },
      {
        "nome": "quantidade",
        "tipo": "number",
        "padrao": "6",
        "descricao": "Quantos gatinhos pulam a cada clique."
      },
      {
        "nome": "tamanho",
        "tipo": "number",
        "padrao": "40",
        "descricao": "Largura de cada gatinho em pixels."
      }
    ]
  },
  "olhos-seguem-mouse.ts": {
    "pasta": "src/app/gatinhos",
    "fonte": "import { Component, ElementRef, inject, input, signal } from '@angular/core';\nimport { GatoFrente } from '../compartilhado/gato-frente';\n\n/**\n * 👀 Gatinho cujos olhos acompanham o mouse em QUALQUER lugar da página.\n *\n * Escuta `document:mousemove`, calcula o ângulo entre o centro do gato\n * e o ponteiro e repassa isso para os inputs `olharX`/`olharY` do\n * `app-gato-frente`.\n */\n@Component({\n  selector: 'app-olhos-seguem-mouse',\n  imports: [GatoFrente],\n  host: { '(document:mousemove)': 'aoMoverMouse($event)' },\n  template: `<app-gato-frente [cor]=\"cor()\" [tamanho]=\"tamanho()\" [olharX]=\"olharX()\" [olharY]=\"olharY()\" [listras]=\"listras()\" />`,\n  styles: `:host { display: inline-block; }`,\n})\nexport class OlhosSeguemMouse {\n  /** Cor da pelagem. */\n  readonly cor = input('#f4a261');\n  /** Largura do gatinho em pixels. */\n  readonly tamanho = input(90);\n  /** Desenha listrinhas na testa. */\n  readonly listras = input(false);\n\n  private readonly host = inject(ElementRef).nativeElement as HTMLElement;\n  protected readonly olharX = signal(0);\n  protected readonly olharY = signal(0);\n\n  protected aoMoverMouse(evento: MouseEvent): void {\n    const caixa = this.host.getBoundingClientRect();\n    const centroX = caixa.left + caixa.width / 2;\n    const centroY = caixa.top + caixa.height * 0.4; // altura aproximada dos olhos\n    const angulo = Math.atan2(evento.clientY - centroY, evento.clientX - centroX);\n    // Perto do gato o olhar é mais \"fraco\"; longe, vai até a borda do olho\n    const forca = Math.min(Math.hypot(evento.clientX - centroX, evento.clientY - centroY) / 120, 1);\n    this.olharX.set(Math.cos(angulo) * forca);\n    this.olharY.set(Math.sin(angulo) * forca);\n  }\n}\n",
    "parametros": [
      {
        "nome": "cor",
        "tipo": "string",
        "padrao": "'#f4a261'",
        "descricao": "Cor da pelagem."
      },
      {
        "nome": "tamanho",
        "tipo": "number",
        "padrao": "90",
        "descricao": "Largura do gatinho em pixels."
      },
      {
        "nome": "listras",
        "tipo": "boolean",
        "padrao": "false",
        "descricao": "Desenha listrinhas na testa."
      }
    ]
  },
  "patinha-bate-botao.ts": {
    "pasta": "src/app/gatinhos",
    "fonte": "import { Component, input } from '@angular/core';\nimport { CONTORNO } from '../compartilhado/cores';\n\n/**\n * 🐾 Uma patinha sai de trás da borda e dá um tapinha no botão,\n * que treme com o golpe. Tudo em CSS: a pata e o botão usam a mesma\n * duração, então o tremor acontece exatamente no momento do tapa.\n */\n@Component({\n  selector: 'app-patinha-bate-botao',\n  template: `\n    <div class=\"cena\" [style.--intervalo]=\"intervalo() + 's'\">\n      <svg class=\"pata\" viewBox=\"0 0 120 40\" aria-hidden=\"true\">\n        <!-- braço -->\n        <rect x=\"-10\" y=\"8\" width=\"100\" height=\"24\" rx=\"12\" [attr.fill]=\"cor()\" [attr.stroke]=\"contorno\" stroke-width=\"2\" />\n        <!-- patinha e almofadinhas -->\n        <circle cx=\"96\" cy=\"20\" r=\"15\" [attr.fill]=\"cor()\" [attr.stroke]=\"contorno\" stroke-width=\"2\" />\n        <ellipse cx=\"101\" cy=\"20\" rx=\"5\" ry=\"6\" fill=\"#f7a8b8\" />\n        <circle cx=\"105\" cy=\"9\" r=\"3\" fill=\"#f7a8b8\" />\n        <circle cx=\"109\" cy=\"17\" r=\"3\" fill=\"#f7a8b8\" />\n        <circle cx=\"108\" cy=\"27\" r=\"3\" fill=\"#f7a8b8\" />\n      </svg>\n      <button type=\"button\">{{ texto() }}</button>\n    </div>\n  `,\n  styles: `\n    :host { display: flex; align-items: center; justify-content: center; width: 100%; height: 100%; overflow: hidden; position: relative; }\n    .cena { position: relative; }\n    button {\n      padding: 12px 20px; border: none; border-radius: 10px; background: #e9c46a; color: #5a4100;\n      font: 600 15px inherit; animation: levar-tapa var(--intervalo) infinite;\n    }\n    /* A pata fica à esquerda, escondida fora da caixa */\n    .pata { position: absolute; right: 100%; top: 50%; width: 120px; margin-top: -20px; animation: tapa var(--intervalo) infinite; }\n    @keyframes tapa {\n      0%, 20% { transform: translateX(-320px); }\n      40% { transform: translateX(-100px); }\n      48% { transform: translateX(6px); }        /* encosta no botão */\n      56%, 100% { transform: translateX(-320px); }\n    }\n    @keyframes levar-tapa {\n      0%, 47%, 70%, 100% { transform: translateX(0) rotate(0); }\n      52% { transform: translateX(12px) rotate(6deg); }\n      58% { transform: translateX(-6px) rotate(-4deg); }\n      64% { transform: translateX(3px) rotate(2deg); }\n    }\n  `,\n})\nexport class PatinhaBateBotao {\n  /** Texto do botão. */\n  readonly texto = input('Não aperte!');\n  /** Cor da pelagem da patinha. */\n  readonly cor = input('#f3e9dc');\n  /** Segundos entre um tapinha e outro. */\n  readonly intervalo = input(2.4);\n\n  protected readonly contorno = CONTORNO;\n}\n",
    "parametros": [
      {
        "nome": "texto",
        "tipo": "string",
        "padrao": "'Não aperte!'",
        "descricao": "Texto do botão."
      },
      {
        "nome": "cor",
        "tipo": "string",
        "padrao": "'#f3e9dc'",
        "descricao": "Cor da pelagem da patinha."
      },
      {
        "nome": "intervalo",
        "tipo": "number",
        "padrao": "2.4",
        "descricao": "Segundos entre um tapinha e outro."
      }
    ]
  },
  "pegadas-digitando.ts": {
    "pasta": "src/app/gatinhos",
    "fonte": "import { Component, input, signal } from '@angular/core';\n\n/** Uma pegada desenhada na tela. */\ninterface Pegada {\n  id: number;\n  x: number; // posição em %\n  y: number; // posição em %\n  giro: number; // rotação em graus\n}\n\n/**\n * 🐾 Pegadas de gatinho que aparecem a cada tecla digitada.\n *\n * Cada tecla cria uma pegada numa posição sorteada. Depois de\n * `duracao` segundos ela é removida da lista (o CSS cuida do fade).\n */\n@Component({\n  selector: 'app-pegadas-digitando',\n  template: `\n    @for (p of pegadas(); track p.id) {\n      <svg class=\"pegada\" viewBox=\"0 0 40 40\" [style.left.%]=\"p.x\" [style.top.%]=\"p.y\"\n           [style.rotate.deg]=\"p.giro\" [style.animation-duration.s]=\"duracao()\" aria-hidden=\"true\">\n        <ellipse cx=\"20\" cy=\"27\" rx=\"10\" ry=\"8\" [attr.fill]=\"cor()\" />\n        <ellipse cx=\"8\" cy=\"15\" rx=\"4\" ry=\"5\" [attr.fill]=\"cor()\" />\n        <ellipse cx=\"16\" cy=\"9\" rx=\"4\" ry=\"5\" [attr.fill]=\"cor()\" />\n        <ellipse cx=\"25\" cy=\"9\" rx=\"4\" ry=\"5\" [attr.fill]=\"cor()\" />\n        <ellipse cx=\"33\" cy=\"15\" rx=\"4\" ry=\"5\" [attr.fill]=\"cor()\" />\n      </svg>\n    }\n    <input class=\"campo\" placeholder=\"Digite qualquer coisa...\" (keydown)=\"novaPegada()\" />\n  `,\n  styles: `\n    :host { display: flex; align-items: center; justify-content: center; position: relative; width: 100%; height: 100%; overflow: hidden; }\n    .campo { position: relative; z-index: 1; padding: 10px 14px; border-radius: 999px; border: 2px solid #e0c9b5; font: inherit; width: 70%; outline: none; }\n    .campo:focus { border-color: #f4a261; }\n    .pegada { position: absolute; width: 28px; height: 28px; animation: sumir linear forwards; }\n    @keyframes sumir {\n      0% { opacity: 0; transform: scale(.3); }\n      10% { opacity: 1; transform: scale(1); }\n      100% { opacity: 0; }\n    }\n  `,\n})\nexport class PegadasDigitando {\n  /** Cor das pegadas. */\n  readonly cor = input('#e76f51');\n  /** Segundos que cada pegada fica visível. */\n  readonly duracao = input(2);\n  /** Número máximo de pegadas ao mesmo tempo. */\n  readonly maximo = input(40);\n\n  protected readonly pegadas = signal<Pegada[]>([]);\n  private proximoId = 0;\n\n  protected novaPegada(): void {\n    const pegada: Pegada = {\n      id: this.proximoId++,\n      x: Math.random() * 92,\n      y: Math.random() * 85,\n      giro: Math.random() * 60 - 30,\n    };\n    this.pegadas.update((lista) => [...lista, pegada].slice(-this.maximo()));\n    setTimeout(() => this.pegadas.update((lista) => lista.filter((p) => p.id !== pegada.id)), this.duracao() * 1000);\n  }\n}\n",
    "parametros": [
      {
        "nome": "cor",
        "tipo": "string",
        "padrao": "'#e76f51'",
        "descricao": "Cor das pegadas."
      },
      {
        "nome": "duracao",
        "tipo": "number",
        "padrao": "2",
        "descricao": "Segundos que cada pegada fica visível."
      },
      {
        "nome": "maximo",
        "tipo": "number",
        "padrao": "40",
        "descricao": "Número máximo de pegadas ao mesmo tempo."
      }
    ]
  },
  "varal-gatinhos.ts": {
    "pasta": "src/app/gatinhos",
    "fonte": "import { Component, computed, input } from '@angular/core';\nimport { GatoFrente } from '../compartilhado/gato-frente';\nimport { LISTA_PELAGENS } from '../compartilhado/cores';\n\n/**\n * 👕 Varal de gatinhos: vários gatos pendurados num fio, balançando\n * em \"onda\" (cada um começa o balanço um pouquinho depois do anterior).\n */\n@Component({\n  selector: 'app-varal-gatinhos',\n  imports: [GatoFrente],\n  template: `\n    <div class=\"corda\"></div>\n    <div class=\"fila\">\n      @for (gato of gatos(); track $index) {\n        <div class=\"pendente\" [style.animation-delay]=\"gato.atraso\">\n          <span class=\"prendedor\"></span>\n          <app-gato-frente [cor]=\"gato.cor\" [tamanho]=\"tamanho()\" bracos=\"cima\" [olharX]=\"gato.olhar\" />\n        </div>\n      }\n    </div>\n  `,\n  styles: `\n    :host { display: block; position: relative; width: 100%; height: 100%; padding-top: 18px; box-sizing: border-box; }\n    .corda { position: absolute; top: 22px; left: 0; right: 0; height: 3px; background: #b08968; }\n    .fila { display: flex; justify-content: space-evenly; }\n    .pendente { display: flex; flex-direction: column; align-items: center; transform-origin: 50% 0; animation: onda 1.4s ease-in-out infinite alternate; }\n    .prendedor { width: 8px; height: 16px; background: #e76f51; border-radius: 2px; margin-bottom: -8px; z-index: 1; }\n    @keyframes onda { from { transform: rotate(-10deg); } to { transform: rotate(10deg); } }\n  `,\n})\nexport class VaralGatinhos {\n  /** Quantos gatinhos ficam no varal. */\n  readonly quantidade = input(5);\n  /** Largura de cada gatinho em pixels. */\n  readonly tamanho = input(44);\n  /** Atraso (s) entre um gatinho e o próximo, criando o efeito de onda. */\n  readonly defasagem = input(0.2);\n\n  protected readonly gatos = computed(() =>\n    Array.from({ length: this.quantidade() }, (_, i) => ({\n      cor: LISTA_PELAGENS[i % LISTA_PELAGENS.length],\n      atraso: `${-i * this.defasagem()}s`,\n      olhar: i % 2 ? 0.7 : -0.7,\n    })),\n  );\n}\n",
    "parametros": [
      {
        "nome": "quantidade",
        "tipo": "number",
        "padrao": "5",
        "descricao": "Quantos gatinhos ficam no varal."
      },
      {
        "nome": "tamanho",
        "tipo": "number",
        "padrao": "44",
        "descricao": "Largura de cada gatinho em pixels."
      },
      {
        "nome": "defasagem",
        "tipo": "number",
        "padrao": "0.2",
        "descricao": "Atraso (s) entre um gatinho e o próximo, criando o efeito de onda."
      }
    ]
  },
  "animacao.ts": {
    "pasta": "src/app/compartilhado",
    "fonte": "import { DestroyRef, inject } from '@angular/core';\n\n/**\n * Cria um laço de animação com `requestAnimationFrame`.\n *\n * - `passo(dt)` é chamado a cada quadro; `dt` é o tempo (em segundos)\n *   desde o quadro anterior, limitado a 0,05s para evitar \"saltos\"\n *   quando a aba fica em segundo plano.\n * - O laço é cancelado automaticamente quando o componente é destruído.\n *\n * ⚠️ Precisa ser chamado num contexto de injeção (construtor ou\n * inicialização de campo de um componente), por causa do `inject()`.\n */\nexport function criarLoop(passo: (dt: number) => void): void {\n  const destroyRef = inject(DestroyRef);\n  let id = 0;\n  let ultimo = performance.now();\n\n  const quadro = (agora: number) => {\n    const dt = Math.min((agora - ultimo) / 1000, 0.05);\n    ultimo = agora;\n    passo(dt);\n    id = requestAnimationFrame(quadro);\n  };\n\n  id = requestAnimationFrame(quadro);\n  destroyRef.onDestroy(() => cancelAnimationFrame(id));\n}\n\n/**\n * Interpolação linear: aproxima `de` em direção a `para`.\n * `fator` = 0 não se move, 1 chega instantaneamente.\n */\nexport function lerp(de: number, para: number, fator: number): number {\n  return de + (para - de) * fator;\n}\n\n/** Limita `valor` ao intervalo [min, max]. */\nexport function limitar(valor: number, min: number, max: number): number {\n  return Math.max(min, Math.min(max, valor));\n}\n\n/** Número aleatório entre `min` e `max`. */\nexport function aleatorio(min: number, max: number): number {\n  return min + Math.random() * (max - min);\n}\n",
    "parametros": []
  },
  "cores.ts": {
    "pasta": "src/app/compartilhado",
    "fonte": "/**\n * Paleta de pelagens usada pelos exemplos.\n * Qualquer cor CSS válida também funciona nos parâmetros `cor`.\n */\nexport const PELAGENS = {\n  laranja: '#f4a261',\n  caramelo: '#d4a373',\n  cinza: '#9aa5b1',\n  preto: '#4a4453',\n  creme: '#f3e9dc',\n  branco: '#ffffff',\n} as const;\n\n/** Lista com todas as pelagens, útil para sortear uma cor. */\nexport const LISTA_PELAGENS: string[] = Object.values(PELAGENS);\n\n/** Sorteia uma pelagem aleatória da paleta. */\nexport function pelagemAleatoria(): string {\n  return LISTA_PELAGENS[Math.floor(Math.random() * LISTA_PELAGENS.length)];\n}\n\n/** Cor do contorno (traço) de todos os desenhos. */\nexport const CONTORNO = '#3b2a2a';\n",
    "parametros": []
  },
  "gato-frente.ts": {
    "pasta": "src/app/compartilhado",
    "fonte": "import { Component, computed, input } from '@angular/core';\nimport { CONTORNO } from './cores';\nimport { limitar } from './animacao';\n\n/** Posições possíveis dos bracinhos do gato de frente. */\nexport type PoseBracos = 'baixo' | 'cima' | 'aceno';\n\n/**\n * 🐱 Gatinho de FRENTE, desenhado em SVG.\n *\n * Serve de base para os exemplos em que o gato fica parado, pendurado,\n * acena, amassa pãozinho, dorme ou acompanha algo com os olhos.\n *\n * Uso:\n * ```html\n * <app-gato-frente cor=\"#9aa5b1\" bracos=\"aceno\" [olharX]=\"0.5\" />\n * ```\n */\n@Component({\n  selector: 'app-gato-frente',\n  template: `\n    <svg\n      viewBox=\"0 -22 100 134\"\n      [attr.width]=\"tamanho()\"\n      [attr.height]=\"tamanho() * 1.34\"\n      [style.--ritmo]=\"ritmo()\"\n      aria-hidden=\"true\"\n    >\n      <!-- Rabo -->\n      <g class=\"cauda\" [class.abanando]=\"abanarRabo()\">\n        <path d=\"M68 98 Q98 94 92 62\" [attr.stroke]=\"contorno\" stroke-width=\"10\" />\n        <path d=\"M68 98 Q98 94 92 62\" [attr.stroke]=\"cor()\" stroke-width=\"6\" />\n      </g>\n\n      <!-- Corpo e barriguinha -->\n      <g class=\"tronco\" [class.respirando]=\"dormindo()\">\n        <ellipse cx=\"50\" cy=\"84\" rx=\"25\" ry=\"22\" [attr.fill]=\"cor()\" [attr.stroke]=\"contorno\" stroke-width=\"2\" />\n        <ellipse cx=\"50\" cy=\"88\" rx=\"13\" ry=\"13\" fill=\"rgba(255,255,255,.4)\" />\n      </g>\n\n      <!-- Patinhas de baixo (as que \"amassam pãozinho\") -->\n      <ellipse class=\"pe esq\" [class.amassando]=\"amassar()\" cx=\"39\" cy=\"104\" rx=\"9\" ry=\"5.5\" [attr.fill]=\"cor()\" [attr.stroke]=\"contorno\" stroke-width=\"2\" />\n      <ellipse class=\"pe dir\" [class.amassando]=\"amassar()\" cx=\"61\" cy=\"104\" rx=\"9\" ry=\"5.5\" [attr.fill]=\"cor()\" [attr.stroke]=\"contorno\" stroke-width=\"2\" />\n\n      <!-- Bracinhos para cima (pose \"pendurado\"): desenhados antes da cabeça -->\n      @if (bracos() === 'cima') {\n        <g>\n          <path d=\"M33 72 L27 -14\" [attr.stroke]=\"contorno\" stroke-width=\"12\" />\n          <path d=\"M33 72 L27 -14\" [attr.stroke]=\"cor()\" stroke-width=\"8\" />\n          <path d=\"M67 72 L73 -14\" [attr.stroke]=\"contorno\" stroke-width=\"12\" />\n          <path d=\"M67 72 L73 -14\" [attr.stroke]=\"cor()\" stroke-width=\"8\" />\n        </g>\n      }\n\n      <!-- Orelhas -->\n      <polygon points=\"27,34 29,6 49,22\" [attr.fill]=\"cor()\" [attr.stroke]=\"contorno\" stroke-width=\"2\" stroke-linejoin=\"round\" />\n      <polygon points=\"51,22 71,6 73,34\" [attr.fill]=\"cor()\" [attr.stroke]=\"contorno\" stroke-width=\"2\" stroke-linejoin=\"round\" />\n      <polygon points=\"31,27 32,13 42,22\" fill=\"#f7a8b8\" />\n      <polygon points=\"58,22 68,13 69,27\" fill=\"#f7a8b8\" />\n\n      <!-- Cabeça -->\n      <circle cx=\"50\" cy=\"46\" r=\"27\" [attr.fill]=\"cor()\" [attr.stroke]=\"contorno\" stroke-width=\"2\" />\n      @if (listras()) {\n        <path d=\"M50 20 L50 30 M41 21 L43 29 M59 21 L57 29\" stroke=\"rgba(0,0,0,.22)\" stroke-width=\"3.5\" />\n      }\n\n      <!-- Olhos: abertos (com pupilas que podem \"olhar\") ou fechadinhos -->\n      @if (dormindo()) {\n        <path d=\"M34 46 Q40 51 46 46 M54 46 Q60 51 66 46\" [attr.stroke]=\"contorno\" stroke-width=\"2.5\" />\n      } @else {\n        <g class=\"olhos\" [class.piscando]=\"piscar()\">\n          <ellipse cx=\"39\" cy=\"44\" rx=\"6.5\" ry=\"7.5\" fill=\"#fff\" [attr.stroke]=\"contorno\" stroke-width=\"1.5\" />\n          <ellipse cx=\"61\" cy=\"44\" rx=\"6.5\" ry=\"7.5\" fill=\"#fff\" [attr.stroke]=\"contorno\" stroke-width=\"1.5\" />\n          <circle [attr.cx]=\"39 + desvioX()\" [attr.cy]=\"44 + desvioY()\" r=\"3.8\" [attr.fill]=\"contorno\" />\n          <circle [attr.cx]=\"61 + desvioX()\" [attr.cy]=\"44 + desvioY()\" r=\"3.8\" [attr.fill]=\"contorno\" />\n          <circle [attr.cx]=\"40 + desvioX()\" [attr.cy]=\"42.5 + desvioY()\" r=\"1.2\" fill=\"#fff\" />\n          <circle [attr.cx]=\"62 + desvioX()\" [attr.cy]=\"42.5 + desvioY()\" r=\"1.2\" fill=\"#fff\" />\n        </g>\n      }\n\n      <!-- Bochechas, nariz, boquinha e bigodes -->\n      <ellipse cx=\"31\" cy=\"57\" rx=\"5\" ry=\"3\" fill=\"#ff9aa2\" opacity=\".6\" />\n      <ellipse cx=\"69\" cy=\"57\" rx=\"5\" ry=\"3\" fill=\"#ff9aa2\" opacity=\".6\" />\n      <path d=\"M47 54 L53 54 L50 57.5 Z\" fill=\"#f28b9b\" stroke=\"none\" />\n      <path d=\"M50 57.5 Q47 62 43 59.5 M50 57.5 Q53 62 57 59.5\" [attr.stroke]=\"contorno\" stroke-width=\"1.6\" />\n      <path d=\"M29 54 L12 51 M29 58 L12 60 M71 54 L88 51 M71 58 L88 60\" [attr.stroke]=\"contorno\" stroke-width=\"1\" />\n\n      <!-- Bracinho que acena -->\n      @if (bracos() === 'aceno') {\n        <g class=\"braco-aceno\">\n          <path d=\"M68 74 L88 36\" [attr.stroke]=\"contorno\" stroke-width=\"12\" />\n          <path d=\"M68 74 L88 36\" [attr.stroke]=\"cor()\" stroke-width=\"8\" />\n          <circle cx=\"89\" cy=\"33\" r=\"3\" fill=\"#f7a8b8\" />\n        </g>\n      }\n    </svg>\n  `,\n  styles: `\n    :host { display: inline-block; line-height: 0; }\n    svg { overflow: visible; }\n    path { fill: none; stroke-linecap: round; stroke-linejoin: round; }\n\n    .cauda, .olhos, .pe, .braco-aceno, .tronco { transform-box: fill-box; }\n\n    /* Rabo abanando: gira a partir da base (canto inferior esquerdo) */\n    .cauda { transform-origin: 0% 100%; }\n    .cauda.abanando { animation: abanar calc(var(--ritmo) * 2) ease-in-out infinite; }\n\n    /* Piscadinha de vez em quando */\n    .olhos { transform-origin: center; }\n    .olhos.piscando { animation: piscar 4s infinite; }\n\n    /* Amassar pãozinho: as patinhas sobem e descem alternadas */\n    .pe.amassando { animation: amassar var(--ritmo) ease-in-out infinite; }\n    .pe.dir.amassando { animation-delay: calc(var(--ritmo) / -2); }\n\n    /* Acenar: o braço gira a partir do ombro */\n    .braco-aceno { transform-origin: 0% 100%; animation: acenar calc(var(--ritmo) / 1.5) ease-in-out infinite alternate; }\n\n    /* Respiração quando está dormindo */\n    .tronco { transform-origin: 50% 100%; }\n    .tronco.respirando { animation: respirar 3s ease-in-out infinite; }\n\n    @keyframes abanar { 0%, 100% { transform: rotate(0); } 50% { transform: rotate(-18deg); } }\n    @keyframes piscar { 0%, 92%, 100% { transform: scaleY(1); } 95% { transform: scaleY(0.1); } }\n    @keyframes amassar { 0%, 100% { transform: translateY(0); } 50% { transform: translateY(-7px); } }\n    @keyframes acenar { from { transform: rotate(-12deg); } to { transform: rotate(22deg); } }\n    @keyframes respirar { 0%, 100% { transform: scale(1); } 50% { transform: scale(1.05, 1.08); } }\n  `,\n})\nexport class GatoFrente {\n  /** Cor da pelagem (qualquer cor CSS). */\n  readonly cor = input('#f4a261');\n  /** Largura do desenho em pixels. A altura é proporcional (×1,34). */\n  readonly tamanho = input(90);\n  /** Pose dos bracinhos: `baixo` (sentado), `cima` (pendurado) ou `aceno`. */\n  readonly bracos = input<PoseBracos>('baixo');\n  /** Para onde as pupilas olham na horizontal: -1 (esquerda) a 1 (direita). */\n  readonly olharX = input(0);\n  /** Para onde as pupilas olham na vertical: -1 (cima) a 1 (baixo). */\n  readonly olharY = input(0);\n  /** Pisca os olhos de vez em quando. */\n  readonly piscar = input(true);\n  /** Balança o rabinho. */\n  readonly abanarRabo = input(true);\n  /** Mexe as patinhas da frente como quem amassa pãozinho. */\n  readonly amassar = input(false);\n  /** Olhos fechados e respiração lenta. */\n  readonly dormindo = input(false);\n  /** Desenha listrinhas na testa. */\n  readonly listras = input(false);\n  /** Multiplicador da velocidade das animações (2 = duas vezes mais rápido). */\n  readonly velocidade = input(1);\n\n  protected readonly contorno = CONTORNO;\n  protected readonly ritmo = computed(() => `${0.8 / Math.max(this.velocidade(), 0.1)}s`);\n  /** Converte o \"olhar\" (-1..1) em deslocamento das pupilas, em unidades do SVG. */\n  protected readonly desvioX = computed(() => limitar(this.olharX(), -1, 1) * 2.6);\n  protected readonly desvioY = computed(() => limitar(this.olharY(), -1, 1) * 3);\n}\n",
    "parametros": [
      {
        "nome": "cor",
        "tipo": "string",
        "padrao": "'#f4a261'",
        "descricao": "Cor da pelagem (qualquer cor CSS)."
      },
      {
        "nome": "tamanho",
        "tipo": "number",
        "padrao": "90",
        "descricao": "Largura do desenho em pixels. A altura é proporcional (×1,34)."
      },
      {
        "nome": "bracos",
        "tipo": "'baixo' | 'cima' | 'aceno'",
        "padrao": "'baixo'",
        "descricao": "Pose dos bracinhos: `baixo` (sentado), `cima` (pendurado) ou `aceno`."
      },
      {
        "nome": "olharX",
        "tipo": "number",
        "padrao": "0",
        "descricao": "Para onde as pupilas olham na horizontal: -1 (esquerda) a 1 (direita)."
      },
      {
        "nome": "olharY",
        "tipo": "number",
        "padrao": "0",
        "descricao": "Para onde as pupilas olham na vertical: -1 (cima) a 1 (baixo)."
      },
      {
        "nome": "piscar",
        "tipo": "boolean",
        "padrao": "true",
        "descricao": "Pisca os olhos de vez em quando."
      },
      {
        "nome": "abanarRabo",
        "tipo": "boolean",
        "padrao": "true",
        "descricao": "Balança o rabinho."
      },
      {
        "nome": "amassar",
        "tipo": "boolean",
        "padrao": "false",
        "descricao": "Mexe as patinhas da frente como quem amassa pãozinho."
      },
      {
        "nome": "dormindo",
        "tipo": "boolean",
        "padrao": "false",
        "descricao": "Olhos fechados e respiração lenta."
      },
      {
        "nome": "listras",
        "tipo": "boolean",
        "padrao": "false",
        "descricao": "Desenha listrinhas na testa."
      },
      {
        "nome": "velocidade",
        "tipo": "number",
        "padrao": "1",
        "descricao": "Multiplicador da velocidade das animações (2 = duas vezes mais rápido)."
      }
    ]
  },
  "gato-perfil.ts": {
    "pasta": "src/app/compartilhado",
    "fonte": "import { Component, computed, input } from '@angular/core';\nimport { CONTORNO } from './cores';\n\n/**\n * 🐈 Gatinho de PERFIL (olhando para a direita), desenhado em SVG.\n *\n * É o \"boneco\" usado por todos os exemplos em que o gato corre ou anda.\n * Ele só sabe mexer as patinhas, o rabo e o corpo; quem decide para\n * onde ele vai é o componente que o usa.\n *\n * Uso:\n * ```html\n * <app-gato-perfil cor=\"#f4a261\" [tamanho]=\"100\" [correndo]=\"true\" />\n * ```\n */\n@Component({\n  selector: 'app-gato-perfil',\n  template: `\n    <svg\n      viewBox=\"0 0 124 84\"\n      [attr.width]=\"tamanho()\"\n      [attr.height]=\"tamanho() * 0.68\"\n      [class.correndo]=\"correndo()\"\n      [style.--ciclo]=\"ciclo()\"\n      aria-hidden=\"true\"\n    >\n      <g class=\"corpo-todo\">\n        <!-- Rabo: um traço grosso escuro com um traço colorido por cima -->\n        <g class=\"cauda\">\n          <path d=\"M28 44 Q8 42 10 16\" [attr.stroke]=\"contorno\" stroke-width=\"10\" />\n          <path d=\"M28 44 Q8 42 10 16\" [attr.stroke]=\"cor()\" stroke-width=\"6\" />\n        </g>\n\n        <!-- Patinhas (desenhadas antes do corpo para ficarem \"atrás\") -->\n        <rect class=\"pata a\" x=\"32\" y=\"50\" width=\"9\" height=\"26\" rx=\"4.5\" [attr.fill]=\"cor()\" [attr.stroke]=\"contorno\" stroke-width=\"2\" />\n        <rect class=\"pata b\" x=\"44\" y=\"50\" width=\"9\" height=\"26\" rx=\"4.5\" [attr.fill]=\"cor()\" [attr.stroke]=\"contorno\" stroke-width=\"2\" />\n        <rect class=\"pata b\" x=\"70\" y=\"50\" width=\"9\" height=\"26\" rx=\"4.5\" [attr.fill]=\"cor()\" [attr.stroke]=\"contorno\" stroke-width=\"2\" />\n        <rect class=\"pata a\" x=\"82\" y=\"50\" width=\"9\" height=\"26\" rx=\"4.5\" [attr.fill]=\"cor()\" [attr.stroke]=\"contorno\" stroke-width=\"2\" />\n\n        <!-- Corpo -->\n        <ellipse cx=\"60\" cy=\"46\" rx=\"34\" ry=\"17\" [attr.fill]=\"cor()\" [attr.stroke]=\"contorno\" stroke-width=\"2\" />\n        @if (listras()) {\n          <path d=\"M48 31 L46 40 M58 30 L57 40 M68 31 L68 40\" stroke=\"rgba(0,0,0,.22)\" stroke-width=\"4\" stroke-linecap=\"round\" />\n        }\n\n        <!-- Cabeça: orelhas, rosto, olho, nariz e bigodes -->\n        <polygon points=\"84,22 88,4 98,16\" [attr.fill]=\"cor()\" [attr.stroke]=\"contorno\" stroke-width=\"2\" stroke-linejoin=\"round\" />\n        <polygon points=\"100,16 110,4 110,24\" [attr.fill]=\"cor()\" [attr.stroke]=\"contorno\" stroke-width=\"2\" stroke-linejoin=\"round\" />\n        <polygon points=\"88,18 89,10 94,16\" fill=\"#f7a8b8\" />\n        <circle cx=\"96\" cy=\"32\" r=\"17\" [attr.fill]=\"cor()\" [attr.stroke]=\"contorno\" stroke-width=\"2\" />\n        <ellipse cx=\"103\" cy=\"29\" rx=\"3\" ry=\"3.6\" [attr.fill]=\"contorno\" />\n        <circle cx=\"104\" cy=\"28\" r=\"1\" fill=\"#fff\" />\n        <ellipse cx=\"100\" cy=\"38\" rx=\"4\" ry=\"2.4\" fill=\"#ff9aa2\" opacity=\".6\" />\n        <path d=\"M110 34 l3 -1.5 l0 3 z\" fill=\"#f28b9b\" />\n        <path d=\"M108 38 L122 36 M108 40 L122 42\" [attr.stroke]=\"contorno\" stroke-width=\"1\" />\n      </g>\n    </svg>\n  `,\n  styles: `\n    :host { display: inline-block; line-height: 0; }\n    svg { overflow: visible; }\n    path { fill: none; stroke-linecap: round; }\n\n    /* Todas as partes giram em torno da própria \"caixa\" */\n    .pata, .cauda, .corpo-todo { transform-box: fill-box; }\n    .pata { transform-origin: 50% 10%; }\n    .cauda { transform-origin: 100% 100%; animation: abanar 1.6s ease-in-out infinite; }\n\n    /* Quando .correndo está ativo, as patas se alternam e o corpo \"quica\" */\n    .correndo .pata.a { animation: passo var(--ciclo) linear infinite; }\n    .correndo .pata.b { animation: passo var(--ciclo) linear infinite reverse; }\n    .correndo .corpo-todo { animation: quicar calc(var(--ciclo) / 2) ease-in-out infinite; }\n    .correndo .cauda { animation-duration: calc(var(--ciclo) * 2); }\n\n    @keyframes passo {\n      0%, 100% { transform: rotate(35deg); }\n      50% { transform: rotate(-35deg); }\n    }\n    @keyframes quicar {\n      0%, 100% { transform: translateY(0); }\n      50% { transform: translateY(-3px); }\n    }\n    @keyframes abanar {\n      0%, 100% { transform: rotate(0deg); }\n      50% { transform: rotate(-14deg); }\n    }\n  `,\n})\nexport class GatoPerfil {\n  /** Cor da pelagem (qualquer cor CSS). */\n  readonly cor = input('#f4a261');\n  /** Largura do desenho em pixels. A altura é proporcional. */\n  readonly tamanho = input(100);\n  /** Se `true`, as patinhas se mexem como se estivesse correndo. */\n  readonly correndo = input(false);\n  /** Multiplicador da velocidade das patinhas (2 = duas vezes mais rápido). */\n  readonly velocidade = input(1);\n  /** Desenha listrinhas de gato malhado no corpo. */\n  readonly listras = input(false);\n\n  protected readonly contorno = CONTORNO;\n  /** Duração de um passo completo, usada pelo CSS. */\n  protected readonly ciclo = computed(() => `${0.45 / Math.max(this.velocidade(), 0.1)}s`);\n}\n",
    "parametros": [
      {
        "nome": "cor",
        "tipo": "string",
        "padrao": "'#f4a261'",
        "descricao": "Cor da pelagem (qualquer cor CSS)."
      },
      {
        "nome": "tamanho",
        "tipo": "number",
        "padrao": "100",
        "descricao": "Largura do desenho em pixels. A altura é proporcional."
      },
      {
        "nome": "correndo",
        "tipo": "boolean",
        "padrao": "false",
        "descricao": "Se `true`, as patinhas se mexem como se estivesse correndo."
      },
      {
        "nome": "velocidade",
        "tipo": "number",
        "padrao": "1",
        "descricao": "Multiplicador da velocidade das patinhas (2 = duas vezes mais rápido)."
      },
      {
        "nome": "listras",
        "tipo": "boolean",
        "padrao": "false",
        "descricao": "Desenha listrinhas de gato malhado no corpo."
      }
    ]
  }
};
