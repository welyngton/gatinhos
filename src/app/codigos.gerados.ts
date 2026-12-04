// ⚠️ ARQUIVO GERADO AUTOMATICAMENTE por scripts/gerar-codigos.mjs — não edite à mão.
import { CodigoFonte } from './vitrine/tipos';

export const CODIGOS: Record<string, CodigoFonte> = {
  "chuva-gatinhos.ts": {
    "pasta": "src/app/gatinhos",
    "fonte": "import { Component, computed, input } from '@angular/core';\nimport { GatoFrente } from '../compartilhado/gato-frente';\nimport { pelagemAleatoria } from '../compartilhado/cores';\nimport { aleatorio } from '../compartilhado/animacao';\n\n/**\n * 🌧️ Chuva de gatinhos! Cada gato cai girando, com posição,\n * tamanho, velocidade e cor sorteados. Só CSS depois do sorteio.\n */\n@Component({\n  selector: 'app-chuva-gatinhos',\n  imports: [GatoFrente],\n  template: `\n    @for (g of gotas(); track $index) {\n      <div class=\"gota\" [style.left.%]=\"g.x\" [style.animation-duration.s]=\"g.duracao\" [style.animation-delay.s]=\"g.atraso\">\n        <app-gato-frente [pelagem]=\"g.pelagem\" [tamanho]=\"g.tamanho\" [piscar]=\"false\" [abanarRabo]=\"false\" />\n      </div>\n    }\n  `,\n  styles: `\n    :host { display: block; position: relative; width: 100%; height: 100%; overflow: hidden; background: linear-gradient(#dff3ff, #fff); }\n    .gota { position: absolute; top: 0; animation: cair linear infinite; }\n    @keyframes cair {\n      from { transform: translateY(-80px) rotate(0); }\n      to { transform: translateY(260px) rotate(360deg); }\n    }\n  `,\n})\nexport class ChuvaGatinhos {\n  /** Quantos gatinhos caem ao mesmo tempo. */\n  readonly quantidade = input(12);\n  /** Menor tempo de queda, em segundos (gatinhos mais rápidos). */\n  readonly tempoMin = input(2);\n  /** Maior tempo de queda, em segundos (gatinhos mais lentos). */\n  readonly tempoMax = input(5);\n\n  protected readonly gotas = computed(() =>\n    Array.from({ length: this.quantidade() }, () => {\n      const duracao = aleatorio(this.tempoMin(), this.tempoMax());\n      return {\n        x: aleatorio(0, 92),\n        tamanho: aleatorio(22, 44),\n        duracao,\n        atraso: -aleatorio(0, duracao), // começa \"no meio\" para já ter gatos na tela\n        pelagem: pelagemAleatoria(),\n      };\n    }),\n  );\n}\n",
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
    "fonte": "import { Component, ElementRef, afterNextRender, computed, inject, input, signal } from '@angular/core';\nimport { GatoPerfil, marchaPara, ritmoDasPatas } from '../compartilhado/gato-perfil';\nimport { NOMES_PELAGENS } from '../compartilhado/cores';\nimport { aleatorio } from '../compartilhado/animacao';\n\n/**\n * 🏁 Corrida de gatinhos: um de cada pelagem, cada um na sua raia,\n * correndo com velocidade sorteada (os mais rápidos galopam!). Mostra como reaproveitar o\n * `app-gato-perfil` dentro de um `@for`.\n */\n@Component({\n  selector: 'app-corrida-gatinhos',\n  imports: [GatoPerfil],\n  template: `\n    @for (c of corredores(); track $index) {\n      <div class=\"raia\">\n        <div class=\"corredor\" [style.animation-duration.s]=\"c.duracao\" [style.animation-delay.s]=\"c.atraso\">\n          <app-gato-perfil [pelagem]=\"c.pelagem\" [tamanho]=\"tamanho()\" [andando]=\"true\" [marcha]=\"c.marcha\" [velocidade]=\"c.ritmo\" />\n        </div>\n      </div>\n    }\n  `,\n  styles: `\n    :host { display: flex; flex-direction: column; width: 100%; height: 100%; overflow: hidden; }\n    .raia { position: relative; flex: 1; border-bottom: 2px dashed #c9b6ea; }\n    .corredor { position: absolute; bottom: 1px; animation: correr 4s linear infinite; }\n    @keyframes correr { from { left: -90px; } to { left: 100%; } }\n  `,\n})\nexport class CorridaGatinhos {\n  /** Quantos gatinhos participam (as pelagens se repetem depois de 5). */\n  readonly quantidade = input(5);\n  /** Largura de cada gatinho em pixels. */\n  readonly tamanho = input(54);\n  /** Velocidade mínima sorteada, em pixels por segundo. */\n  readonly velocidadeMin = input(60);\n  /** Velocidade máxima sorteada, em pixels por segundo. */\n  readonly velocidadeMax = input(170);\n\n  private readonly host = inject(ElementRef).nativeElement as HTMLElement;\n  private readonly largura = signal(400);\n\n  /** Sorteia velocidade e atraso de cada corredor e calcula o ritmo das patas. */\n  protected readonly corredores = computed(() =>\n    Array.from({ length: this.quantidade() }, (_, i) => {\n      const v = aleatorio(this.velocidadeMin(), this.velocidadeMax());\n      const duracao = (this.largura() + 90) / v;\n      return {\n        pelagem: NOMES_PELAGENS[i % NOMES_PELAGENS.length],\n        duracao,\n        atraso: -aleatorio(0, duracao),\n        marcha: marchaPara(v, this.tamanho()),\n        ritmo: ritmoDasPatas(v, this.tamanho(), marchaPara(v, this.tamanho())),\n      };\n    }),\n  );\n\n  constructor() {\n    afterNextRender(() => this.largura.set(this.host.clientWidth || 400));\n  }\n}\n",
    "parametros": [
      {
        "nome": "quantidade",
        "tipo": "number",
        "padrao": "5",
        "descricao": "Quantos gatinhos participam (as pelagens se repetem depois de 5)."
      },
      {
        "nome": "tamanho",
        "tipo": "number",
        "padrao": "54",
        "descricao": "Largura de cada gatinho em pixels."
      },
      {
        "nome": "velocidadeMin",
        "tipo": "number",
        "padrao": "60",
        "descricao": "Velocidade mínima sorteada, em pixels por segundo."
      },
      {
        "nome": "velocidadeMax",
        "tipo": "number",
        "padrao": "170",
        "descricao": "Velocidade máxima sorteada, em pixels por segundo."
      }
    ]
  },
  "fila-gatinhos.ts": {
    "pasta": "src/app/gatinhos",
    "fonte": "import { Component, ElementRef, afterNextRender, computed, inject, input, signal } from '@angular/core';\nimport { GatoPerfil, ritmoDasPatas } from '../compartilhado/gato-perfil';\nimport { NOMES_PELAGENS, NomePelagem } from '../compartilhado/cores';\n\n/**\n * 🐾 Fila de gatinhos: mamãe na frente e filhotes atrás, todos andando\n * no mesmo passo. Cada gato é a mesma animação de travessia, só que\n * com atraso proporcional à sua posição na fila.\n */\n@Component({\n  selector: 'app-fila-gatinhos',\n  imports: [GatoPerfil],\n  template: `\n    @for (g of gatos(); track $index) {\n      <div class=\"andarilho\" [style.animation-duration.s]=\"duracao()\" [style.animation-delay.s]=\"g.atraso\">\n        <app-gato-perfil [pelagem]=\"g.pelagem\" [tamanho]=\"g.tamanho\" [andando]=\"true\" [velocidade]=\"g.ritmo\" />\n      </div>\n    }\n  `,\n  styles: `\n    :host { display: block; position: relative; width: 100%; height: 100%; overflow: hidden; }\n    .andarilho { position: absolute; bottom: 10px; left: -130px; animation: andar linear infinite; }\n    @keyframes andar { from { left: -130px; } to { left: 100%; } }\n  `,\n})\nexport class FilaGatinhos {\n  /** Pelagem da mamãe gata. */\n  readonly pelagemMae = input<NomePelagem>('rajado');\n  /** Quantos filhotes seguem a mamãe (cada um com uma pelagem). */\n  readonly filhotes = input(3);\n  /** Velocidade da fila, em pixels por segundo. */\n  readonly velocidade = input(45);\n  /** Largura da mamãe em pixels (os filhotes têm metade). */\n  readonly tamanho = input(110);\n\n  private readonly host = inject(ElementRef).nativeElement as HTMLElement;\n  private readonly largura = signal(400);\n  protected readonly duracao = computed(() => (this.largura() + 130 + this.filhotes() * 70) / this.velocidade());\n\n  /** Mamãe + filhotes. Os filhotes dão passinhos mais rápidos (pernas curtas!). */\n  protected readonly gatos = computed(() => {\n    const segundosPorPx = 1 / this.velocidade();\n    const mae = { pelagem: this.pelagemMae(), tamanho: this.tamanho(), atraso: 0 };\n    const pequenos = Array.from({ length: this.filhotes() }, (_, i) => ({\n      pelagem: NOMES_PELAGENS[(i + 1) % NOMES_PELAGENS.length],\n      tamanho: this.tamanho() * 0.5,\n      atraso: (this.tamanho() * 0.9 + i * this.tamanho() * 0.6) * segundosPorPx,\n    }));\n    return [mae, ...pequenos].map((g) => ({ ...g, ritmo: ritmoDasPatas(this.velocidade(), g.tamanho) }));\n  });\n\n  constructor() {\n    afterNextRender(() => this.largura.set(this.host.clientWidth || 400));\n  }\n}\n",
    "parametros": [
      {
        "nome": "pelagemMae",
        "tipo": "NomePelagem",
        "padrao": "'rajado'",
        "descricao": "Pelagem da mamãe gata."
      },
      {
        "nome": "filhotes",
        "tipo": "number",
        "padrao": "3",
        "descricao": "Quantos filhotes seguem a mamãe (cada um com uma pelagem)."
      },
      {
        "nome": "velocidade",
        "tipo": "number",
        "padrao": "45",
        "descricao": "Velocidade da fila, em pixels por segundo."
      },
      {
        "nome": "tamanho",
        "tipo": "number",
        "padrao": "110",
        "descricao": "Largura da mamãe em pixels (os filhotes têm metade)."
      }
    ]
  },
  "gato-acenando.ts": {
    "pasta": "src/app/gatinhos",
    "fonte": "import { Component, input } from '@angular/core';\nimport { GatoFrente } from '../compartilhado/gato-frente';\nimport { NomePelagem } from '../compartilhado/cores';\n\n/**\n * 👋 Gatinho acenando com a patinha e um balão de fala.\n *\n * Usa a pose `bracos=\"aceno\"` do `app-gato-frente`.\n */\n@Component({\n  selector: 'app-gato-acenando',\n  imports: [GatoFrente],\n  template: `\n    <div class=\"balao\">{{ mensagem() }}</div>\n    <app-gato-frente [pelagem]=\"pelagem()\" [cor]=\"cor()\" [tamanho]=\"tamanho()\" bracos=\"aceno\" [velocidade]=\"velocidade()\" />\n  `,\n  styles: `\n    :host { display: flex; align-items: center; justify-content: center; gap: 4px; width: 100%; height: 100%; }\n    .balao {\n      position: relative; padding: 8px 14px; border-radius: 16px; background: #fff; border: 2px solid #3b2a2a;\n      font-weight: 700; animation: flutuar 2s ease-in-out infinite;\n    }\n    .balao::after {\n      content: ''; position: absolute; right: -10px; top: 50%; border: 6px solid transparent; border-left: 8px solid #3b2a2a;\n      transform: translateY(-50%);\n    }\n    @keyframes flutuar { 0%, 100% { transform: translateY(0); } 50% { transform: translateY(-5px); } }\n  `,\n})\nexport class GatoAcenando {\n  /** Texto do balão de fala. */\n  readonly mensagem = input('Oiê!');\n  /** Pelagem: `preto`, `branco`, `frajola`, `rajado` ou `laranja`. */\n  readonly pelagem = input<NomePelagem>('branco');\n  /** Cor personalizada do pelo (vazio = usa a cor da pelagem). */\n  readonly cor = input('');\n  /** Largura do gatinho em pixels. */\n  readonly tamanho = input(90);\n  /** Velocidade do aceno (1 = normal). */\n  readonly velocidade = input(1);\n}\n",
    "parametros": [
      {
        "nome": "mensagem",
        "tipo": "string",
        "padrao": "'Oiê!'",
        "descricao": "Texto do balão de fala."
      },
      {
        "nome": "pelagem",
        "tipo": "NomePelagem",
        "padrao": "'branco'",
        "descricao": "Pelagem: `preto`, `branco`, `frajola`, `rajado` ou `laranja`."
      },
      {
        "nome": "cor",
        "tipo": "string",
        "padrao": "''",
        "descricao": "Cor personalizada do pelo (vazio = usa a cor da pelagem)."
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
    "fonte": "import { Component, input } from '@angular/core';\nimport { GatoFrente } from '../compartilhado/gato-frente';\nimport { NomePelagem } from '../compartilhado/cores';\n\n/**\n * 🍞 Gatinho \"amassando pãozinho\" numa almofada: as patinhas da frente\n * sobem e descem alternadas, e a almofada afunda a cada apertão.\n *\n * Toda a mágica das patinhas está no input `amassar` do `app-gato-frente`.\n */\n@Component({\n  selector: 'app-gato-amassando',\n  imports: [GatoFrente],\n  template: `\n    <div class=\"cena\" [style.--ritmo]=\"0.8 / velocidade() + 's'\">\n      <app-gato-frente [pelagem]=\"pelagem()\" [cor]=\"cor()\" [tamanho]=\"tamanho()\" [amassar]=\"true\" [velocidade]=\"velocidade()\" [olharY]=\"0.4\" />\n      <div class=\"almofada\"></div>\n    </div>\n  `,\n  styles: `\n    :host { display: flex; align-items: flex-end; justify-content: center; width: 100%; height: 100%; padding-bottom: 10px; box-sizing: border-box; }\n    .cena { display: flex; flex-direction: column; align-items: center; }\n    .almofada {\n      width: 150px; height: 26px; margin-top: -14px; border-radius: 50%;\n      background: radial-gradient(circle at 50% 40%, #ffb4c6, #e5738f);\n      animation: afundar calc(var(--ritmo) / 2) ease-in-out infinite;\n    }\n    @keyframes afundar { 0%, 100% { transform: scaleY(1); } 50% { transform: scaleY(.85); } }\n  `,\n})\nexport class GatoAmassando {\n  /** Pelagem: `preto`, `branco`, `frajola`, `rajado` ou `laranja`. */\n  readonly pelagem = input<NomePelagem>('laranja');\n  /** Cor personalizada do pelo (vazio = usa a cor da pelagem). */\n  readonly cor = input('');\n  /** Largura do gatinho em pixels. */\n  readonly tamanho = input(90);\n  /** Velocidade das patinhas (1 = normal, 2 = o dobro). */\n  readonly velocidade = input(1);\n}\n",
    "parametros": [
      {
        "nome": "pelagem",
        "tipo": "NomePelagem",
        "padrao": "'laranja'",
        "descricao": "Pelagem: `preto`, `branco`, `frajola`, `rajado` ou `laranja`."
      },
      {
        "nome": "cor",
        "tipo": "string",
        "padrao": "''",
        "descricao": "Cor personalizada do pelo (vazio = usa a cor da pelagem)."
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
    "fonte": "import { Component, DestroyRef, ElementRef, computed, inject, input, signal, viewChildren } from '@angular/core';\nimport { GatoPerfil, marchaPara, ritmoDasPatas } from '../compartilhado/gato-perfil';\nimport { NomePelagem } from '../compartilhado/cores';\n\n/**\n * 💥 Gatinho atrapalhado que corre até um botão ALEATÓRIO, dá uma\n * cabeçada nele (o botão treme) e parte para o próximo.\n *\n * Ciclo:\n * 1. Sorteia um botão diferente do atual.\n * 2. Calcula a posição ao lado do botão e manda o gato para lá\n *    (uma `transition` de CSS faz a corrida; a duração depende da distância).\n * 3. Ao chegar, marca o botão como \"batido\" por um instante e repete.\n *\n * Clicar num botão também chama o gatinho até ele.\n */\n@Component({\n  selector: 'app-gato-bate-botoes',\n  imports: [GatoPerfil],\n  template: `\n    <div class=\"grade\">\n      @for (rotulo of rotulos(); track $index) {\n        <button #botao type=\"button\" [class.batido]=\"batido() === $index\" (click)=\"irPara($index)\">{{ rotulo }}</button>\n      }\n    </div>\n    <div\n      class=\"gato\"\n      [style.transition-duration.s]=\"duracaoCorrida()\"\n      [style.transform]=\"'translate(' + x() + 'px,' + y() + 'px) scaleX(' + (esquerda() ? -1 : 1) + ')'\"\n    >\n      <app-gato-perfil [pelagem]=\"pelagem()\" [cor]=\"cor()\" [tamanho]=\"tamanho()\" [andando]=\"correndo()\" [marcha]=\"marcha()\" [velocidade]=\"ritmo()\" />\n    </div>\n  `,\n  styles: `\n    :host { display: block; position: relative; width: 100%; height: 100%; overflow: hidden; }\n    .grade { display: grid; grid-template-columns: repeat(3, 1fr); gap: 22px 40px; padding: 26px 40px; }\n    button {\n      padding: 8px 4px; border: none; border-radius: 8px; background: #8ecae6; color: #023047; font: 600 13px inherit;\n      box-shadow: 0 3px 0 #5fa8c9; cursor: pointer;\n    }\n    button.batido { animation: tremer .45s; background: #ffb703; }\n    .gato { position: absolute; left: 0; top: 0; transition-property: transform; transition-timing-function: ease-in-out; pointer-events: none; z-index: 1; }\n    @keyframes tremer {\n      0%, 100% { transform: translate(0) rotate(0); }\n      20% { transform: translate(-4px, -2px) rotate(-6deg); }\n      40% { transform: translate(4px, 1px) rotate(5deg); }\n      60% { transform: translate(-3px, 0) rotate(-3deg); }\n      80% { transform: translate(2px, -1px) rotate(2deg); }\n    }\n  `,\n})\nexport class GatoBateBotoes {\n  /** Textos dos botões (a quantidade de botões vem daqui). */\n  readonly rotulos = input(['Miau', 'Ração', 'Soneca', 'Novelo', 'Petisco', 'Caixa']);\n  /** Pelagem: `preto`, `branco`, `frajola`, `rajado` ou `laranja`. */\n  readonly pelagem = input<NomePelagem>('laranja');\n  /** Cor personalizada do pelo (vazio = usa a cor da pelagem). */\n  readonly cor = input('');\n  /** Largura do gatinho em pixels. */\n  readonly tamanho = input(50);\n  /** Velocidade de corrida em pixels por segundo. */\n  readonly velocidade = input(260);\n  /** Milissegundos de \"tontura\" depois de cada batida, antes de correr de novo. */\n  readonly pausa = input(500);\n\n  /** Marcha natural para a velocidade (anda, trota ou galopa) e ritmo das patas, para não \"patinar\". */\n  protected readonly marcha = computed(() => marchaPara(this.velocidade(), this.tamanho()));\n  protected readonly ritmo = computed(() => ritmoDasPatas(this.velocidade(), this.tamanho(), this.marcha()));\n\n  private readonly host = inject(ElementRef).nativeElement as HTMLElement;\n  private readonly botoes = viewChildren<ElementRef<HTMLButtonElement>>('botao');\n  private timer?: ReturnType<typeof setTimeout>;\n  private atual = -1;\n\n  protected readonly x = signal(0);\n  protected readonly y = signal(150);\n  protected readonly esquerda = signal(false);\n  protected readonly correndo = signal(false);\n  protected readonly batido = signal(-1);\n  protected readonly duracaoCorrida = signal(0);\n  protected readonly totalBotoes = computed(() => this.rotulos().length);\n\n  constructor() {\n    this.timer = setTimeout(() => this.proximoBotao(), 600);\n    inject(DestroyRef).onDestroy(() => clearTimeout(this.timer));\n  }\n\n  /** Sorteia um botão diferente do atual. */\n  private proximoBotao(): void {\n    let sorteado = this.atual;\n    while (sorteado === this.atual && this.totalBotoes() > 1) {\n      sorteado = Math.floor(Math.random() * this.totalBotoes());\n    }\n    this.irPara(sorteado);\n  }\n\n  /** Manda o gato até o botão `indice` e agenda a batida. */\n  protected irPara(indice: number): void {\n    const botao = this.botoes()[indice]?.nativeElement;\n    if (!botao) return;\n    clearTimeout(this.timer);\n    this.atual = indice;\n\n    // Posição do botão relativa à caixa\n    const caixa = this.host.getBoundingClientRect();\n    const r = botao.getBoundingClientRect();\n    const meioY = r.top - caixa.top + r.height / 2 - this.tamanho() * 0.45;\n\n    // Vem pela esquerda se o gato está à esquerda do botão; senão, pela direita\n    const vemDaEsquerda = this.x() + this.tamanho() / 2 < r.left - caixa.left + r.width / 2;\n    const destinoX = vemDaEsquerda ? r.left - caixa.left - this.tamanho() + 6 : r.right - caixa.left - 6;\n\n    const distancia = Math.hypot(destinoX - this.x(), meioY - this.y());\n    const segundos = Math.max(distancia / this.velocidade(), 0.2);\n\n    this.esquerda.set(!vemDaEsquerda);\n    this.duracaoCorrida.set(segundos);\n    this.correndo.set(true);\n    this.x.set(destinoX);\n    this.y.set(meioY);\n\n    // Chegou: BUM! O botão treme, o gato descansa e vai para o próximo\n    this.timer = setTimeout(() => {\n      this.correndo.set(false);\n      this.batido.set(indice);\n      this.timer = setTimeout(() => {\n        this.batido.set(-1);\n        this.proximoBotao();\n      }, this.pausa());\n    }, segundos * 1000);\n  }\n}\n",
    "parametros": [
      {
        "nome": "rotulos",
        "tipo": "string[]",
        "padrao": "['Miau', 'Ração', 'Soneca', 'Novelo', 'Petisco', 'Caixa']",
        "descricao": "Textos dos botões (a quantidade de botões vem daqui)."
      },
      {
        "nome": "pelagem",
        "tipo": "NomePelagem",
        "padrao": "'laranja'",
        "descricao": "Pelagem: `preto`, `branco`, `frajola`, `rajado` ou `laranja`."
      },
      {
        "nome": "cor",
        "tipo": "string",
        "padrao": "''",
        "descricao": "Cor personalizada do pelo (vazio = usa a cor da pelagem)."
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
  "gato-bocejando.ts": {
    "pasta": "src/app/gatinhos",
    "fonte": "import { Component, input } from '@angular/core';\nimport { GatoFrente } from '../compartilhado/gato-frente';\nimport { NomePelagem } from '../compartilhado/cores';\n\n/**\n * 🥱 Gatinho com sono: boceja de tempos em tempos, pisca devagar\n * e mexe as orelhinhas.\n */\n@Component({\n  selector: 'app-gato-bocejando',\n  imports: [GatoFrente],\n  template: `<app-gato-frente [pelagem]=\"pelagem()\" [cor]=\"cor()\" [tamanho]=\"tamanho()\" [bocejar]=\"true\" [mexerOrelhas]=\"true\" [pupilaAberta]=\"0.2\" />`,\n  styles: `:host { display: flex; align-items: flex-end; justify-content: center; width: 100%; height: 100%; padding-bottom: 8px; box-sizing: border-box; }`,\n})\nexport class GatoBocejando {\n  /** Pelagem: `preto`, `branco`, `frajola`, `rajado` ou `laranja`. */\n  readonly pelagem = input<NomePelagem>('laranja');\n  /** Cor personalizada do pelo (vazio = usa a cor da pelagem). */\n  readonly cor = input('');\n  /** Largura do gatinho em pixels. */\n  readonly tamanho = input(84);\n}\n",
    "parametros": [
      {
        "nome": "pelagem",
        "tipo": "NomePelagem",
        "padrao": "'laranja'",
        "descricao": "Pelagem: `preto`, `branco`, `frajola`, `rajado` ou `laranja`."
      },
      {
        "nome": "cor",
        "tipo": "string",
        "padrao": "''",
        "descricao": "Cor personalizada do pelo (vazio = usa a cor da pelagem)."
      },
      {
        "nome": "tamanho",
        "tipo": "number",
        "padrao": "84",
        "descricao": "Largura do gatinho em pixels."
      }
    ]
  },
  "gato-borboleta.ts": {
    "pasta": "src/app/gatinhos",
    "fonte": "import { Component, ElementRef, inject, input, signal } from '@angular/core';\nimport { GatoFrente } from '../compartilhado/gato-frente';\nimport { NomePelagem } from '../compartilhado/cores';\nimport { criarLoop } from '../compartilhado/animacao';\n\n/**\n * 🦋 Gatinho hipnotizado por uma borboleta: ela voa em \"oito\"\n * (curva de Lissajous) e as pupilas — bem abertas, modo caçador! —\n * seguem cada movimento.\n */\n@Component({\n  selector: 'app-gato-borboleta',\n  imports: [GatoFrente],\n  template: `\n    <span class=\"borboleta\" [style.transform]=\"'translate(' + bx() + 'px,' + by() + 'px)'\">🦋</span>\n    <div class=\"gato\">\n      <app-gato-frente [pelagem]=\"pelagem()\" [cor]=\"cor()\" [tamanho]=\"tamanho()\" [olharX]=\"olharX()\" [olharY]=\"olharY()\"\n                       [pupilaAberta]=\"1\" [mexerOrelhas]=\"true\" />\n    </div>\n  `,\n  styles: `\n    :host { display: block; position: relative; width: 100%; height: 100%; overflow: hidden; }\n    .borboleta { position: absolute; left: 0; top: 0; font-size: 22px; animation: bater .25s ease-in-out infinite alternate; }\n    .gato { position: absolute; left: 50%; bottom: 6px; transform: translateX(-50%); }\n    @keyframes bater { to { scale: .7 1; } }\n  `,\n})\nexport class GatoBorboleta {\n  /** Pelagem: `preto`, `branco`, `frajola`, `rajado` ou `laranja`. */\n  readonly pelagem = input<NomePelagem>('branco');\n  /** Cor personalizada do pelo (vazio = usa a cor da pelagem). */\n  readonly cor = input('');\n  /** Largura do gatinho em pixels. */\n  readonly tamanho = input(80);\n  /** Velocidade do voo (1 = normal). */\n  readonly velocidade = input(1);\n\n  private readonly host = inject(ElementRef).nativeElement as HTMLElement;\n  private t = 0;\n  protected readonly bx = signal(0);\n  protected readonly by = signal(0);\n  protected readonly olharX = signal(0);\n  protected readonly olharY = signal(0);\n\n  constructor() {\n    criarLoop((dt) => {\n      this.t += dt * this.velocidade();\n      const w = this.host.clientWidth;\n      const h = this.host.clientHeight;\n      // Curva em \"oito\": x usa seno de t, y usa seno de 2t\n      const x = w / 2 + Math.sin(this.t * 0.9) * (w * 0.38) - 11;\n      const y = h * 0.3 + Math.sin(this.t * 1.8) * (h * 0.2);\n      this.bx.set(x);\n      this.by.set(y);\n      // Olhos do gato apontam para a borboleta (centro dos olhos ≈ 75% da altura)\n      this.olharX.set((x + 11 - w / 2) / (w * 0.38));\n      this.olharY.set(Math.max(-1, (y - (h - this.tamanho() * 0.9)) / 60));\n    });\n  }\n}\n",
    "parametros": [
      {
        "nome": "pelagem",
        "tipo": "NomePelagem",
        "padrao": "'branco'",
        "descricao": "Pelagem: `preto`, `branco`, `frajola`, `rajado` ou `laranja`."
      },
      {
        "nome": "cor",
        "tipo": "string",
        "padrao": "''",
        "descricao": "Cor personalizada do pelo (vazio = usa a cor da pelagem)."
      },
      {
        "nome": "tamanho",
        "tipo": "number",
        "padrao": "80",
        "descricao": "Largura do gatinho em pixels."
      },
      {
        "nome": "velocidade",
        "tipo": "number",
        "padrao": "1",
        "descricao": "Velocidade do voo (1 = normal)."
      }
    ]
  },
  "gato-cacando.ts": {
    "pasta": "src/app/gatinhos",
    "fonte": "import { Component, ElementRef, inject, input, signal } from '@angular/core';\nimport { GatoPerfil, PosePerfil, ritmoDasPatas } from '../compartilhado/gato-perfil';\nimport { NomePelagem } from '../compartilhado/cores';\nimport { criarLoop } from '../compartilhado/animacao';\n\n/** Etapas da caçada, em ordem. */\ntype Etapa = 'espreitar' | 'rebolar' | 'bote' | 'voltar';\n\n/**\n * 🐭 Gatinho caçando um ratinho de brinquedo:\n * 1. fica agachado, barriga no chão, espreitando;\n * 2. rebola o bumbum (preparando o pulo!);\n * 3. dá o bote: impulso, voo e pouso com as patas da frente (input `pulo`);\n * 4. vira e volta andando para o lugar, e recomeça.\n */\n@Component({\n  selector: 'app-gato-cacando',\n  imports: [GatoPerfil],\n  template: `\n    <div class=\"gato\" [class.rebolando]=\"etapa() === 'rebolar'\"\n         [style.transform]=\"'translateX(' + x() + 'px) scaleX(' + (etapa() === 'voltar' ? -1 : 1) + ')'\">\n      <app-gato-perfil [pelagem]=\"pelagem()\" [cor]=\"cor()\" [tamanho]=\"tamanho()\" [pose]=\"pose()\"\n                       [pulo]=\"pulo()\" [alturaPulo]=\"35\" [andando]=\"etapa() === 'voltar'\" [velocidade]=\"ritmo\" />\n    </div>\n    <span class=\"ratinho\" [class.pego]=\"etapa() === 'bote' && pulo() > 0.75\">🐭</span>\n  `,\n  styles: `\n    :host { display: block; position: relative; width: 100%; height: 100%; overflow: hidden; }\n    .gato { position: absolute; left: 0; bottom: 6px; }\n    .gato.rebolando app-gato-perfil { display: inline-block; animation: rebolar .14s ease-in-out infinite alternate; transform-origin: 30% 100%; }\n    .ratinho { position: absolute; right: 30px; bottom: 8px; font-size: 22px; transition: transform .25s; }\n    .ratinho.pego { transform: translateY(-26px) rotate(30deg); }\n    @keyframes rebolar { from { transform: rotate(-1.2deg); } to { transform: rotate(1.2deg); } }\n  `,\n})\nexport class GatoCacando {\n  /** Pelagem: `preto`, `branco`, `frajola`, `rajado` ou `laranja`. */\n  readonly pelagem = input<NomePelagem>('preto');\n  /** Cor personalizada do pelo (vazio = usa a cor da pelagem). */\n  readonly cor = input('');\n  /** Largura do gatinho em pixels. */\n  readonly tamanho = input(110);\n\n  private readonly host = inject(ElementRef).nativeElement as HTMLElement;\n  protected readonly etapa = signal<Etapa>('espreitar');\n  protected readonly pose = signal<PosePerfil>('agachado');\n  protected readonly pulo = signal(-1);\n  protected readonly x = signal(20);\n  protected ritmo = 1;\n\n  constructor() {\n    let tempoNaEtapa = 0;\n    const inicioX = 20;\n    criarLoop((dt) => {\n      tempoNaEtapa += dt;\n      const T = this.tamanho();\n      // O bote termina com o nariz em cima do ratinho\n      const distanciaBote = Math.max(this.host.clientWidth - 30 - inicioX - T * 1.05, 40);\n      const trocar = (proxima: Etapa) => { this.etapa.set(proxima); tempoNaEtapa = 0; };\n\n      switch (this.etapa()) {\n        case 'espreitar':\n          this.pose.set('agachado');\n          if (tempoNaEtapa > 1.4) trocar('rebolar');\n          break;\n        case 'rebolar':\n          if (tempoNaEtapa > 1.1) { trocar('bote'); this.pulo.set(0.22); }\n          break;\n        case 'bote': {\n          // pulo de 0,22 (já agachado) até 1, em 0,9 s; avança só durante o voo\n          const antes = this.pulo();\n          const depois = Math.min(1, antes + dt / 0.9);\n          const voo = (p: number) => Math.min(Math.max((p - 0.42) / 0.36, 0), 1);\n          this.x.set(this.x() + (voo(depois) - voo(antes)) * distanciaBote);\n          this.pulo.set(depois);\n          if (depois >= 1 && tempoNaEtapa > 1.4) { this.pulo.set(-1); this.pose.set('em-pe'); trocar('voltar'); }\n          break;\n        }\n        case 'voltar': {\n          // vira (scaleX -1) e anda de volta até o ponto de partida\n          const v = 70;\n          this.ritmo = ritmoDasPatas(v, T);\n          this.x.set(Math.max(inicioX, this.x() - v * dt));\n          if (this.x() <= inicioX) { this.pose.set('agachado'); trocar('espreitar'); }\n          break;\n        }\n      }\n    });\n  }\n}\n",
    "parametros": [
      {
        "nome": "pelagem",
        "tipo": "NomePelagem",
        "padrao": "'preto'",
        "descricao": "Pelagem: `preto`, `branco`, `frajola`, `rajado` ou `laranja`."
      },
      {
        "nome": "cor",
        "tipo": "string",
        "padrao": "''",
        "descricao": "Cor personalizada do pelo (vazio = usa a cor da pelagem)."
      },
      {
        "nome": "tamanho",
        "tipo": "number",
        "padrao": "110",
        "descricao": "Largura do gatinho em pixels."
      }
    ]
  },
  "gato-caixa-papelao.ts": {
    "pasta": "src/app/gatinhos",
    "fonte": "import { Component, input, signal } from '@angular/core';\nimport { GatoFrente } from '../compartilhado/gato-frente';\nimport { NomePelagem } from '../compartilhado/cores';\n\n/**\n * 📦 Gatinho escondido numa caixa de papelão.\n *\n * Passe o mouse para ele espiar; clique para ele pular para fora\n * (clique de novo para ele voltar). As abas da caixa abrem junto.\n */\n@Component({\n  selector: 'app-gato-caixa-papelao',\n  imports: [GatoFrente],\n  host: { '(click)': 'fora.set(!fora())' },\n  template: `\n    <div class=\"caixa\" [class.fora]=\"fora()\">\n      <!-- Janela com overflow: hidden; corta o gato na altura do fundo da caixa -->\n      <div class=\"janela\">\n        <div class=\"gato\">\n          <app-gato-frente [pelagem]=\"pelagem()\" [cor]=\"cor()\" [tamanho]=\"tamanho()\" [bracos]=\"fora() ? 'aceno' : 'baixo'\" />\n        </div>\n      </div>\n      <div class=\"aba esq\"></div>\n      <div class=\"aba dir\"></div>\n      <div class=\"frente\">{{ etiqueta() }}</div>\n    </div>\n  `,\n  styles: `\n    :host { display: flex; align-items: flex-end; justify-content: center; width: 100%; height: 100%; padding-bottom: 10px; box-sizing: border-box; cursor: pointer; user-select: none; }\n    .caixa { position: relative; width: 130px; height: 80px; }\n    .frente {\n      position: absolute; inset: 0; z-index: 2; background: #c8a27a; border: 2px solid #8b6a47; border-radius: 4px;\n      display: flex; align-items: center; justify-content: center; font: 700 12px monospace; color: #6b4f33;\n    }\n    .aba { position: absolute; top: 0; width: 65px; height: 22px; background: #b88f66; border: 2px solid #8b6a47; z-index: 3; transition: transform .3s; }\n    .aba.esq { left: 0; transform-origin: 0 0; }\n    .aba.dir { right: 0; transform-origin: 100% 0; }\n    /* O gato fica dentro da caixa (atrás da frente), cortado pela janela */\n    .janela { position: absolute; left: -20px; right: -20px; bottom: 0; height: 240px; overflow: hidden; z-index: 1; pointer-events: none; }\n    .gato { position: absolute; left: 50%; bottom: 0; transform: translate(-50%, 45%); transition: transform .4s cubic-bezier(.34, 1.56, .64, 1); }\n    :host(:hover) .gato { transform: translate(-50%, -18%); }\n    :host(:hover) .aba.esq { transform: rotate(-120deg); }\n    :host(:hover) .aba.dir { transform: rotate(120deg); }\n    .fora .gato { transform: translate(-50%, -55%) !important; }\n    .fora .aba.esq { transform: rotate(-160deg); }\n    .fora .aba.dir { transform: rotate(160deg); }\n  `,\n})\nexport class GatoCaixaPapelao {\n  /** Pelagem: `preto`, `branco`, `frajola`, `rajado` ou `laranja`. */\n  readonly pelagem = input<NomePelagem>('frajola');\n  /** Cor personalizada do pelo (vazio = usa a cor da pelagem). */\n  readonly cor = input('');\n  /** Largura do gatinho em pixels. */\n  readonly tamanho = input(80);\n  /** Texto escrito na caixa. */\n  readonly etiqueta = input('FRÁGIL • MIAU');\n\n  /** `true` quando o gato pulou para fora da caixa. */\n  protected readonly fora = signal(false);\n}\n",
    "parametros": [
      {
        "nome": "pelagem",
        "tipo": "NomePelagem",
        "padrao": "'frajola'",
        "descricao": "Pelagem: `preto`, `branco`, `frajola`, `rajado` ou `laranja`."
      },
      {
        "nome": "cor",
        "tipo": "string",
        "padrao": "''",
        "descricao": "Cor personalizada do pelo (vazio = usa a cor da pelagem)."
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
    "fonte": "import { Component, computed, ElementRef, inject, input, signal } from '@angular/core';\nimport { GatoPerfil, marchaPara, ritmoDasPatas } from '../compartilhado/gato-perfil';\nimport { criarLoop } from '../compartilhado/animacao';\nimport { NomePelagem } from '../compartilhado/cores';\n\n/**\n * 🔄 Gatinho correndo em volta das BORDAS — da caixa ou da página inteira.\n *\n * O perímetro é tratado como uma \"pista\" de comprimento\n * 2 × (largura + altura). A variável `percorrido` diz quantos pixels\n * o gato já andou; a partir dela descobrimos em qual lado ele está,\n * a posição (x, y) e o giro (0°, 90°, 180°, 270°).\n */\n@Component({\n  selector: 'app-gato-contorno',\n  imports: [GatoPerfil],\n  template: `\n    <div class=\"gato\" [class.fixo]=\"pagina()\" [style.transform]=\"transformacao()\">\n      <app-gato-perfil [pelagem]=\"pelagem()\" [cor]=\"cor()\" [tamanho]=\"tamanho()\" [andando]=\"true\" [marcha]=\"marcha()\" [velocidade]=\"ritmo()\" />\n    </div>\n  `,\n  styles: `\n    :host { display: block; position: relative; width: 100%; height: 100%; }\n    .gato { position: absolute; left: 0; top: 0; pointer-events: none; transform-origin: 0 0; }\n    .gato.fixo { position: fixed; z-index: 1000; }\n  `,\n})\nexport class GatoContorno {\n  /** Pelagem: `preto`, `branco`, `frajola`, `rajado` ou `laranja`. */\n  readonly pelagem = input<NomePelagem>('laranja');\n  /** Cor personalizada do pelo (vazio = usa a cor da pelagem). */\n  readonly cor = input('');\n  /** Largura do gatinho em pixels. */\n  readonly tamanho = input(50);\n  /** Velocidade em pixels por segundo. */\n  readonly velocidade = input(180);\n  /** `false` = corre na borda da caixa; `true` = corre na borda da janela do navegador. */\n  readonly pagina = input(false);\n\n  /** Marcha natural para a velocidade (anda, trota ou galopa) e ritmo das patas, para não \"patinar\". */\n  protected readonly marcha = computed(() => marchaPara(this.velocidade(), this.tamanho()));\n  protected readonly ritmo = computed(() => ritmoDasPatas(this.velocidade(), this.tamanho(), this.marcha()));\n\n  private readonly host = inject(ElementRef).nativeElement as HTMLElement;\n  private percorrido = 0;\n  protected readonly transformacao = signal('');\n\n  constructor() {\n    criarLoop((dt) => {\n      // Tamanho da \"pista\": a caixa ou a janela\n      const largura = this.pagina() ? document.documentElement.clientWidth : this.host.clientWidth;\n      const altura = this.pagina() ? innerHeight : this.host.clientHeight;\n      const T = this.tamanho(); // comprimento do gato\n      const H = T * 0.68; // altura do gato\n      // Comprimento útil de cada lado (descontando o próprio gato)\n      const Lh = largura - T;\n      const Lv = altura - T;\n      const perimetro = 2 * (Lh + Lv);\n      if (Lh <= 0 || Lv <= 0) return; // área pequena demais (ou invisível)\n\n      this.percorrido = (this.percorrido + this.velocidade() * dt) % perimetro;\n      let e = this.percorrido;\n\n      // O giro é aplicado a partir do canto superior esquerdo do gato\n      let x: number, y: number, giro: number;\n      if (e < Lh) {\n        [x, y, giro] = [e, altura - H, 0]; // chão: indo para a direita\n      } else if ((e -= Lh) < Lv) {\n        [x, y, giro] = [largura - H, altura - e, -90]; // parede direita: subindo\n      } else if ((e -= Lv) < Lh) {\n        [x, y, giro] = [largura - e, H, 180]; // teto: de ponta-cabeça, indo para a esquerda\n      } else {\n        e -= Lh;\n        [x, y, giro] = [H, e, 90]; // parede esquerda: descendo\n      }\n      this.transformacao.set(`translate(${x}px, ${y}px) rotate(${giro}deg)`);\n    });\n  }\n}\n",
    "parametros": [
      {
        "nome": "pelagem",
        "tipo": "NomePelagem",
        "padrao": "'laranja'",
        "descricao": "Pelagem: `preto`, `branco`, `frajola`, `rajado` ou `laranja`."
      },
      {
        "nome": "cor",
        "tipo": "string",
        "padrao": "''",
        "descricao": "Cor personalizada do pelo (vazio = usa a cor da pelagem)."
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
    "fonte": "import { Component, ElementRef, afterNextRender, computed, inject, input, signal } from '@angular/core';\nimport { GatoPerfil, Marcha, ritmoDasPatas } from '../compartilhado/gato-perfil';\nimport { NomePelagem } from '../compartilhado/cores';\n\n/**\n * 🚶 Gatinho atravessando a caixa de um lado ao outro, sem parar.\n *\n * - A travessia é feita só com CSS (`@keyframes`).\n * - A duração é calculada a partir da largura da caixa e da `velocidade`\n *   (px/s), e o ritmo das patas é ajustado com `ritmoDasPatas()` para que\n *   as patinhas acompanhem o chão sem \"patinar\".\n */\n@Component({\n  selector: 'app-gato-correndo',\n  imports: [GatoPerfil],\n  template: `\n    <div\n      class=\"pista\"\n      [class.esquerda]=\"direcao() === 'esquerda'\"\n      [style.--duracao]=\"duracao() + 's'\"\n      [style.--tamanho]=\"tamanho() + 'px'\"\n    >\n      <app-gato-perfil\n        [pelagem]=\"pelagem()\" [cor]=\"cor()\" [tamanho]=\"tamanho()\"\n        [andando]=\"true\" [marcha]=\"marcha()\" [velocidade]=\"ritmo()\"\n      />\n    </div>\n  `,\n  styles: `\n    :host { display: block; width: 100%; height: 100%; position: relative; overflow: hidden; }\n    .pista { position: absolute; bottom: 8px; animation: atravessar var(--duracao) linear infinite; }\n    /* Indo para a esquerda: espelha o desenho e inverte a animação */\n    .pista.esquerda { animation-direction: reverse; }\n    .pista.esquerda app-gato-perfil { transform: scaleX(-1); }\n    @keyframes atravessar {\n      from { left: calc(var(--tamanho) * -1); }\n      to { left: 100%; }\n    }\n  `,\n})\nexport class GatoCorrendo {\n  /** Pelagem: `preto`, `branco`, `frajola`, `rajado` ou `laranja`. */\n  readonly pelagem = input<NomePelagem>('laranja');\n  /** Cor personalizada do pelo (vazio = usa a cor da pelagem). */\n  readonly cor = input('');\n  /** Velocidade em pixels por segundo. */\n  readonly velocidade = input(60);\n  /** Tipo de passada: `andar` (calmo) ou `trote` (apressado). */\n  readonly marcha = input<Marcha>('andar');\n  /** Largura do gatinho em pixels. */\n  readonly tamanho = input(110);\n  /** Sentido da caminhada. */\n  readonly direcao = input<'direita' | 'esquerda'>('direita');\n\n  private readonly host = inject(ElementRef).nativeElement as HTMLElement;\n  /** Largura da caixa, medida depois que ela aparece na tela. */\n  private readonly largura = signal(400);\n\n  protected readonly duracao = computed(() => (this.largura() + this.tamanho()) / this.velocidade());\n  protected readonly ritmo = computed(() => ritmoDasPatas(this.velocidade(), this.tamanho(), this.marcha()));\n\n  constructor() {\n    afterNextRender(() => this.largura.set(this.host.clientWidth || 400));\n  }\n}\n",
    "parametros": [
      {
        "nome": "pelagem",
        "tipo": "NomePelagem",
        "padrao": "'laranja'",
        "descricao": "Pelagem: `preto`, `branco`, `frajola`, `rajado` ou `laranja`."
      },
      {
        "nome": "cor",
        "tipo": "string",
        "padrao": "''",
        "descricao": "Cor personalizada do pelo (vazio = usa a cor da pelagem)."
      },
      {
        "nome": "velocidade",
        "tipo": "number",
        "padrao": "60",
        "descricao": "Velocidade em pixels por segundo."
      },
      {
        "nome": "marcha",
        "tipo": "Marcha",
        "padrao": "'andar'",
        "descricao": "Tipo de passada: `andar` (calmo) ou `trote` (apressado)."
      },
      {
        "nome": "tamanho",
        "tipo": "number",
        "padrao": "110",
        "descricao": "Largura do gatinho em pixels."
      },
      {
        "nome": "direcao",
        "tipo": "'direita' | 'esquerda'",
        "padrao": "'direita'",
        "descricao": "Sentido da caminhada."
      }
    ]
  },
  "gato-cursor-texto.ts": {
    "pasta": "src/app/gatinhos",
    "fonte": "import { Component, ElementRef, inject, input, signal, viewChild } from '@angular/core';\nimport { GatoPerfil } from '../compartilhado/gato-perfil';\nimport { NomePelagem } from '../compartilhado/cores';\n\n/**\n * ⌨️ Gatinho que segue o CURSOR DO TECLADO (o \"caret\") enquanto você digita.\n *\n * Como funciona:\n * - A área de texto é uma `div` com `contenteditable`.\n * - A cada tecla/clique, pegamos a seleção atual (`getSelection()`),\n *   medimos o retângulo do cursor e posicionamos o gato logo acima dele.\n * - Uma `transition` de CSS faz o gato \"andar\" até a nova posição.\n */\n@Component({\n  selector: 'app-gato-cursor-texto',\n  imports: [GatoPerfil],\n  host: { '(document:selectionchange)': 'seguirCursor()' },\n  template: `\n    <div class=\"gato\" [style.transform]=\"'translate(' + x() + 'px,' + y() + 'px) scaleX(' + (esquerda() ? -1 : 1) + ')'\">\n      <app-gato-perfil [pelagem]=\"pelagem()\" [cor]=\"cor()\" [tamanho]=\"tamanho()\" [andando]=\"andando()\" [velocidade]=\"2\" />\n    </div>\n    <div #editor class=\"editor\" contenteditable=\"true\" spellcheck=\"false\" (input)=\"seguirCursor()\">{{ textoInicial() }}</div>\n  `,\n  styles: `\n    :host { display: block; position: relative; width: 100%; height: 100%; padding: 46px 12px 10px; box-sizing: border-box; }\n    .gato { position: absolute; left: 0; top: 0; transition: transform .35s ease-out; pointer-events: none; z-index: 1; }\n    .editor {\n      height: 100%; overflow: auto; padding: 8px 10px; border-radius: 10px; border: 2px dashed #e0c9b5;\n      background: #fffdf9; font: 16px/1.6 inherit; outline: none; white-space: pre-wrap;\n    }\n    .editor:focus { border-color: #f4a261; }\n  `,\n})\nexport class GatoCursorTexto {\n  /** Pelagem: `preto`, `branco`, `frajola`, `rajado` ou `laranja`. */\n  readonly pelagem = input<NomePelagem>('rajado');\n  /** Cor personalizada do pelo (vazio = usa a cor da pelagem). */\n  readonly cor = input('');\n  /** Largura do gatinho em pixels. */\n  readonly tamanho = input(46);\n  /** Texto que já aparece na área editável. */\n  readonly textoInicial = input('Clique aqui e digite... o gatinho vai atrás do cursor!');\n\n  private readonly host = inject(ElementRef).nativeElement as HTMLElement;\n  private readonly editor = viewChild.required<ElementRef<HTMLElement>>('editor');\n  private paradaTimer?: ReturnType<typeof setTimeout>;\n\n  protected readonly x = signal(12);\n  protected readonly y = signal(10);\n  protected readonly andando = signal(false);\n  protected readonly esquerda = signal(false);\n\n  /** Mede onde está o cursor de texto e manda o gato para lá. */\n  protected seguirCursor(): void {\n    const selecao = getSelection();\n    const editor = this.editor().nativeElement;\n    if (!selecao || selecao.rangeCount === 0 || !editor.contains(selecao.anchorNode)) return;\n\n    // Retângulo do cursor; em linhas vazias ele pode vir vazio, então usamos o editor\n    const faixa = selecao.getRangeAt(0).cloneRange();\n    faixa.collapse(false);\n    const ret = faixa.getClientRects()[0] ?? editor.getBoundingClientRect();\n    const base = this.host.getBoundingClientRect();\n\n    const novoX = ret.left - base.left - this.tamanho() / 2;\n    const novoY = ret.top - base.top - this.tamanho() * 0.68 + 2;\n\n    this.esquerda.set(novoX < this.x());\n    this.x.set(novoX);\n    this.y.set(novoY);\n\n    // Mexe as patinhas enquanto a transição acontece\n    this.andando.set(true);\n    clearTimeout(this.paradaTimer);\n    this.paradaTimer = setTimeout(() => this.andando.set(false), 350);\n  }\n}\n",
    "parametros": [
      {
        "nome": "pelagem",
        "tipo": "NomePelagem",
        "padrao": "'rajado'",
        "descricao": "Pelagem: `preto`, `branco`, `frajola`, `rajado` ou `laranja`."
      },
      {
        "nome": "cor",
        "tipo": "string",
        "padrao": "''",
        "descricao": "Cor personalizada do pelo (vazio = usa a cor da pelagem)."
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
  "gato-derrubando-copo.ts": {
    "pasta": "src/app/gatinhos",
    "fonte": "import { Component, computed, input } from '@angular/core';\nimport { NomePelagem, montarPelagem } from '../compartilhado/cores';\n\n/**\n * 🥛 O clássico: a patinha empurra o copo devagarinho até a beirada…\n * e ele cai! Pata e copo usam a mesma duração para ficarem sincronizados.\n */\n@Component({\n  selector: 'app-gato-derrubando-copo',\n  template: `\n    <div class=\"cena\" [style.--duracao]=\"duracao() + 's'\">\n      <div class=\"mesa\"></div>\n      <div class=\"copo\"><div class=\"leite\"></div></div>\n      <svg class=\"pata\" viewBox=\"0 0 120 40\" aria-hidden=\"true\">\n        <rect x=\"-20\" y=\"10\" width=\"110\" height=\"20\" rx=\"10\" [attr.fill]=\"p().cor\" [attr.stroke]=\"p().contorno\" stroke-width=\"2\" />\n        <ellipse cx=\"96\" cy=\"20\" rx=\"13\" ry=\"11\" [attr.fill]=\"p().padrao === 'frajola' ? p().detalhe : p().cor\" [attr.stroke]=\"p().contorno\" stroke-width=\"2\" />\n        <circle cx=\"104\" cy=\"14\" r=\"2.4\" fill=\"#f7a8b8\" /><circle cx=\"106\" cy=\"21\" r=\"2.4\" fill=\"#f7a8b8\" /><circle cx=\"103\" cy=\"27\" r=\"2.4\" fill=\"#f7a8b8\" />\n      </svg>\n    </div>\n  `,\n  styles: `\n    :host { display: block; position: relative; width: 100%; height: 100%; overflow: hidden; }\n    /* Cena com largura fixa de 300px, centralizada: facilita sincronizar pata e copo */\n    .cena { position: absolute; top: 0; bottom: 0; left: 50%; width: 300px; margin-left: -150px; }\n    .mesa { position: absolute; left: -200px; width: 420px; top: 55%; height: 14px; background: #5b3a8c; border-radius: 0 6px 6px 0; }\n    .copo {\n      position: absolute; top: calc(55% - 42px); left: 150px; width: 28px; height: 42px;\n      border: 3px solid #d9ccf2; border-top: none; border-radius: 0 0 6px 6px; background: #ffffff33;\n      animation: copo var(--duracao) ease-in infinite;\n    }\n    .leite { position: absolute; left: 0; right: 0; bottom: 0; height: 70%; background: #fff; border-radius: 0 0 3px 3px; }\n    .pata { position: absolute; top: calc(55% - 34px); left: -130px; width: 120px; animation: pata var(--duracao) ease-in-out infinite; }\n\n    /* 0-30%: a pata chega no copo; 30-55%: empurra devagar; 55-70%: o copo cai; depois tudo volta */\n    @keyframes pata {\n      0%, 10% { transform: translateX(0); }\n      30% { transform: translateX(171px); }\n      55% { transform: translateX(231px); }\n      65% { transform: translateX(205px); }\n      85%, 100% { transform: translateX(0); }\n    }\n    @keyframes copo {\n      0%, 30% { transform: translate(0, 0) rotate(0); opacity: 1; }\n      55% { transform: translate(60px, 0) rotate(0); }\n      60% { transform: translate(72px, 6px) rotate(35deg); }\n      72% { transform: translate(95px, 160px) rotate(170deg); opacity: 1; }\n      73%, 90% { opacity: 0; transform: translate(0, 0); }\n      100% { opacity: 1; }\n    }\n  `,\n})\nexport class GatoDerrubandoCopo {\n  /** Pelagem: `preto`, `branco`, `frajola`, `rajado` ou `laranja`. */\n  readonly pelagem = input<NomePelagem>('laranja');\n  /** Cor personalizada do pelo (vazio = usa a cor da pelagem). */\n  readonly cor = input('');\n  /** Segundos de cada \"travessura\" completa. */\n  readonly duracao = input(4);\n\n  protected readonly p = computed(() => montarPelagem(this.pelagem(), this.cor()));\n}\n",
    "parametros": [
      {
        "nome": "pelagem",
        "tipo": "NomePelagem",
        "padrao": "'laranja'",
        "descricao": "Pelagem: `preto`, `branco`, `frajola`, `rajado` ou `laranja`."
      },
      {
        "nome": "cor",
        "tipo": "string",
        "padrao": "''",
        "descricao": "Cor personalizada do pelo (vazio = usa a cor da pelagem)."
      },
      {
        "nome": "duracao",
        "tipo": "number",
        "padrao": "4",
        "descricao": "Segundos de cada \"travessura\" completa."
      }
    ]
  },
  "gato-dormindo.ts": {
    "pasta": "src/app/gatinhos",
    "fonte": "import { Component, computed, input } from '@angular/core';\nimport { GatoFrente } from '../compartilhado/gato-frente';\nimport { NomePelagem } from '../compartilhado/cores';\n\n/**\n * 😴 Gatinho dormindo: olhos fechados, respiração lenta e\n * letrinhas \"Z\" subindo e sumindo.\n */\n@Component({\n  selector: 'app-gato-dormindo',\n  imports: [GatoFrente],\n  template: `\n    <div class=\"cena\">\n      @for (z of zs(); track $index) {\n        <span class=\"z\" [style.animation-delay]=\"z.atraso\" [style.font-size.px]=\"z.tamanho\">z</span>\n      }\n      <app-gato-frente [pelagem]=\"pelagem()\" [cor]=\"cor()\" [tamanho]=\"tamanho()\" [dormindo]=\"true\" [abanarRabo]=\"false\" />\n    </div>\n  `,\n  styles: `\n    :host { display: flex; align-items: flex-end; justify-content: center; width: 100%; height: 100%; padding-bottom: 8px; box-sizing: border-box; }\n    .cena { position: relative; }\n    .z { position: absolute; right: 0; top: 10px; font-weight: 800; color: #6c7a89; opacity: 0; animation: subir 3s ease-out infinite; }\n    @keyframes subir {\n      0% { transform: translate(0, 0) rotate(-10deg); opacity: 0; }\n      20% { opacity: 1; }\n      100% { transform: translate(30px, -60px) rotate(15deg); opacity: 0; }\n    }\n  `,\n})\nexport class GatoDormindo {\n  /** Pelagem: `preto`, `branco`, `frajola`, `rajado` ou `laranja`. */\n  readonly pelagem = input<NomePelagem>('preto');\n  /** Cor personalizada do pelo (vazio = usa a cor da pelagem). */\n  readonly cor = input('');\n  /** Largura do gatinho em pixels. */\n  readonly tamanho = input(90);\n  /** Quantas letrinhas \"Z\" ficam subindo. */\n  readonly quantidadeZ = input(3);\n\n  protected readonly zs = computed(() =>\n    Array.from({ length: this.quantidadeZ() }, (_, i) => ({ atraso: `${i}s`, tamanho: 14 + i * 5 })),\n  );\n}\n",
    "parametros": [
      {
        "nome": "pelagem",
        "tipo": "NomePelagem",
        "padrao": "'preto'",
        "descricao": "Pelagem: `preto`, `branco`, `frajola`, `rajado` ou `laranja`."
      },
      {
        "nome": "cor",
        "tipo": "string",
        "padrao": "''",
        "descricao": "Cor personalizada do pelo (vazio = usa a cor da pelagem)."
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
  "gato-enrolado.ts": {
    "pasta": "src/app/gatinhos",
    "fonte": "import { Component, computed, input } from '@angular/core';\nimport { NomePelagem, montarPelagem } from '../compartilhado/cores';\n\n/**\n * 🌀 Gatinho dormindo enroladinho como um pãozinho (visto de cima):\n * a barriga sobe e desce e a pontinha do rabo dá umas mexidas.\n */\n@Component({\n  selector: 'app-gato-enrolado',\n  template: `\n    <svg viewBox=\"0 0 120 100\" [attr.width]=\"tamanho()\" aria-hidden=\"true\">\n      <g class=\"corpo\">\n        <!-- corpo enrolado -->\n        <ellipse cx=\"60\" cy=\"56\" rx=\"42\" ry=\"34\" [attr.fill]=\"p().cor\" [attr.stroke]=\"p().contorno\" stroke-width=\"2\" />\n        @if (p().padrao === 'rajado') {\n          <path d=\"M30 34 Q36 44 32 54 M44 26 Q50 38 46 48 M60 23 Q64 36 60 46 M76 26 Q78 38 74 48 M90 34 Q90 44 86 52\" [attr.stroke]=\"p().detalhe\" stroke-width=\"4\" fill=\"none\" stroke-linecap=\"round\" />\n        }\n        @if (p().padrao === 'frajola') {\n          <ellipse cx=\"70\" cy=\"74\" rx=\"22\" ry=\"12\" [attr.fill]=\"p().detalhe\" />\n        }\n        <!-- cabeça encaixada na curva do corpo -->\n        <path d=\"M30 64 L30 48 L38 56 Z M52 58 L56 44 L60 58 Z\" [attr.fill]=\"p().cor\" [attr.stroke]=\"p().contorno\" stroke-width=\"2\" stroke-linejoin=\"round\" />\n        <ellipse cx=\"44\" cy=\"68\" rx=\"18\" ry=\"14\" [attr.fill]=\"p().cor\" [attr.stroke]=\"p().contorno\" stroke-width=\"2\" />\n        @if (p().padrao === 'frajola') { <ellipse cx=\"46\" cy=\"74\" rx=\"9\" ry=\"6\" [attr.fill]=\"p().detalhe\" /> }\n        <path d=\"M34 67 Q37 70 40 67 M47 67 Q50 70 53 67\" [attr.stroke]=\"p().contorno\" stroke-width=\"1.8\" fill=\"none\" stroke-linecap=\"round\" />\n        <path d=\"M42.5 71 L45.5 71 L44 73 Z\" [attr.fill]=\"p().nariz\" />\n      </g>\n      <!-- rabo dando a volta, com a pontinha que mexe -->\n      <g transform=\"translate(96 76)\">\n        <path d=\"M0 0 C-6 14 -30 18 -48 12\" [attr.stroke]=\"p().contorno\" stroke-width=\"11\" fill=\"none\" stroke-linecap=\"round\" />\n        <path d=\"M0 0 C-6 14 -30 18 -48 12\" [attr.stroke]=\"p().cor\" stroke-width=\"7.5\" fill=\"none\" stroke-linecap=\"round\" />\n        <g transform=\"translate(-48 12)\">\n          <path class=\"ponta\" d=\"M0 0 C-6 -2 -10 -6 -12 -10\" [attr.stroke]=\"p().padrao === 'frajola' ? p().detalhe : p().cor\" stroke-width=\"7.5\" fill=\"none\" stroke-linecap=\"round\" />\n        </g>\n      </g>\n      <text class=\"z\" x=\"92\" y=\"20\">z</text>\n    </svg>\n  `,\n  styles: `\n    :host { display: flex; align-items: center; justify-content: center; width: 100%; height: 100%; }\n    .corpo { transform-box: fill-box; transform-origin: 50% 100%; animation: respirar 3s ease-in-out infinite; }\n    .ponta { transform-box: view-box; transform-origin: 0 0; animation: ponta 2.2s ease-in-out infinite; }\n    .z { font: 800 14px sans-serif; fill: #a78bfa; animation: z 3s ease-out infinite; }\n    @keyframes respirar { 0%, 100% { transform: scale(1); } 50% { transform: scale(1.03, 1.06); } }\n    @keyframes ponta { 0%, 70%, 100% { transform: rotate(0); } 80% { transform: rotate(-35deg); } 90% { transform: rotate(10deg); } }\n    @keyframes z { 0% { opacity: 0; transform: translate(0, 10px); } 30% { opacity: 1; } 100% { opacity: 0; transform: translate(10px, -10px); } }\n  `,\n})\nexport class GatoEnrolado {\n  /** Pelagem: `preto`, `branco`, `frajola`, `rajado` ou `laranja`. */\n  readonly pelagem = input<NomePelagem>('laranja');\n  /** Cor personalizada do pelo (vazio = usa a cor da pelagem). */\n  readonly cor = input('');\n  /** Largura do desenho em pixels. */\n  readonly tamanho = input(150);\n\n  protected readonly p = computed(() => montarPelagem(this.pelagem(), this.cor()));\n}\n",
    "parametros": [
      {
        "nome": "pelagem",
        "tipo": "NomePelagem",
        "padrao": "'laranja'",
        "descricao": "Pelagem: `preto`, `branco`, `frajola`, `rajado` ou `laranja`."
      },
      {
        "nome": "cor",
        "tipo": "string",
        "padrao": "''",
        "descricao": "Cor personalizada do pelo (vazio = usa a cor da pelagem)."
      },
      {
        "nome": "tamanho",
        "tipo": "number",
        "padrao": "150",
        "descricao": "Largura do desenho em pixels."
      }
    ]
  },
  "gato-espiando-borda.ts": {
    "pasta": "src/app/gatinhos",
    "fonte": "import { Component, input } from '@angular/core';\nimport { GatoFrente } from '../compartilhado/gato-frente';\nimport { NomePelagem } from '../compartilhado/cores';\n\n/**\n * 👀 Cabecinha espiando pela borda de baixo: sobe devagar, olha para\n * os lados, e se esconde de novo. Ótimo para rodapés!\n */\n@Component({\n  selector: 'app-gato-espiando-borda',\n  imports: [GatoFrente],\n  template: `\n    <div class=\"espiao\" [style.--duracao]=\"duracao() + 's'\">\n      <app-gato-frente [pelagem]=\"pelagem()\" [cor]=\"cor()\" [tamanho]=\"tamanho()\" [mexerOrelhas]=\"true\" [olharY]=\"-0.3\" />\n    </div>\n  `,\n  styles: `\n    :host { display: block; position: relative; width: 100%; height: 100%; overflow: hidden; }\n    /* Escondido = deslocado para baixo da borda; aparece só até o queixo */\n    .espiao { position: absolute; left: 50%; bottom: 0; transform: translate(-50%, 100%); animation: espiar var(--duracao) ease-in-out infinite; }\n    @keyframes espiar {\n      0%, 15%, 90%, 100% { transform: translate(-50%, 100%); }\n      30% { transform: translate(-50%, 42%) rotate(0); }\n      45% { transform: translate(-50%, 42%) rotate(-10deg); }\n      60% { transform: translate(-50%, 42%) rotate(10deg); }\n      75% { transform: translate(-50%, 42%) rotate(0); }\n    }\n  `,\n})\nexport class GatoEspiandoBorda {\n  /** Pelagem: `preto`, `branco`, `frajola`, `rajado` ou `laranja`. */\n  readonly pelagem = input<NomePelagem>('preto');\n  /** Cor personalizada do pelo (vazio = usa a cor da pelagem). */\n  readonly cor = input('');\n  /** Largura do gatinho em pixels. */\n  readonly tamanho = input(100);\n  /** Segundos de um ciclo completo (aparecer, olhar e sumir). */\n  readonly duracao = input(5);\n}\n",
    "parametros": [
      {
        "nome": "pelagem",
        "tipo": "NomePelagem",
        "padrao": "'preto'",
        "descricao": "Pelagem: `preto`, `branco`, `frajola`, `rajado` ou `laranja`."
      },
      {
        "nome": "cor",
        "tipo": "string",
        "padrao": "''",
        "descricao": "Cor personalizada do pelo (vazio = usa a cor da pelagem)."
      },
      {
        "nome": "tamanho",
        "tipo": "number",
        "padrao": "100",
        "descricao": "Largura do gatinho em pixels."
      },
      {
        "nome": "duracao",
        "tipo": "number",
        "padrao": "5",
        "descricao": "Segundos de um ciclo completo (aparecer, olhar e sumir)."
      }
    ]
  },
  "gato-espiao-botao.ts": {
    "pasta": "src/app/gatinhos",
    "fonte": "import { Component, input } from '@angular/core';\nimport { GatoFrente } from '../compartilhado/gato-frente';\nimport { NomePelagem } from '../compartilhado/cores';\n\n/** Lado do botão de onde o gatinho aparece. */\nexport type LadoEspiao = 'cima' | 'esquerda' | 'direita';\n\n/**\n * 🫣 Botão com um gatinho espião: ao passar o mouse (ou focar com Tab),\n * um gato aparece espiando por trás do botão.\n *\n * Como funciona: o gato fica dentro de uma \"janela\" com `overflow: hidden`\n * encostada no botão. Escondido, ele está deslocado para fora da janela;\n * no `:hover` ele desliza para dentro e aparece.\n * Para os lados, a mesma janela é girada 90°.\n */\n@Component({\n  selector: 'app-gato-espiao-botao',\n  imports: [GatoFrente],\n  template: `\n    <span class=\"janela\" [class]=\"lado()\" [style.--t]=\"tamanho() + 'px'\">\n      <span class=\"gato\">\n        <app-gato-frente [pelagem]=\"pelagem()\" [cor]=\"cor()\" [tamanho]=\"tamanho()\" [olharY]=\"0.8\" [abanarRabo]=\"false\" />\n      </span>\n    </span>\n    <button type=\"button\" class=\"botao\">{{ texto() }}</button>\n  `,\n  styles: `\n    :host { display: inline-block; position: relative; margin: 8px; }\n    .botao {\n      position: relative; z-index: 1; padding: 10px 18px; border: none; border-radius: 12px;\n      background: #f4a261; color: #fff; font: 600 15px inherit; cursor: pointer; box-shadow: 0 3px 0 #d0824a;\n    }\n\n    /* A janela mostra só a cabeça: largura = tamanho, altura = 62% do tamanho */\n    .janela { position: absolute; width: var(--t); height: calc(var(--t) * .62); overflow: hidden; pointer-events: none; }\n    .janela.cima { left: 50%; bottom: 100%; transform: translateX(-50%); }\n    .janela.esquerda { left: 0; top: 50%; transform: translate(-50%, -50%) translateX(calc(var(--t) * -.31)) rotate(-90deg); }\n    .janela.direita { left: 100%; top: 50%; transform: translate(-50%, -50%) translateX(calc(var(--t) * .31)) rotate(90deg); }\n\n    /* Escondido: o gato fica abaixo da janela. No hover, sobe até a cabeça aparecer\n       (-16% compensa o espaço vazio que o SVG reserva acima das orelhas). */\n    .gato { display: block; transform: translateY(100%); transition: transform .35s cubic-bezier(.34, 1.56, .64, 1); }\n    :host(:hover) .gato, :host(:focus-within) .gato { transform: translateY(-16%); }\n  `,\n})\nexport class GatoEspiaoBotao {\n  /** Texto do botão. */\n  readonly texto = input('Passe o mouse');\n  /** De qual lado do botão o gato aparece. */\n  readonly lado = input<LadoEspiao>('cima');\n  /** Pelagem: `preto`, `branco`, `frajola`, `rajado` ou `laranja`. */\n  readonly pelagem = input<NomePelagem>('preto');\n  /** Cor personalizada do pelo (vazio = usa a cor da pelagem). */\n  readonly cor = input('');\n  /** Largura do gatinho em pixels. */\n  readonly tamanho = input(56);\n}\n",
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
        "nome": "pelagem",
        "tipo": "NomePelagem",
        "padrao": "'preto'",
        "descricao": "Pelagem: `preto`, `branco`, `frajola`, `rajado` ou `laranja`."
      },
      {
        "nome": "cor",
        "tipo": "string",
        "padrao": "''",
        "descricao": "Cor personalizada do pelo (vazio = usa a cor da pelagem)."
      },
      {
        "nome": "tamanho",
        "tipo": "number",
        "padrao": "56",
        "descricao": "Largura do gatinho em pixels."
      }
    ]
  },
  "gato-espreguicando.ts": {
    "pasta": "src/app/gatinhos",
    "fonte": "import { Component, input } from '@angular/core';\nimport { GatoPerfil } from '../compartilhado/gato-perfil';\nimport { NomePelagem } from '../compartilhado/cores';\n\n/**\n * 🧘 Gatinho se espreguiçando: abaixa a frente, estica as patas\n * dianteiras e depois volta. Usa a pose `espreguicando` do `app-gato-perfil`.\n */\n@Component({\n  selector: 'app-gato-espreguicando',\n  imports: [GatoPerfil],\n  template: `<app-gato-perfil [pelagem]=\"pelagem()\" [cor]=\"cor()\" [tamanho]=\"tamanho()\" pose=\"espreguicando\" />`,\n  styles: `:host { display: flex; align-items: flex-end; justify-content: center; width: 100%; height: 100%; padding-bottom: 14px; box-sizing: border-box; }`,\n})\nexport class GatoEspreguicando {\n  /** Pelagem: `preto`, `branco`, `frajola`, `rajado` ou `laranja`. */\n  readonly pelagem = input<NomePelagem>('laranja');\n  /** Cor personalizada do pelo (vazio = usa a cor da pelagem). */\n  readonly cor = input('');\n  /** Largura do gatinho em pixels. */\n  readonly tamanho = input(150);\n}\n",
    "parametros": [
      {
        "nome": "pelagem",
        "tipo": "NomePelagem",
        "padrao": "'laranja'",
        "descricao": "Pelagem: `preto`, `branco`, `frajola`, `rajado` ou `laranja`."
      },
      {
        "nome": "cor",
        "tipo": "string",
        "padrao": "''",
        "descricao": "Cor personalizada do pelo (vazio = usa a cor da pelagem)."
      },
      {
        "nome": "tamanho",
        "tipo": "number",
        "padrao": "150",
        "descricao": "Largura do gatinho em pixels."
      }
    ]
  },
  "gato-foge-mouse.ts": {
    "pasta": "src/app/gatinhos",
    "fonte": "import { Component, ElementRef, inject, input, signal } from '@angular/core';\nimport { GatoPerfil, Marcha, marchaPara, ritmoDasPatas } from '../compartilhado/gato-perfil';\nimport { criarLoop, limitar } from '../compartilhado/animacao';\nimport { NomePelagem } from '../compartilhado/cores';\n\n/**\n * 🙈 Gatinho tímido que FOGE do mouse.\n *\n * Se o ponteiro chega mais perto que `raioMedo`, o gato corre na\n * direção oposta (quanto mais perto, mais rápido). Ele nunca sai da caixa.\n */\n@Component({\n  selector: 'app-gato-foge-mouse',\n  imports: [GatoPerfil],\n  host: { '(mousemove)': 'aoMoverMouse($event)', '(mouseleave)': 'mouse = null' },\n  template: `\n    <div class=\"gato\" [style.transform]=\"'translate(' + x() + 'px,' + y() + 'px) scaleX(' + (esquerda() ? -1 : 1) + ')'\">\n      <app-gato-perfil [pelagem]=\"pelagem()\" [cor]=\"cor()\" [tamanho]=\"tamanho()\" [andando]=\"fugindo()\" [marcha]=\"marcha()\" [velocidade]=\"ritmo()\" />\n    </div>\n    <p class=\"dica\">Tente pegar o gatinho!</p>\n  `,\n  styles: `\n    :host { display: block; position: relative; width: 100%; height: 100%; overflow: hidden; }\n    .gato { position: absolute; left: 0; top: 0; pointer-events: none; }\n    .dica { position: absolute; bottom: 4px; width: 100%; text-align: center; margin: 0; font-size: 12px; color: #6b5a8a; }\n  `,\n})\nexport class GatoFogeMouse {\n  /** Pelagem: `preto`, `branco`, `frajola`, `rajado` ou `laranja`. */\n  readonly pelagem = input<NomePelagem>('preto');\n  /** Cor personalizada do pelo (vazio = usa a cor da pelagem). */\n  readonly cor = input('');\n  /** Largura do gatinho em pixels. */\n  readonly tamanho = input(56);\n  /** Distância (px) a partir da qual o gato fica com medo. */\n  readonly raioMedo = input(110);\n  /** Velocidade máxima de fuga em pixels por segundo. */\n  readonly velocidade = input(320);\n\n  private readonly host = inject(ElementRef).nativeElement as HTMLElement;\n  protected mouse: { x: number; y: number } | null = null;\n\n  protected readonly x = signal(120);\n  protected readonly y = signal(80);\n  protected readonly fugindo = signal(false);\n  protected readonly esquerda = signal(false);\n  protected readonly marcha = signal<Marcha>('andar');\n  protected readonly ritmo = signal(1);\n\n  constructor() {\n    criarLoop((dt) => {\n      if (!this.mouse) return this.fugindo.set(false);\n\n      // Vetor do mouse até o centro do gato\n      const cx = this.x() + this.tamanho() / 2;\n      const cy = this.y() + this.tamanho() * 0.34;\n      const dx = cx - this.mouse.x;\n      const dy = cy - this.mouse.y;\n      const dist = Math.hypot(dx, dy) || 1;\n\n      const medo = 1 - dist / this.raioMedo(); // 0 = tranquilo, 1 = apavorado\n      this.fugindo.set(medo > 0);\n      if (medo <= 0) return;\n\n      const passo = this.velocidade() * medo * dt;\n      this.ajustarPassada(this.velocidade() * medo);\n      const maxX = this.host.clientWidth - this.tamanho();\n      const maxY = this.host.clientHeight - this.tamanho() * 0.7;\n      let novoX = this.x() + (dx / dist) * passo;\n      let novoY = this.y() + (dy / dist) * passo;\n\n      // Encurralado num canto? Pula para o outro lado da caixa!\n      if ((novoX <= 0 || novoX >= maxX) && (novoY <= 0 || novoY >= maxY)) {\n        novoX = maxX - novoX;\n        novoY = maxY - novoY;\n      }\n      this.x.set(limitar(novoX, 0, maxX));\n      this.y.set(limitar(novoY, 0, maxY));\n      if (Math.abs(dx) > 1) this.esquerda.set(dx < 0);\n    });\n  }\n\n  protected aoMoverMouse(evento: MouseEvent): void {\n    const caixa = this.host.getBoundingClientRect();\n    this.mouse = { x: evento.clientX - caixa.left, y: evento.clientY - caixa.top };\n  }\n\n  /** Escolhe passada e ritmo das patas a partir da velocidade atual (px/s). */\n  private ajustarPassada(pxPorSegundo: number): void {\n    const marcha: Marcha = marchaPara(pxPorSegundo, this.tamanho());\n    this.marcha.set(marcha);\n    this.ritmo.set(ritmoDasPatas(pxPorSegundo, this.tamanho(), marcha));\n  }\n}\n",
    "parametros": [
      {
        "nome": "pelagem",
        "tipo": "NomePelagem",
        "padrao": "'preto'",
        "descricao": "Pelagem: `preto`, `branco`, `frajola`, `rajado` ou `laranja`."
      },
      {
        "nome": "cor",
        "tipo": "string",
        "padrao": "''",
        "descricao": "Cor personalizada do pelo (vazio = usa a cor da pelagem)."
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
  "gato-galope-real.ts": {
    "pasta": "src/app/gatinhos",
    "fonte": "import { Component, ElementRef, afterNextRender, computed, inject, input, signal } from '@angular/core';\nimport { NomePelagem, montarPelagem } from '../compartilhado/cores';\nimport { criarLoop } from '../compartilhado/animacao';\nimport { GALOPE_REAL } from '../compartilhado/galope-real';\n\n/**\n * 📷 Galope de um gato DE VERDADE: as silhuetas vêm das fotos de Muybridge\n * (1887), quadro a quadro. Nada aqui é inventado: é o movimento real,\n * só pintado com a cor da pelagem.\n *\n * O gato atravessa a caixa; a velocidade de deslocamento casa com o tamanho\n * da passada real (cerca de 1 corpo por ciclo).\n */\n@Component({\n  selector: 'app-gato-galope-real',\n  template: `\n    <div class=\"pista\" [style.transform]=\"'translateX(' + x() + 'px)' + (esquerda() ? ' scaleX(-1)' : '')\">\n      <svg viewBox=\"0 40 240 106\" [attr.width]=\"tamanho()\" [attr.height]=\"tamanho() * 106 / 240\">\n        <path [attr.d]=\"quadroAtual()\" [attr.fill]=\"p().cor\" [attr.stroke]=\"p().contorno\" stroke-width=\"2.5\" stroke-linejoin=\"round\" />\n      </svg>\n    </div>\n  `,\n  styles: `\n    :host { display: block; position: relative; width: 100%; height: 100%; overflow: hidden; }\n    .pista { position: absolute; left: 0; bottom: 6px; line-height: 0; }\n    svg { display: block; }\n  `,\n})\nexport class GatoGalopeReal {\n  /** Pelagem (só a cor do pelo é usada: é uma silhueta). */\n  readonly pelagem = input<NomePelagem>('preto');\n  /** Cor personalizada do pelo (vazio = usa a cor da pelagem). */\n  readonly cor = input('');\n  /** Largura do gato em pixels. */\n  readonly tamanho = input(150);\n  /** Quadros por segundo (as fotos originais foram tiradas a cerca de 25 por segundo). */\n  readonly fps = input(16);\n  /** Se `true`, o gato fica no lugar (só as patas se movem). */\n  readonly noLugar = input(false);\n  /** Sentido da corrida. */\n  readonly direcao = input<'direita' | 'esquerda'>('direita');\n\n  protected readonly p = computed(() => montarPelagem(this.pelagem(), this.cor()));\n  protected readonly esquerda = computed(() => this.direcao() === 'esquerda');\n  private readonly tempo = signal(0);\n  protected readonly quadroAtual = computed(() => GALOPE_REAL[Math.floor(this.tempo() * this.fps()) % GALOPE_REAL.length]);\n  protected readonly x = signal(0);\n\n  private readonly host = inject(ElementRef).nativeElement as HTMLElement;\n  private largura = 400;\n\n  constructor() {\n    afterNextRender(() => (this.largura = this.host.clientWidth || 400));\n    criarLoop((dt) => {\n      this.tempo.update((t) => t + dt);\n      if (this.noLugar()) return this.x.set((this.largura - this.tamanho()) / 2);\n      // um ciclo (9 quadros) avança ~0,9 do comprimento do gato\n      const v = (0.9 * this.tamanho() * this.fps()) / GALOPE_REAL.length;\n      let x = this.x() + v * dt * (this.esquerda() ? -1 : 1);\n      if (x > this.largura) x = -this.tamanho();\n      if (x < -this.tamanho()) x = this.largura;\n      this.x.set(x);\n    });\n  }\n}\n",
    "parametros": [
      {
        "nome": "pelagem",
        "tipo": "NomePelagem",
        "padrao": "'preto'",
        "descricao": "Pelagem (só a cor do pelo é usada: é uma silhueta)."
      },
      {
        "nome": "cor",
        "tipo": "string",
        "padrao": "''",
        "descricao": "Cor personalizada do pelo (vazio = usa a cor da pelagem)."
      },
      {
        "nome": "tamanho",
        "tipo": "number",
        "padrao": "150",
        "descricao": "Largura do gato em pixels."
      },
      {
        "nome": "fps",
        "tipo": "number",
        "padrao": "16",
        "descricao": "Quadros por segundo (as fotos originais foram tiradas a cerca de 25 por segundo)."
      },
      {
        "nome": "noLugar",
        "tipo": "boolean",
        "padrao": "false",
        "descricao": "Se `true`, o gato fica no lugar (só as patas se movem)."
      },
      {
        "nome": "direcao",
        "tipo": "'direita' | 'esquerda'",
        "padrao": "'direita'",
        "descricao": "Sentido da corrida."
      }
    ]
  },
  "gato-lambendo.ts": {
    "pasta": "src/app/gatinhos",
    "fonte": "import { Component, input } from '@angular/core';\nimport { GatoFrente } from '../compartilhado/gato-frente';\nimport { NomePelagem } from '../compartilhado/cores';\n\n/**\n * 👅 Gatinho tomando banho: lambe a patinha sem parar.\n * Usa a pose `bracos=\"lambendo\"` do `app-gato-frente`.\n */\n@Component({\n  selector: 'app-gato-lambendo',\n  imports: [GatoFrente],\n  template: `<app-gato-frente [pelagem]=\"pelagem()\" [cor]=\"cor()\" [tamanho]=\"tamanho()\" bracos=\"lambendo\" [olharY]=\"0.3\" [velocidade]=\"velocidade()\" [mexerOrelhas]=\"true\" />`,\n  styles: `:host { display: flex; align-items: flex-end; justify-content: center; width: 100%; height: 100%; padding-bottom: 8px; box-sizing: border-box; }`,\n})\nexport class GatoLambendo {\n  /** Pelagem: `preto`, `branco`, `frajola`, `rajado` ou `laranja`. */\n  readonly pelagem = input<NomePelagem>('frajola');\n  /** Cor personalizada do pelo (vazio = usa a cor da pelagem). */\n  readonly cor = input('');\n  /** Largura do gatinho em pixels. */\n  readonly tamanho = input(84);\n  /** Velocidade das lambidas (1 = normal). */\n  readonly velocidade = input(1);\n}\n",
    "parametros": [
      {
        "nome": "pelagem",
        "tipo": "NomePelagem",
        "padrao": "'frajola'",
        "descricao": "Pelagem: `preto`, `branco`, `frajola`, `rajado` ou `laranja`."
      },
      {
        "nome": "cor",
        "tipo": "string",
        "padrao": "''",
        "descricao": "Cor personalizada do pelo (vazio = usa a cor da pelagem)."
      },
      {
        "nome": "tamanho",
        "tipo": "number",
        "padrao": "84",
        "descricao": "Largura do gatinho em pixels."
      },
      {
        "nome": "velocidade",
        "tipo": "number",
        "padrao": "1",
        "descricao": "Velocidade das lambidas (1 = normal)."
      }
    ]
  },
  "gato-laser.ts": {
    "pasta": "src/app/gatinhos",
    "fonte": "import { Component, computed, ElementRef, inject, input, signal } from '@angular/core';\nimport { GatoPerfil, marchaPara, ritmoDasPatas } from '../compartilhado/gato-perfil';\nimport { aleatorio, criarLoop } from '../compartilhado/animacao';\nimport { NomePelagem } from '../compartilhado/cores';\n\n/**\n * 🔴 Gatinho perseguindo um pontinho de laser.\n *\n * O laser pula para um lugar aleatório de tempos em tempos\n * (ou para onde você clicar). O gato corre atrás com velocidade\n * constante, em pixels por segundo.\n */\n@Component({\n  selector: 'app-gato-laser',\n  imports: [GatoPerfil],\n  host: { '(click)': 'aoClicar($event)' },\n  template: `\n    <span class=\"laser\" [style.transform]=\"'translate(' + laserX() + 'px,' + laserY() + 'px)'\"></span>\n    <div class=\"gato\" [style.transform]=\"'translate(' + x() + 'px,' + y() + 'px) scaleX(' + (esquerda() ? -1 : 1) + ')'\">\n      <app-gato-perfil [pelagem]=\"pelagem()\" [cor]=\"cor()\" [tamanho]=\"tamanho()\" [andando]=\"correndo()\" [marcha]=\"marcha()\" [velocidade]=\"ritmo()\" />\n    </div>\n    <p class=\"dica\">Clique para mover o laser</p>\n  `,\n  styles: `\n    :host { display: block; position: relative; width: 100%; height: 100%; overflow: hidden; cursor: pointer; }\n    .laser {\n      position: absolute; left: -6px; top: -6px; width: 12px; height: 12px; border-radius: 50%;\n      background: #ff1744; box-shadow: 0 0 10px 4px #ff174488; transition: transform .25s ease-out;\n    }\n    .gato { position: absolute; left: 0; top: 0; pointer-events: none; }\n    .dica { position: absolute; bottom: 4px; width: 100%; text-align: center; margin: 0; font-size: 12px; color: #6b5a8a; }\n  `,\n})\nexport class GatoLaser {\n  /** Pelagem: `preto`, `branco`, `frajola`, `rajado` ou `laranja`. */\n  readonly pelagem = input<NomePelagem>('branco');\n  /** Cor personalizada do pelo (vazio = usa a cor da pelagem). */\n  readonly cor = input('');\n  /** Largura do gatinho em pixels. */\n  readonly tamanho = input(56);\n  /** Velocidade do gato em pixels por segundo. */\n  readonly velocidade = input(220);\n  /** Milissegundos entre os pulos automáticos do laser. */\n  readonly intervaloLaser = input(1500);\n\n  /** Marcha natural para a velocidade (anda, trota ou galopa) e ritmo das patas, para não \"patinar\". */\n  protected readonly marcha = computed(() => marchaPara(this.velocidade(), this.tamanho()));\n  protected readonly ritmo = computed(() => ritmoDasPatas(this.velocidade(), this.tamanho(), this.marcha()));\n\n  private readonly host = inject(ElementRef).nativeElement as HTMLElement;\n  private tempoParado = 0;\n\n  protected readonly laserX = signal(150);\n  protected readonly laserY = signal(80);\n  protected readonly x = signal(10);\n  protected readonly y = signal(100);\n  protected readonly correndo = signal(false);\n  protected readonly esquerda = signal(false);\n\n  constructor() {\n    criarLoop((dt) => {\n      // 1) De tempos em tempos o laser muda de lugar sozinho\n      this.tempoParado += dt * 1000;\n      if (this.tempoParado > this.intervaloLaser()) this.sortearLaser();\n\n      // 2) O gato corre em direção ao laser (o \"nariz\" mira o pontinho)\n      const nariz = this.tamanho() * (this.esquerda() ? 0.1 : 0.9);\n      const dx = this.laserX() - (this.x() + nariz);\n      const dy = this.laserY() - (this.y() + this.tamanho() * 0.5);\n      const dist = Math.hypot(dx, dy);\n      this.correndo.set(dist > 4);\n      if (dist <= 4) return;\n\n      const passo = Math.min(dist, this.velocidade() * dt);\n      this.x.set(this.x() + (dx / dist) * passo);\n      this.y.set(this.y() + (dy / dist) * passo);\n      if (Math.abs(dx) > 8) this.esquerda.set(dx < 0);\n    });\n  }\n\n  private sortearLaser(): void {\n    this.tempoParado = 0;\n    this.laserX.set(aleatorio(20, this.host.clientWidth - 20));\n    this.laserY.set(aleatorio(20, this.host.clientHeight - 30));\n  }\n\n  protected aoClicar(evento: MouseEvent): void {\n    const caixa = this.host.getBoundingClientRect();\n    this.tempoParado = 0;\n    this.laserX.set(evento.clientX - caixa.left);\n    this.laserY.set(evento.clientY - caixa.top);\n  }\n}\n",
    "parametros": [
      {
        "nome": "pelagem",
        "tipo": "NomePelagem",
        "padrao": "'branco'",
        "descricao": "Pelagem: `preto`, `branco`, `frajola`, `rajado` ou `laranja`."
      },
      {
        "nome": "cor",
        "tipo": "string",
        "padrao": "''",
        "descricao": "Cor personalizada do pelo (vazio = usa a cor da pelagem)."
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
    "fonte": "import { Component, input, signal } from '@angular/core';\nimport { GatoPerfil, Marcha, marchaPara, ritmoDasPatas } from '../compartilhado/gato-perfil';\nimport { criarLoop } from '../compartilhado/animacao';\nimport { NomePelagem } from '../compartilhado/cores';\n\n/**\n * 🐾 Gatinho que persegue o mouse pela PÁGINA INTEIRA.\n *\n * Usa `position: fixed`, então ele \"sai\" da caixa e anda por cima de tudo.\n * Ele para a uma certa `distancia` do ponteiro (para não ficar embaixo dele)\n * e senta quando chega.\n */\n@Component({\n  selector: 'app-gato-mouse-pagina',\n  imports: [GatoPerfil],\n  host: { '(document:mousemove)': 'alvo = { x: $event.clientX, y: $event.clientY }' },\n  template: `\n    <div class=\"gato\" [style.transform]=\"'translate(' + x() + 'px,' + y() + 'px) scaleX(' + (esquerda() ? -1 : 1) + ')'\">\n      <app-gato-perfil [pelagem]=\"pelagem()\" [cor]=\"cor()\" [tamanho]=\"tamanho()\" [andando]=\"andando()\" [marcha]=\"marcha()\" [velocidade]=\"ritmo()\" />\n    </div>\n  `,\n  styles: `\n    .gato { position: fixed; left: 0; top: 0; z-index: 1000; pointer-events: none; filter: drop-shadow(0 4px 4px rgba(0,0,0,.2)); }\n  `,\n})\nexport class GatoMousePagina {\n  /** Pelagem: `preto`, `branco`, `frajola`, `rajado` ou `laranja`. */\n  readonly pelagem = input<NomePelagem>('preto');\n  /** Cor personalizada do pelo (vazio = usa a cor da pelagem). */\n  readonly cor = input('');\n  /** Largura do gatinho em pixels. */\n  readonly tamanho = input(60);\n  /** Distância (px) em que o gatinho para antes de alcançar o mouse. */\n  readonly distancia = input(50);\n  /** Velocidade máxima em pixels por segundo. */\n  readonly velocidadeMax = input(420);\n\n  protected alvo = { x: innerWidth / 2, y: innerHeight / 2 };\n  protected readonly x = signal(20);\n  protected readonly y = signal(innerHeight - 80);\n  protected readonly andando = signal(false);\n  protected readonly esquerda = signal(false);\n  protected readonly marcha = signal<Marcha>('andar');\n  protected readonly ritmo = signal(1);\n\n  constructor() {\n    criarLoop((dt) => {\n      // Vetor do gato (centro) até o mouse\n      const cx = this.x() + this.tamanho() / 2;\n      const cy = this.y() + this.tamanho() * 0.34;\n      const dx = this.alvo.x - cx;\n      const dy = this.alvo.y - cy;\n      const dist = Math.hypot(dx, dy);\n      const falta = dist - this.distancia();\n\n      this.andando.set(falta > 2);\n      if (falta <= 2) return;\n\n      // Anda no máximo `velocidadeMax * dt` pixels neste quadro\n      const passo = Math.min(falta, this.velocidadeMax() * dt);\n      this.ajustarPassada(passo / dt);\n      this.x.set(this.x() + (dx / dist) * passo);\n      this.y.set(this.y() + (dy / dist) * passo);\n      if (Math.abs(dx) > 4) this.esquerda.set(dx < 0);\n    });\n  }\n\n  /** Escolhe passada e ritmo das patas a partir da velocidade atual (px/s). */\n  private ajustarPassada(pxPorSegundo: number): void {\n    const marcha: Marcha = marchaPara(pxPorSegundo, this.tamanho());\n    this.marcha.set(marcha);\n    this.ritmo.set(ritmoDasPatas(pxPorSegundo, this.tamanho(), marcha));\n  }\n}\n",
    "parametros": [
      {
        "nome": "pelagem",
        "tipo": "NomePelagem",
        "padrao": "'preto'",
        "descricao": "Pelagem: `preto`, `branco`, `frajola`, `rajado` ou `laranja`."
      },
      {
        "nome": "cor",
        "tipo": "string",
        "padrao": "''",
        "descricao": "Cor personalizada do pelo (vazio = usa a cor da pelagem)."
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
    "fonte": "import { Component, input } from '@angular/core';\nimport { GatoFrente } from '../compartilhado/gato-frente';\nimport { NomePelagem } from '../compartilhado/cores';\n\n/**\n * 🧶 Gatinho descendo e subindo por um fio, como um ioiô.\n *\n * O fio é uma `div` cuja altura é animada; o gato fica preso na ponta.\n * Passe o mouse em cima para ele ficar parado.\n */\n@Component({\n  selector: 'app-gato-no-fio',\n  imports: [GatoFrente],\n  template: `\n    <div class=\"ioio\" [style.--profundidade]=\"profundidade() + 'px'\" [style.--duracao]=\"duracao() + 's'\">\n      <div class=\"fio\"></div>\n      <app-gato-frente [pelagem]=\"pelagem()\" [cor]=\"cor()\" [tamanho]=\"tamanho()\" bracos=\"cima\" [abanarRabo]=\"false\" />\n    </div>\n  `,\n  styles: `\n    :host { display: flex; justify-content: center; width: 100%; height: 100%; overflow: hidden; }\n    .ioio { display: flex; flex-direction: column; align-items: center; }\n    .fio { width: 2px; background: #b08968; animation: descer var(--duracao) ease-in-out infinite alternate; }\n    /* Pausa a animação ao passar o mouse */\n    .ioio:hover .fio { animation-play-state: paused; }\n    app-gato-frente { margin-top: -4px; }\n    @keyframes descer {\n      from { height: 0; }\n      to { height: var(--profundidade); }\n    }\n  `,\n})\nexport class GatoNoFio {\n  /** Pelagem: `preto`, `branco`, `frajola`, `rajado` ou `laranja`. */\n  readonly pelagem = input<NomePelagem>('preto');\n  /** Cor personalizada do pelo (vazio = usa a cor da pelagem). */\n  readonly cor = input('');\n  /** Largura do gatinho em pixels. */\n  readonly tamanho = input(60);\n  /** Quantos pixels o gatinho desce. */\n  readonly profundidade = input(90);\n  /** Segundos para descer (e o mesmo para subir). */\n  readonly duracao = input(1.6);\n}\n",
    "parametros": [
      {
        "nome": "pelagem",
        "tipo": "NomePelagem",
        "padrao": "'preto'",
        "descricao": "Pelagem: `preto`, `branco`, `frajola`, `rajado` ou `laranja`."
      },
      {
        "nome": "cor",
        "tipo": "string",
        "padrao": "''",
        "descricao": "Cor personalizada do pelo (vazio = usa a cor da pelagem)."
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
    "fonte": "import { Component, computed, input } from '@angular/core';\nimport { GatoPerfil, marchaPara, ritmoDasPatas } from '../compartilhado/gato-perfil';\nimport { NomePelagem } from '../compartilhado/cores';\n\n/**\n * 🧶 Novelo de lã rolando pela caixa com um gatinho trotando atrás.\n *\n * O novelo e o gato usam a MESMA animação de travessia; o gato apenas\n * começa um pouquinho depois (`animation-delay`), por isso parece que\n * está perseguindo. O novelo ainda gira enquanto anda.\n */\n@Component({\n  selector: 'app-gato-novelo',\n  imports: [GatoPerfil],\n  template: `\n    <div class=\"trilho\" [style.--duracao]=\"duracao() + 's'\">\n      <svg class=\"novelo andar\" viewBox=\"0 0 40 40\" aria-hidden=\"true\">\n        <circle cx=\"20\" cy=\"20\" r=\"18\" [attr.fill]=\"corNovelo()\" stroke=\"#2a1840\" stroke-width=\"2\" />\n        <path d=\"M6 14 Q20 24 34 12 M4 22 Q20 32 36 20 M10 32 Q22 20 30 4\" stroke=\"rgba(0,0,0,.25)\" stroke-width=\"2\" fill=\"none\" />\n      </svg>\n      <div class=\"gato andar\">\n        <app-gato-perfil [pelagem]=\"pelagem()\" [cor]=\"cor()\" [tamanho]=\"tamanho()\" [andando]=\"true\" [marcha]=\"marcha()\" [velocidade]=\"ritmo()\" />\n      </div>\n    </div>\n  `,\n  styles: `\n    :host { display: block; position: relative; width: 100%; height: 100%; overflow: hidden; }\n    .trilho { position: absolute; left: 0; right: 0; bottom: 8px; height: 70px; }\n    .andar { position: absolute; bottom: 0; animation: atravessar var(--duracao) linear infinite; }\n    .novelo { width: 30px; height: 30px; animation-name: atravessar, rolar; animation-duration: var(--duracao), .8s; }\n    /* O gato sai depois do novelo */\n    .gato { animation-delay: calc(var(--duracao) * .25); left: -200px; }\n    @keyframes atravessar { from { left: -120px; } to { left: 105%; } }\n    @keyframes rolar { to { rotate: 360deg; } }\n  `,\n})\nexport class GatoNovelo {\n  /** Pelagem: `preto`, `branco`, `frajola`, `rajado` ou `laranja`. */\n  readonly pelagem = input<NomePelagem>('rajado');\n  /** Cor personalizada do pelo (vazio = usa a cor da pelagem). */\n  readonly cor = input('');\n  /** Cor do novelo de lã. */\n  readonly corNovelo = input('#e879f9');\n  /** Largura do gatinho em pixels. */\n  readonly tamanho = input(80);\n  /** Segundos para atravessar a caixa. */\n  readonly duracao = input(4.5);\n\n  /** ~520px de percurso no tempo `duracao` → ritmo das patas. */\n  protected readonly marcha = computed(() => marchaPara(520 / this.duracao(), this.tamanho()));\n  protected readonly ritmo = computed(() => ritmoDasPatas(520 / this.duracao(), this.tamanho(), this.marcha()));\n}\n",
    "parametros": [
      {
        "nome": "pelagem",
        "tipo": "NomePelagem",
        "padrao": "'rajado'",
        "descricao": "Pelagem: `preto`, `branco`, `frajola`, `rajado` ou `laranja`."
      },
      {
        "nome": "cor",
        "tipo": "string",
        "padrao": "''",
        "descricao": "Cor personalizada do pelo (vazio = usa a cor da pelagem)."
      },
      {
        "nome": "corNovelo",
        "tipo": "string",
        "padrao": "'#e879f9'",
        "descricao": "Cor do novelo de lã."
      },
      {
        "nome": "tamanho",
        "tipo": "number",
        "padrao": "80",
        "descricao": "Largura do gatinho em pixels."
      },
      {
        "nome": "duracao",
        "tipo": "number",
        "padrao": "4.5",
        "descricao": "Segundos para atravessar a caixa."
      }
    ]
  },
  "gato-pendurado.ts": {
    "pasta": "src/app/gatinhos",
    "fonte": "import { Component, input } from '@angular/core';\nimport { GatoFrente } from '../compartilhado/gato-frente';\nimport { NomePelagem } from '../compartilhado/cores';\n\n/**\n * 🙀 Gatinho pendurado numa barra, balançando como um pêndulo.\n *\n * O truque é girar o gato inteiro com `transform-origin` no topo\n * (onde estão as patinhas segurando a barra).\n */\n@Component({\n  selector: 'app-gato-pendurado',\n  imports: [GatoFrente],\n  template: `\n    <div class=\"barra\"></div>\n    <div class=\"pendulo\" [style.--amplitude]=\"amplitude() + 'deg'\" [style.--duracao]=\"duracao() + 's'\">\n      <app-gato-frente [pelagem]=\"pelagem()\" [cor]=\"cor()\" [tamanho]=\"tamanho()\" bracos=\"cima\" [olharY]=\"0.6\" />\n    </div>\n  `,\n  styles: `\n    :host { display: flex; flex-direction: column; align-items: center; width: 100%; height: 100%; padding-top: 14px; box-sizing: border-box; }\n    .barra { width: 70%; height: 10px; border-radius: 6px; background: linear-gradient(#a47148, #7f5539); z-index: 1; }\n    .pendulo { margin-top: -6px; transform-origin: 50% 0; animation: balancar var(--duracao) ease-in-out infinite alternate; }\n    @keyframes balancar {\n      from { transform: rotate(calc(var(--amplitude) * -1)); }\n      to { transform: rotate(var(--amplitude)); }\n    }\n  `,\n})\nexport class GatoPendurado {\n  /** Pelagem: `preto`, `branco`, `frajola`, `rajado` ou `laranja`. */\n  readonly pelagem = input<NomePelagem>('rajado');\n  /** Cor personalizada do pelo (vazio = usa a cor da pelagem). */\n  readonly cor = input('');\n  /** Largura do gatinho em pixels. */\n  readonly tamanho = input(80);\n  /** Ângulo máximo do balanço, em graus. */\n  readonly amplitude = input(12);\n  /** Segundos de cada ida (ou volta) do balanço. */\n  readonly duracao = input(1.2);\n}\n",
    "parametros": [
      {
        "nome": "pelagem",
        "tipo": "NomePelagem",
        "padrao": "'rajado'",
        "descricao": "Pelagem: `preto`, `branco`, `frajola`, `rajado` ou `laranja`."
      },
      {
        "nome": "cor",
        "tipo": "string",
        "padrao": "''",
        "descricao": "Cor personalizada do pelo (vazio = usa a cor da pelagem)."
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
    "fonte": "import { Component, computed, input } from '@angular/core';\nimport { GatoPerfil, ritmoDasPatas } from '../compartilhado/gato-perfil';\nimport { NomePelagem } from '../compartilhado/cores';\n\n/**\n * 🌀 Gatinho correndo em círculos atrás do próprio rabo.\n *\n * Truque de CSS: o gato é deslocado `raio` pixels para cima do centro e\n * o \"braço\" invisível (.orbita) gira 360°. Resultado: o gato percorre\n * um círculo, sempre \"olhando\" na direção do movimento.\n */\n@Component({\n  selector: 'app-gato-perseguindo-rabo',\n  imports: [GatoPerfil],\n  template: `\n    <div class=\"orbita\" [style.--duracao]=\"duracao() + 's'\">\n      <div class=\"gato\" [style.--raio]=\"raio() + 'px'\">\n        <app-gato-perfil [pelagem]=\"pelagem()\" [cor]=\"cor()\" [tamanho]=\"tamanho()\" [andando]=\"true\" marcha=\"trote\" [velocidade]=\"ritmo()\" />\n      </div>\n    </div>\n    <span class=\"poeira\"></span>\n  `,\n  styles: `\n    :host { display: flex; align-items: center; justify-content: center; width: 100%; height: 100%; position: relative; }\n    .orbita { position: relative; width: 0; height: 0; animation: girar var(--duracao) linear infinite; }\n    /* Centraliza o gato horizontalmente e o afasta \"raio\" pixels do centro */\n    .gato { position: absolute; transform: translate(-50%, calc(-100% - var(--raio))); }\n    .poeira { position: absolute; width: 40px; height: 40px; border-radius: 50%; background: radial-gradient(#e9dccf, transparent 70%); animation: pulsar 0.6s ease-in-out infinite alternate; }\n    @keyframes girar { to { transform: rotate(360deg); } }\n    @keyframes pulsar { to { transform: scale(1.4); opacity: .4; } }\n  `,\n})\nexport class GatoPerseguindoRabo {\n  /** Pelagem: `preto`, `branco`, `frajola`, `rajado` ou `laranja`. */\n  readonly pelagem = input<NomePelagem>('frajola');\n  /** Cor personalizada do pelo (vazio = usa a cor da pelagem). */\n  readonly cor = input('');\n  /** Largura do gatinho em pixels. */\n  readonly tamanho = input(60);\n  /** Raio do círculo em pixels. */\n  readonly raio = input(30);\n  /** Segundos por volta completa. */\n  readonly duracao = input(1.4);\n\n  /** Velocidade na borda do círculo (2πr / duração) → ritmo das patas. */\n  protected readonly ritmo = computed(() =>\n    ritmoDasPatas((2 * Math.PI * (this.raio() + this.tamanho() * 0.3)) / this.duracao(), this.tamanho(), 'trote'),\n  );\n}\n",
    "parametros": [
      {
        "nome": "pelagem",
        "tipo": "NomePelagem",
        "padrao": "'frajola'",
        "descricao": "Pelagem: `preto`, `branco`, `frajola`, `rajado` ou `laranja`."
      },
      {
        "nome": "cor",
        "tipo": "string",
        "padrao": "''",
        "descricao": "Cor personalizada do pelo (vazio = usa a cor da pelagem)."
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
  "gato-pulando-muro.ts": {
    "pasta": "src/app/gatinhos",
    "fonte": "import { Component, ElementRef, inject, input, signal } from '@angular/core';\nimport { GatoPerfil, ritmoDasPatas } from '../compartilhado/gato-perfil';\nimport { NomePelagem } from '../compartilhado/cores';\nimport { criarLoop } from '../compartilhado/animacao';\n\n/**\n * 🧱 Gatinho andando e pulando um muro no meio do caminho.\n *\n * O pulo inteiro (agachar, impulso, voo, pouso e amortecer) é desenhado\n * pelo `app-gato-perfil` a partir do input `pulo` (0 → 1). Aqui só\n * controlamos o tempo e o deslocamento para a frente, que acontece\n * SÓ durante o voo (0,42 a 0,78): agachado e pousando, o gato fica parado.\n */\n@Component({\n  selector: 'app-gato-pulando-muro',\n  imports: [GatoPerfil],\n  template: `\n    <div class=\"muro\"></div>\n    <div class=\"gato\" [style.transform]=\"'translateX(' + x() + 'px)'\">\n      <app-gato-perfil [pelagem]=\"pelagem()\" [cor]=\"cor()\" [tamanho]=\"tamanho()\" [andando]=\"pulo() < 0\"\n                       [velocidade]=\"ritmo\" [pulo]=\"pulo()\" [alturaPulo]=\"alturaPulo()\" />\n    </div>\n  `,\n  styles: `\n    :host { display: block; position: relative; width: 100%; height: 100%; overflow: hidden; }\n    .muro {\n      position: absolute; left: 50%; bottom: 0; width: 22px; height: 46px; margin-left: -11px;\n      background: repeating-linear-gradient(#6d4c9f 0 10px, #4c2f7a 10px 12px); border-radius: 3px 3px 0 0;\n    }\n    .gato { position: absolute; left: 0; bottom: 4px; }\n  `,\n})\nexport class GatoPulandoMuro {\n  /** Pelagem: `preto`, `branco`, `frajola`, `rajado` ou `laranja`. */\n  readonly pelagem = input<NomePelagem>('branco');\n  /** Cor personalizada do pelo (vazio = usa a cor da pelagem). */\n  readonly cor = input('');\n  /** Largura do gatinho em pixels. */\n  readonly tamanho = input(90);\n  /** Velocidade da caminhada em pixels por segundo. */\n  readonly velocidade = input(45);\n  /** Altura do pulo em pixels. */\n  readonly alturaPulo = input(55);\n  /** Duração do pulo completo em segundos. */\n  readonly duracaoPulo = input(1.4);\n\n  private readonly host = inject(ElementRef).nativeElement as HTMLElement;\n  protected readonly x = signal(-120);\n  /** Progresso do pulo (0–1) ou -1 quando está só andando. */\n  protected readonly pulo = signal(-1);\n  protected ritmo = 1;\n\n  constructor() {\n    let pulou = false;\n    criarLoop((dt) => {\n      const T = this.tamanho();\n      const largura = this.host.clientWidth;\n      this.ritmo = ritmoDasPatas(this.velocidade(), T);\n      // As patas da frente ficam ~0,75 do tamanho à direita do início do desenho\n      const decolagem = largura / 2 - T * 1.3;\n      const distanciaVoo = T * 1.55;\n\n      if (this.pulo() < 0) {\n        this.x.set(this.x() + this.velocidade() * dt);\n        if (!pulou && this.x() >= decolagem) { pulou = true; this.pulo.set(0); }\n        if (this.x() > largura + 20) { this.x.set(-T - 20); pulou = false; }\n        return;\n      }\n\n      // Pulando: avança o progresso; anda para a frente só no voo\n      const antes = this.pulo();\n      const depois = Math.min(1, antes + dt / this.duracaoPulo());\n      const noVoo = (p: number) => Math.min(Math.max((p - 0.42) / 0.36, 0), 1);\n      this.x.set(this.x() + (noVoo(depois) - noVoo(antes)) * distanciaVoo);\n      this.pulo.set(depois >= 1 ? -1 : depois);\n    });\n  }\n}\n",
    "parametros": [
      {
        "nome": "pelagem",
        "tipo": "NomePelagem",
        "padrao": "'branco'",
        "descricao": "Pelagem: `preto`, `branco`, `frajola`, `rajado` ou `laranja`."
      },
      {
        "nome": "cor",
        "tipo": "string",
        "padrao": "''",
        "descricao": "Cor personalizada do pelo (vazio = usa a cor da pelagem)."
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
        "padrao": "45",
        "descricao": "Velocidade da caminhada em pixels por segundo."
      },
      {
        "nome": "alturaPulo",
        "tipo": "number",
        "padrao": "55",
        "descricao": "Altura do pulo em pixels."
      },
      {
        "nome": "duracaoPulo",
        "tipo": "number",
        "padrao": "1.4",
        "descricao": "Duração do pulo completo em segundos."
      }
    ]
  },
  "gato-pulando.ts": {
    "pasta": "src/app/gatinhos",
    "fonte": "import { Component, input } from '@angular/core';\nimport { GatoFrente } from '../compartilhado/gato-frente';\nimport { NomePelagem } from '../compartilhado/cores';\n\n/**\n * 🦘 Gatinho pulando sem parar, com efeito de \"massinha\":\n * ele achata ao tocar o chão e estica no ar (squash & stretch).\n * A sombra diminui quando ele está lá em cima.\n */\n@Component({\n  selector: 'app-gato-pulando',\n  imports: [GatoFrente],\n  template: `\n    <div class=\"pulo\" [style.--altura]=\"-altura() + 'px'\" [style.--duracao]=\"duracao() + 's'\">\n      <app-gato-frente [pelagem]=\"pelagem()\" [cor]=\"cor()\" [tamanho]=\"tamanho()\" [olharY]=\"-0.6\" />\n    </div>\n    <div class=\"sombra\" [style.--duracao]=\"duracao() + 's'\"></div>\n  `,\n  styles: `\n    :host { display: flex; flex-direction: column; align-items: center; justify-content: flex-end; width: 100%; height: 100%; padding-bottom: 12px; box-sizing: border-box; }\n    .pulo { transform-origin: 50% 100%; animation: pular var(--duracao) cubic-bezier(.3, 0, .7, 1) infinite; }\n    .sombra { width: 70px; height: 10px; border-radius: 50%; background: rgba(0,0,0,.18); animation: sombra var(--duracao) cubic-bezier(.3, 0, .7, 1) infinite; }\n    @keyframes pular {\n      0%, 100% { transform: translateY(0) scale(1.15, .85); }   /* achatado no chão */\n      15% { transform: translateY(0) scale(.9, 1.1); }         /* impulso */\n      50% { transform: translateY(var(--altura)) scale(1); }   /* topo do pulo */\n      85% { transform: translateY(0) scale(.95, 1.05); }\n    }\n    @keyframes sombra { 0%, 100% { transform: scale(1); } 50% { transform: scale(.5); opacity: .5; } }\n  `,\n})\nexport class GatoPulando {\n  /** Pelagem: `preto`, `branco`, `frajola`, `rajado` ou `laranja`. */\n  readonly pelagem = input<NomePelagem>('rajado');\n  /** Cor personalizada do pelo (vazio = usa a cor da pelagem). */\n  readonly cor = input('');\n  /** Largura do gatinho em pixels. */\n  readonly tamanho = input(64);\n  /** Altura do pulo em pixels. */\n  readonly altura = input(60);\n  /** Segundos de cada pulo completo. */\n  readonly duracao = input(1);\n}\n",
    "parametros": [
      {
        "nome": "pelagem",
        "tipo": "NomePelagem",
        "padrao": "'rajado'",
        "descricao": "Pelagem: `preto`, `branco`, `frajola`, `rajado` ou `laranja`."
      },
      {
        "nome": "cor",
        "tipo": "string",
        "padrao": "''",
        "descricao": "Cor personalizada do pelo (vazio = usa a cor da pelagem)."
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
    "fonte": "import { Component, ElementRef, inject, input, signal } from '@angular/core';\nimport { GatoPerfil, Marcha, marchaPara, ritmoDasPatas } from '../compartilhado/gato-perfil';\nimport { criarLoop, lerp } from '../compartilhado/animacao';\nimport { NomePelagem } from '../compartilhado/cores';\n\n/**\n * 🖱️ Gatinho que segue o mouse dentro da caixa.\n *\n * 1. `(mousemove)` guarda a posição do mouse (o \"alvo\").\n * 2. A cada quadro, o gato anda uma fração do caminho até o alvo\n *    (interpolação linear), o que deixa o movimento suave.\n * 3. Se andar para a esquerda, o desenho é espelhado.\n */\n@Component({\n  selector: 'app-gato-segue-mouse',\n  imports: [GatoPerfil],\n  host: { '(mousemove)': 'aoMoverMouse($event)' },\n  template: `\n    <div\n      class=\"gato\"\n      [style.transform]=\"'translate(' + x() + 'px,' + y() + 'px) scaleX(' + (olhandoEsquerda() ? -1 : 1) + ')'\"\n    >\n      <app-gato-perfil [pelagem]=\"pelagem()\" [cor]=\"cor()\" [tamanho]=\"tamanho()\" [andando]=\"andando()\" [marcha]=\"marcha()\" [velocidade]=\"ritmo()\" />\n    </div>\n    <p class=\"dica\">Mexa o mouse aqui dentro 👆</p>\n  `,\n  styles: `\n    :host { display: block; position: relative; width: 100%; height: 100%; overflow: hidden; cursor: crosshair; }\n    .gato { position: absolute; left: 0; top: 0; pointer-events: none; }\n    .dica { position: absolute; bottom: 4px; width: 100%; text-align: center; margin: 0; font-size: 12px; color: #6b5a8a; }\n  `,\n})\nexport class GatoSegueMouse {\n  /** Pelagem: `preto`, `branco`, `frajola`, `rajado` ou `laranja`. */\n  readonly pelagem = input<NomePelagem>('frajola');\n  /** Cor personalizada do pelo (vazio = usa a cor da pelagem). */\n  readonly cor = input('');\n  /** Largura do gatinho em pixels. */\n  readonly tamanho = input(70);\n  /** Fração do caminho percorrida a cada quadro (0,01 = preguiçoso, 0,3 = apressado). */\n  readonly suavidade = input(0.06);\n\n  private readonly host = inject(ElementRef<HTMLElement>).nativeElement as HTMLElement;\n  private alvo = { x: 40, y: 40 };\n\n  protected readonly x = signal(40);\n  protected readonly y = signal(40);\n  protected readonly andando = signal(false);\n  protected readonly olhandoEsquerda = signal(false);\n  protected readonly marcha = signal<Marcha>('andar');\n  protected readonly ritmo = signal(1);\n\n  constructor() {\n    criarLoop((dt) => {\n      // Centraliza o gato no ponteiro\n      const destinoX = this.alvo.x - this.tamanho() / 2;\n      const destinoY = this.alvo.y - this.tamanho() * 0.34;\n      const dx = destinoX - this.x();\n\n      const antesX = this.x();\n      const antesY = this.y();\n      this.x.set(lerp(antesX, destinoX, this.suavidade()));\n      this.y.set(lerp(antesY, destinoY, this.suavidade()));\n      // Velocidade deste quadro (px/s) decide se ele anda ou trota\n      if (dt > 0) this.ajustarPassada(Math.hypot(this.x() - antesX, this.y() - antesY) / dt);\n      this.andando.set(Math.hypot(dx, destinoY - this.y()) > 3);\n      if (Math.abs(dx) > 2) this.olhandoEsquerda.set(dx < 0);\n    });\n  }\n\n  protected aoMoverMouse(evento: MouseEvent): void {\n    const caixa = this.host.getBoundingClientRect();\n    this.alvo = { x: evento.clientX - caixa.left, y: evento.clientY - caixa.top };\n  }\n\n  /** Escolhe passada e ritmo das patas a partir da velocidade atual (px/s). */\n  private ajustarPassada(pxPorSegundo: number): void {\n    const marcha: Marcha = marchaPara(pxPorSegundo, this.tamanho());\n    this.marcha.set(marcha);\n    this.ritmo.set(ritmoDasPatas(pxPorSegundo, this.tamanho(), marcha));\n  }\n}\n",
    "parametros": [
      {
        "nome": "pelagem",
        "tipo": "NomePelagem",
        "padrao": "'frajola'",
        "descricao": "Pelagem: `preto`, `branco`, `frajola`, `rajado` ou `laranja`."
      },
      {
        "nome": "cor",
        "tipo": "string",
        "padrao": "''",
        "descricao": "Cor personalizada do pelo (vazio = usa a cor da pelagem)."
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
    "fonte": "import { Component, ElementRef, inject, input, signal } from '@angular/core';\nimport { GatoPerfil } from '../compartilhado/gato-perfil';\nimport { limitar } from '../compartilhado/animacao';\nimport { NomePelagem } from '../compartilhado/cores';\n\n/**\n * 🎮 Gatinho controlado pelas SETAS do teclado (ou W A S D).\n *\n * A caixa recebe foco (`tabindex=\"0\"`) e escuta `keydown`.\n * Cada tecla move o gato `passo` pixels, sem deixar sair da caixa.\n */\n@Component({\n  selector: 'app-gato-setas',\n  imports: [GatoPerfil],\n  host: { tabindex: '0', '(keydown)': 'aoTeclar($event)', '(blur)': 'andando.set(false)' },\n  template: `\n    <div class=\"gato\" [style.transform]=\"'translate(' + x() + 'px,' + y() + 'px) scaleX(' + (esquerda() ? -1 : 1) + ')'\">\n      <app-gato-perfil [pelagem]=\"pelagem()\" [cor]=\"cor()\" [tamanho]=\"tamanho()\" [andando]=\"andando()\" [velocidade]=\"2\" />\n    </div>\n    <p class=\"dica\">Clique aqui e use ← ↑ → ↓ ou W A S D</p>\n  `,\n  styles: `\n    :host { display: block; position: relative; width: 100%; height: 100%; overflow: hidden; outline: none; }\n    :host(:focus) { box-shadow: inset 0 0 0 3px #f4a26166; border-radius: 12px; }\n    .gato { position: absolute; left: 0; top: 0; transition: transform .12s linear; }\n    .dica { position: absolute; bottom: 4px; width: 100%; text-align: center; margin: 0; font-size: 12px; color: #6b5a8a; }\n  `,\n})\nexport class GatoSetas {\n  /** Pelagem: `preto`, `branco`, `frajola`, `rajado` ou `laranja`. */\n  readonly pelagem = input<NomePelagem>('frajola');\n  /** Cor personalizada do pelo (vazio = usa a cor da pelagem). */\n  readonly cor = input('');\n  /** Largura do gatinho em pixels. */\n  readonly tamanho = input(64);\n  /** Quantos pixels o gato anda a cada tecla. */\n  readonly passo = input(18);\n\n  private readonly host = inject(ElementRef).nativeElement as HTMLElement;\n  private paradaTimer?: ReturnType<typeof setTimeout>;\n\n  protected readonly x = signal(30);\n  protected readonly y = signal(50);\n  protected readonly andando = signal(false);\n  protected readonly esquerda = signal(false);\n\n  /** Mapa tecla → direção [dx, dy]. */\n  private readonly direcoes: Record<string, [number, number]> = {\n    ArrowLeft: [-1, 0], a: [-1, 0],\n    ArrowRight: [1, 0], d: [1, 0],\n    ArrowUp: [0, -1], w: [0, -1],\n    ArrowDown: [0, 1], s: [0, 1],\n  };\n\n  protected aoTeclar(evento: KeyboardEvent): void {\n    const dir = this.direcoes[evento.key.length === 1 ? evento.key.toLowerCase() : evento.key];\n    if (!dir) return;\n    evento.preventDefault(); // evita rolar a página com as setas\n\n    const larguraMax = this.host.clientWidth - this.tamanho();\n    const alturaMax = this.host.clientHeight - this.tamanho() * 0.7;\n    this.x.set(limitar(this.x() + dir[0] * this.passo(), 0, larguraMax));\n    this.y.set(limitar(this.y() + dir[1] * this.passo(), 0, alturaMax));\n    if (dir[0] !== 0) this.esquerda.set(dir[0] < 0);\n\n    this.andando.set(true);\n    clearTimeout(this.paradaTimer);\n    this.paradaTimer = setTimeout(() => this.andando.set(false), 200);\n  }\n}\n",
    "parametros": [
      {
        "nome": "pelagem",
        "tipo": "NomePelagem",
        "padrao": "'frajola'",
        "descricao": "Pelagem: `preto`, `branco`, `frajola`, `rajado` ou `laranja`."
      },
      {
        "nome": "cor",
        "tipo": "string",
        "padrao": "''",
        "descricao": "Cor personalizada do pelo (vazio = usa a cor da pelagem)."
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
  "gato-telhado-lua.ts": {
    "pasta": "src/app/gatinhos",
    "fonte": "import { Component, computed, input } from '@angular/core';\nimport { NomePelagem, montarPelagem } from '../compartilhado/cores';\nimport { aleatorio } from '../compartilhado/animacao';\n\n/**\n * 🌙 Silhueta de gatinho sentado de costas no telhado, olhando a lua.\n * O rabo pendurado balança devagar e as estrelas piscam.\n */\n@Component({\n  selector: 'app-gato-telhado-lua',\n  template: `\n    @for (e of estrelas; track $index) {\n      <span class=\"estrela\" [style.left.%]=\"e.x\" [style.top.%]=\"e.y\" [style.animation-delay.s]=\"e.atraso\"></span>\n    }\n    <svg class=\"cena\" viewBox=\"0 0 200 110\" preserveAspectRatio=\"xMidYMax meet\" aria-hidden=\"true\">\n      <!-- lua cheia bem atrás do gato -->\n      <circle class=\"lua\" cx=\"100\" cy=\"52\" r=\"36\" fill=\"#fdf4c7\" />\n      <!-- telhado -->\n      <path d=\"M0 90 L200 80 L200 110 L0 110 Z\" fill=\"#120a1f\" />\n      <!-- gato de costas: corpo em gota, cabeça, orelhas -->\n      <g [attr.fill]=\"p().cor\">\n        <path d=\"M86 86 C80 70 84 52 96 48 C108 52 112 70 106 86 Z\" />\n        <circle cx=\"96\" cy=\"42\" r=\"10\" />\n        <path d=\"M87 38 L88 26 L95 34 Z M97 34 L104 26 L105 38 Z\" />\n      </g>\n      <!-- rabo pendurado pela beira do telhado -->\n      <g transform=\"translate(104 84)\">\n        <path class=\"rabo\" d=\"M0 0 C10 2 14 10 12 24 C11 30 14 34 18 34\" [attr.stroke]=\"p().cor\" stroke-width=\"5\" fill=\"none\" stroke-linecap=\"round\" />\n      </g>\n    </svg>\n  `,\n  styles: `\n    :host { display: block; position: relative; width: 100%; height: 100%; overflow: hidden; background: linear-gradient(#1b0f33, #3b1f66); }\n    .lua { filter: drop-shadow(0 0 14px #fdf4c7aa); }\n    .cena { position: absolute; left: 0; bottom: 0; width: 100%; height: 100%; }\n    .rabo { transform-box: view-box; transform-origin: 0 0; animation: balancar 3s ease-in-out infinite alternate; }\n    .estrela { position: absolute; width: 3px; height: 3px; border-radius: 50%; background: #fff; animation: brilhar 2s ease-in-out infinite; }\n    @keyframes balancar { from { transform: rotate(-10deg); } to { transform: rotate(12deg); } }\n    @keyframes brilhar { 0%, 100% { opacity: .2; } 50% { opacity: 1; } }\n  `,\n})\nexport class GatoTelhadoLua {\n  /** Pelagem (o desenho é uma silhueta, então só a cor principal aparece). */\n  readonly pelagem = input<NomePelagem>('preto');\n  /** Cor personalizada da silhueta (vazio = cor da pelagem). */\n  readonly cor = input('');\n\n  protected readonly p = computed(() => montarPelagem(this.pelagem(), this.cor()));\n  protected readonly estrelas = Array.from({ length: 18 }, () => ({ x: aleatorio(2, 98), y: aleatorio(2, 55), atraso: -aleatorio(0, 2) }));\n}\n",
    "parametros": [
      {
        "nome": "pelagem",
        "tipo": "NomePelagem",
        "padrao": "'preto'",
        "descricao": "Pelagem (o desenho é uma silhueta, então só a cor principal aparece)."
      },
      {
        "nome": "cor",
        "tipo": "string",
        "padrao": "''",
        "descricao": "Cor personalizada da silhueta (vazio = cor da pelagem)."
      }
    ]
  },
  "gatos-pulam-botao.ts": {
    "pasta": "src/app/gatinhos",
    "fonte": "import { Component, input, signal } from '@angular/core';\nimport { GatoFrente } from '../compartilhado/gato-frente';\nimport { NomePelagem, pelagemAleatoria } from '../compartilhado/cores';\nimport { aleatorio } from '../compartilhado/animacao';\n\n/** Um gatinho que saltou do botão. */\ninterface Salto {\n  id: number;\n  pelagem: NomePelagem;\n  dx: number; // deslocamento horizontal final (px)\n  altura: number; // altura do pulo (px, negativo = para cima)\n  giro: number; // rotação final (graus)\n}\n\n/**\n * 🎉 Botão que solta gatinhos pulando a cada clique, como confete.\n *\n * Cada clique cria `quantidade` saltos com direção, altura e cor\n * sorteadas. O caminho em arco é feito por `@keyframes` usando\n * variáveis CSS (`--dx`, `--altura`, `--giro`) definidas por gato.\n */\n@Component({\n  selector: 'app-gatos-pulam-botao',\n  imports: [GatoFrente],\n  template: `\n    <div class=\"palco\">\n      @for (s of saltos(); track s.id) {\n        <span class=\"saltador\" [style.--dx.px]=\"s.dx\" [style.--altura.px]=\"s.altura\" [style.--giro.deg]=\"s.giro\">\n          <app-gato-frente [pelagem]=\"s.pelagem\" [tamanho]=\"tamanho()\" />\n        </span>\n      }\n      <button type=\"button\" (click)=\"soltarGatinhos()\">{{ texto() }}</button>\n    </div>\n  `,\n  styles: `\n    :host { display: flex; align-items: center; justify-content: center; width: 100%; height: 100%; }\n    .palco { position: relative; }\n    button {\n      position: relative; z-index: 1; padding: 12px 22px; border: none; border-radius: 999px;\n      background: #2a9d8f; color: #fff; font: 600 16px inherit; cursor: pointer; box-shadow: 0 4px 0 #1f776c;\n    }\n    button:active { transform: translateY(3px); box-shadow: 0 1px 0 #1f776c; }\n    .saltador { position: absolute; left: 50%; top: 0; margin-left: -20px; pointer-events: none; animation: pular 1.1s ease-out forwards; }\n    @keyframes pular {\n      0% { transform: translate(0, 10px) scale(.2); opacity: 0; }\n      15% { opacity: 1; }\n      50% { transform: translate(calc(var(--dx) * .6), var(--altura)) scale(1) rotate(calc(var(--giro) / 2)); }\n      100% { transform: translate(var(--dx), 60px) scale(.8) rotate(var(--giro)); opacity: 0; }\n    }\n  `,\n})\nexport class GatosPulamBotao {\n  /** Texto do botão. */\n  readonly texto = input('Clique e solte os gatinhos!');\n  /** Quantos gatinhos pulam a cada clique. */\n  readonly quantidade = input(6);\n  /** Largura de cada gatinho em pixels. */\n  readonly tamanho = input(40);\n\n  protected readonly saltos = signal<Salto[]>([]);\n  private proximoId = 0;\n\n  protected soltarGatinhos(): void {\n    const novos: Salto[] = Array.from({ length: this.quantidade() }, () => ({\n      id: this.proximoId++,\n      pelagem: pelagemAleatoria(),\n      dx: aleatorio(-160, 160),\n      altura: aleatorio(-110, -50),\n      giro: aleatorio(-180, 180),\n    }));\n    this.saltos.update((lista) => [...lista, ...novos]);\n\n    // Remove esses gatinhos quando a animação terminar\n    const ids = new Set(novos.map((s) => s.id));\n    setTimeout(() => this.saltos.update((lista) => lista.filter((s) => !ids.has(s.id))), 1200);\n  }\n}\n",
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
  "mini-arrastar.ts": {
    "pasta": "src/app/gatinhos",
    "fonte": "import { Component, ElementRef, inject, input, signal } from '@angular/core';\nimport { MiniGato } from '../compartilhado/mini-gato';\nimport { NomePelagem } from '../compartilhado/cores';\nimport { AcaoMini } from '../compartilhado/pixel-gato';\nimport { criarLoop } from '../compartilhado/animacao';\n\n/**\n * ✋ Arraste o gatinho! Segurando, ele fica arrepiado; ao soltar, ele cai\n * (gravidade) e pousa de pé, depois senta e se lambe para disfarçar.\n */\n@Component({\n  selector: 'app-mini-arrastar',\n  imports: [MiniGato],\n  host: { '(pointermove)': 'mover($event)', '(pointerup)': 'soltar()', '(pointerleave)': 'soltar()' },\n  template: `\n    <div class=\"gato\" [style.transform]=\"'translate(' + x() + 'px,' + y() + 'px)'\" (pointerdown)=\"pegar($event)\">\n      <app-mini-gato [acao]=\"acao()\" [quadro]=\"acao() === 'pular' ? 5 : -1\" [pelagem]=\"pelagem()\" [tamanho]=\"tamanho()\" />\n    </div>\n    <p>arraste o gatinho e solte lá em cima</p>\n  `,\n  styles: `\n    :host { display: block; position: relative; width: 100%; height: 100%; overflow: hidden; touch-action: none; }\n    .gato { position: absolute; left: 0; top: 0; cursor: grab; }\n    p { position: absolute; top: 6px; width: 100%; text-align: center; margin: 0; font-size: 12px; color: #6b5a8a; pointer-events: none; }\n  `,\n})\nexport class MiniArrastar {\n  /** Pelagem: `preto`, `branco`, `frajola`, `rajado` ou `laranja`. */\n  readonly pelagem = input<NomePelagem>('laranja');\n  /** Largura do gatinho em pixels. */\n  readonly tamanho = input(64);\n\n  protected readonly x = signal(120);\n  protected readonly y = signal(60);\n  protected readonly acao = signal<AcaoMini>('sentar');\n  private segurando = false;\n  private vy = 0;\n  private depoisDoPouso = 0;\n  private readonly host = inject(ElementRef).nativeElement as HTMLElement;\n\n  constructor() {\n    criarLoop((dt) => {\n      if (this.segurando) return;\n      const chao = (this.host.clientHeight || 230) - this.tamanho() * 0.69 - 8;\n      if (this.y() < chao) {\n        this.vy += 900 * dt;\n        this.y.set(Math.min(chao, this.y() + this.vy * dt));\n        this.acao.set('pular');\n        this.depoisDoPouso = 0;\n      } else {\n        this.vy = 0;\n        this.depoisDoPouso += dt;\n        this.acao.set(this.depoisDoPouso < 0.6 ? 'sentar' : this.depoisDoPouso < 3 ? 'lamber-pata' : 'sentar');\n      }\n    });\n  }\n\n  protected pegar(e: PointerEvent): void {\n    this.segurando = true;\n    this.acao.set('arrepiar');\n    e.preventDefault();\n  }\n\n  protected mover(e: PointerEvent): void {\n    if (!this.segurando) return;\n    const r = this.host.getBoundingClientRect();\n    this.x.set(e.clientX - r.left - this.tamanho() / 2);\n    this.y.set(e.clientY - r.top - this.tamanho() * 0.3);\n  }\n\n  protected soltar(): void {\n    this.segurando = false;\n  }\n}\n",
    "parametros": [
      {
        "nome": "pelagem",
        "tipo": "NomePelagem",
        "padrao": "'laranja'",
        "descricao": "Pelagem: `preto`, `branco`, `frajola`, `rajado` ou `laranja`."
      },
      {
        "nome": "tamanho",
        "tipo": "number",
        "padrao": "64",
        "descricao": "Largura do gatinho em pixels."
      }
    ]
  },
  "mini-botao-gatinho.ts": {
    "pasta": "src/app/gatinhos",
    "fonte": "import { Component, input, signal } from '@angular/core';\nimport { MiniGato } from '../compartilhado/mini-gato';\nimport { NomePelagem } from '../compartilhado/cores';\nimport { AcaoMini } from '../compartilhado/pixel-gato';\n\n/**\n * 🔘 Botão com um mini gatinho morando em cima dele.\n * - `modo=\"soneca\"`: ele dorme; ao passar o mouse acorda e senta; ao clicar, se arrepia de susto.\n * - `modo=\"vigia\"`: ele fica sentado; ao passar o mouse espreita; ao clicar, pula.\n */\n@Component({\n  selector: 'app-mini-botao-gatinho',\n  imports: [MiniGato],\n  template: `\n    <div class=\"pilar\">\n      <app-mini-gato class=\"gato\" [acao]=\"acao()\" [pelagem]=\"pelagem()\" [tamanho]=\"tamanho()\"\n        [quadro]=\"acao() === 'pular' ? quadroPulo() : -1\" [style.transform]=\"acao() === 'pular' ? 'translateY(-18px)' : ''\" />\n      <button type=\"button\" (mouseenter)=\"estado.set('perto')\" (mouseleave)=\"estado.set('longe')\" (click)=\"clicar()\">{{ rotulo() }}</button>\n    </div>\n  `,\n  styles: `\n    :host { display: grid; place-items: center; width: 100%; height: 100%; }\n    .pilar { display: flex; flex-direction: column; align-items: center; }\n    .gato { margin-bottom: -2px; transition: transform .2s; }\n    button { padding: 10px 22px; border: none; border-radius: 10px; background: #8b5cf6; color: white; font: 700 14px inherit; box-shadow: 0 4px 0 #5b3aa8; cursor: pointer; }\n    button:active { transform: translateY(3px); box-shadow: 0 1px 0 #5b3aa8; }\n  `,\n})\nexport class MiniBotaoGatinho {\n  /** `soneca` (dorme e se assusta) ou `vigia` (senta, espreita e pula). */\n  readonly modo = input<'soneca' | 'vigia'>('soneca');\n  /** Texto do botão. */\n  readonly rotulo = input('Clique');\n  /** Pelagem: `preto`, `branco`, `frajola`, `rajado` ou `laranja`. */\n  readonly pelagem = input<NomePelagem>('rajado');\n  /** Largura do gatinho em pixels. */\n  readonly tamanho = input(64);\n\n  protected readonly estado = signal<'longe' | 'perto' | 'clique'>('longe');\n  protected readonly quadroPulo = signal(0);\n  private timer?: ReturnType<typeof setInterval>;\n\n  protected acao(): AcaoMini {\n    const soneca = this.modo() === 'soneca';\n    switch (this.estado()) {\n      case 'longe': return soneca ? 'dormir' : 'sentar';\n      case 'perto': return soneca ? 'sentar' : 'espreitar';\n      default: return soneca ? 'arrepiar' : 'pular';\n    }\n  }\n\n  protected clicar(): void {\n    this.estado.set('clique');\n    clearInterval(this.timer);\n    this.quadroPulo.set(0);\n    // o pulo é tocado quadro a quadro; o susto dura um pouquinho\n    this.timer = setInterval(() => {\n      this.quadroPulo.update((q) => q + 1);\n      if (this.quadroPulo() > 9) { clearInterval(this.timer); this.estado.set('perto'); }\n    }, 90);\n  }\n}\n",
    "parametros": [
      {
        "nome": "modo",
        "tipo": "'soneca' | 'vigia'",
        "padrao": "'soneca'",
        "descricao": "`soneca` (dorme e se assusta) ou `vigia` (senta, espreita e pula)."
      },
      {
        "nome": "rotulo",
        "tipo": "string",
        "padrao": "'Clique'",
        "descricao": "Texto do botão."
      },
      {
        "nome": "pelagem",
        "tipo": "NomePelagem",
        "padrao": "'rajado'",
        "descricao": "Pelagem: `preto`, `branco`, `frajola`, `rajado` ou `laranja`."
      },
      {
        "nome": "tamanho",
        "tipo": "number",
        "padrao": "64",
        "descricao": "Largura do gatinho em pixels."
      }
    ]
  },
  "mini-cacada-rato.ts": {
    "pasta": "src/app/gatinhos",
    "fonte": "import { Component, ElementRef, inject, input, signal } from '@angular/core';\nimport { MiniGato } from '../compartilhado/mini-gato';\nimport { NomePelagem } from '../compartilhado/cores';\nimport { AcaoMini } from '../compartilhado/pixel-gato';\nimport { criarLoop } from '../compartilhado/animacao';\n\n/**\n * 🐁 Mini caçada: o gatinho espreita rebolando, dá o bote (quadros do pulo)\n * e o ratinho foge para o outro lado. Repete para sempre — o rato sempre escapa.\n */\n@Component({\n  selector: 'app-mini-cacada-rato',\n  imports: [MiniGato],\n  template: `\n    <span class=\"rato\" [style.transform]=\"'translateX(' + rato() + 'px)' + (ratoFoge() ? ' scaleX(-1)' : '')\">🐁</span>\n    <div class=\"gato\" [style.transform]=\"'translate(' + x() + 'px,' + -y() + 'px)'\">\n      <app-mini-gato [acao]=\"acao()\" [quadro]=\"quadro()\" [pelagem]=\"pelagem()\" [tamanho]=\"tamanho()\" />\n    </div>\n  `,\n  styles: `\n    :host { display: block; position: relative; width: 100%; height: 100%; overflow: hidden; }\n    .rato { position: absolute; left: 0; bottom: 14px; font-size: 18px; }\n    .gato { position: absolute; left: 0; bottom: 14px; }\n  `,\n})\nexport class MiniCacadaRato {\n  /** Pelagem: `preto`, `branco`, `frajola`, `rajado` ou `laranja`. */\n  readonly pelagem = input<NomePelagem>('frajola');\n  /** Largura do gatinho em pixels. */\n  readonly tamanho = input(64);\n\n  protected readonly x = signal(10);\n  protected readonly y = signal(0);\n  protected readonly rato = signal(260);\n  protected readonly ratoFoge = signal(false);\n  protected readonly acao = signal<AcaoMini>('espreitar');\n  protected readonly quadro = signal(-1);\n  private readonly host = inject(ElementRef).nativeElement as HTMLElement;\n\n  constructor() {\n    let etapa: 'espreita' | 'bote' | 'volta' = 'espreita', t = 0, inicio = 10;\n    criarLoop((dt) => {\n      t += dt;\n      const T = this.tamanho(), W = this.host.clientWidth || 400;\n      if (etapa === 'espreita') {\n        this.acao.set('espreitar'); this.quadro.set(-1); this.ratoFoge.set(false);\n        this.rato.set(Math.min(W - 30, inicio + T * 2.6));\n        if (t > 2) { etapa = 'bote'; t = 0; }\n      } else if (etapa === 'bote') {\n        const p = Math.min(t / 0.8, 1);\n        this.acao.set('pular'); this.quadro.set(Math.min(7, Math.floor(p * 8)));\n        const voo = Math.min(Math.max((p - 0.25) / 0.5, 0), 1);\n        this.y.set(36 * 4 * voo * (1 - voo));\n        this.x.set(inicio + voo * T * 1.4);\n        if (p > 0.3) { this.ratoFoge.set(true); this.rato.update((r) => Math.min(W - 20, r + 260 * dt)); }\n        if (p >= 1) { etapa = 'volta'; t = 0; }\n      } else {\n        this.acao.set('sentar'); this.quadro.set(-1);\n        if (t > 1.2) { inicio = this.x(); if (inicio > W - T * 3.5) inicio = 10; this.x.set(inicio); etapa = 'espreita'; t = 0; }\n      }\n    });\n  }\n}\n",
    "parametros": [
      {
        "nome": "pelagem",
        "tipo": "NomePelagem",
        "padrao": "'frajola'",
        "descricao": "Pelagem: `preto`, `branco`, `frajola`, `rajado` ou `laranja`."
      },
      {
        "nome": "tamanho",
        "tipo": "number",
        "padrao": "64",
        "descricao": "Largura do gatinho em pixels."
      }
    ]
  },
  "mini-caixa-surpresa.ts": {
    "pasta": "src/app/gatinhos",
    "fonte": "import { Component, input, signal } from '@angular/core';\nimport { MiniGato } from '../compartilhado/mini-gato';\nimport { NOMES_PELAGENS, NomePelagem } from '../compartilhado/cores';\n\n/**\n * 🎁 Caixa surpresa: clique e um mini gatinho (de pelagem sorteada) pula\n * para fora, faz uma pose e volta para dentro.\n */\n@Component({\n  selector: 'app-mini-caixa-surpresa',\n  imports: [MiniGato],\n  host: { '(click)': 'abrir()' },\n  template: `\n    <div class=\"cena\">\n      <div class=\"gato\" [class.fora]=\"aberta()\">\n        <app-mini-gato [acao]=\"aberta() ? 'miar' : 'sentar'\" [pelagem]=\"pelagem()\" [tamanho]=\"tamanho()\" />\n      </div>\n      <div class=\"tampa\" [class.aberta]=\"aberta()\"></div>\n      <div class=\"caixa\">?</div>\n    </div>\n  `,\n  styles: `\n    :host { display: grid; place-items: center; width: 100%; height: 100%; cursor: pointer; }\n    .cena { position: relative; width: 110px; height: 150px; }\n    .caixa { position: absolute; bottom: 0; width: 110px; height: 70px; background: #c084fc; border: 3px solid #5b3aa8; border-radius: 4px; display: grid; place-items: center; font: 800 30px monospace; color: #fff; z-index: 2; box-sizing: border-box; }\n    .tampa { position: absolute; bottom: 66px; left: -6px; width: 122px; height: 14px; background: #a855f7; border: 3px solid #5b3aa8; border-radius: 3px; z-index: 3; transform-origin: 0 100%; transition: transform .3s; box-sizing: border-box; }\n    .tampa.aberta { transform: rotate(-70deg); }\n    .gato { position: absolute; bottom: 20px; left: 50%; transform: translateX(-50%); z-index: 1; transition: bottom .35s cubic-bezier(.3, 1.6, .6, 1); }\n    .gato.fora { bottom: 64px; }\n  `,\n})\nexport class MiniCaixaSurpresa {\n  /** Largura do gatinho em pixels. */\n  readonly tamanho = input(72);\n\n  protected readonly aberta = signal(false);\n  protected readonly pelagem = signal<NomePelagem>('laranja');\n  private timer?: ReturnType<typeof setTimeout>;\n\n  protected abrir(): void {\n    if (this.aberta()) return;\n    this.pelagem.set(NOMES_PELAGENS[Math.floor(Math.random() * 5)]);\n    this.aberta.set(true);\n    clearTimeout(this.timer);\n    this.timer = setTimeout(() => this.aberta.set(false), 1800);\n  }\n}\n",
    "parametros": [
      {
        "nome": "tamanho",
        "tipo": "number",
        "padrao": "72",
        "descricao": "Largura do gatinho em pixels."
      }
    ]
  },
  "mini-caret-texto.ts": {
    "pasta": "src/app/gatinhos",
    "fonte": "import { Component, ElementRef, inject, input, signal, viewChild } from '@angular/core';\nimport { MiniGato } from '../compartilhado/mini-gato';\nimport { NomePelagem } from '../compartilhado/cores';\nimport { AcaoMini } from '../compartilhado/pixel-gato';\nimport { criarLoop } from '../compartilhado/animacao';\n\n/**\n * ✏️ Um mini gatinho anda em cima do campo de texto e para exatamente em\n * cima do cursor de digitação. Para achar a posição do cursor, o texto antes\n * dele é medido num `<canvas>` com a mesma fonte do campo.\n */\n@Component({\n  selector: 'app-mini-caret-texto',\n  imports: [MiniGato],\n  template: `\n    <div class=\"campo\">\n      <app-mini-gato class=\"gato\" [style.transform]=\"'translateX(' + x() + 'px)'\" [acao]=\"acao()\" [pelagem]=\"pelagem()\" [tamanho]=\"tamanho()\" [espelhar]=\"esquerda()\" />\n      <input #campo value=\"Miau! Digite aqui\" (input)=\"medir()\" (click)=\"medir()\" (keyup)=\"medir()\" />\n    </div>\n  `,\n  styles: `\n    :host { display: grid; place-items: center; width: 100%; height: 100%; }\n    .campo { position: relative; width: 86%; padding-top: 34px; }\n    .gato { position: absolute; left: 0; top: 0; }\n    input { width: 100%; box-sizing: border-box; padding: 8px 10px; border: 2px solid #b9a3dd; border-radius: 8px; font: 15px monospace; }\n  `,\n})\nexport class MiniCaretTexto {\n  /** Pelagem: `preto`, `branco`, `frajola`, `rajado` ou `laranja`. */\n  readonly pelagem = input<NomePelagem>('preto');\n  /** Largura do gatinho em pixels. */\n  readonly tamanho = input(44);\n\n  private readonly campo = viewChild.required<ElementRef<HTMLInputElement>>('campo');\n  private readonly canvas = document.createElement('canvas').getContext('2d')!;\n  private alvo = 0;\n  protected readonly x = signal(0);\n  protected readonly esquerda = signal(false);\n  protected readonly acao = signal<AcaoMini>('sentar');\n\n  constructor() {\n    criarLoop((dt) => {\n      const d = this.alvo - this.x();\n      if (Math.abs(d) < 2) return this.acao.set('abanar-rabo');\n      const trotando = Math.abs(d) > this.tamanho();\n      this.acao.set(trotando ? 'trotar' : 'andar');\n      this.esquerda.set(d < 0);\n      const v = (trotando ? 0.87 : 0.34) * this.tamanho() * 1.6;\n      this.x.update((x) => x + Math.sign(d) * Math.min(Math.abs(d), v * dt));\n    });\n    queueMicrotask(() => this.medir());\n  }\n\n  protected medir(): void {\n    const el = this.campo().nativeElement;\n    const estilo = getComputedStyle(el);\n    this.canvas.font = `${estilo.fontSize} ${estilo.fontFamily}`;\n    const antes = el.value.slice(0, el.selectionStart ?? el.value.length);\n    const larguraTexto = this.canvas.measureText(antes).width;\n    this.alvo = 10 + larguraTexto - el.scrollLeft - this.tamanho() * 0.75;\n  }\n}\n",
    "parametros": [
      {
        "nome": "pelagem",
        "tipo": "NomePelagem",
        "padrao": "'preto'",
        "descricao": "Pelagem: `preto`, `branco`, `frajola`, `rajado` ou `laranja`."
      },
      {
        "nome": "tamanho",
        "tipo": "number",
        "padrao": "44",
        "descricao": "Largura do gatinho em pixels."
      }
    ]
  },
  "mini-carregando.ts": {
    "pasta": "src/app/gatinhos",
    "fonte": "import { Component, input, signal } from '@angular/core';\nimport { MiniGato } from '../compartilhado/mini-gato';\nimport { NomePelagem } from '../compartilhado/cores';\nimport { criarLoop } from '../compartilhado/animacao';\n\n/**\n * ⏳ Barra de carregamento com um gatinho andando na ponta do progresso.\n * Quando chega em 100%, ele senta, lambe a pata e tudo recomeça.\n */\n@Component({\n  selector: 'app-mini-carregando',\n  imports: [MiniGato],\n  template: `\n    <div class=\"barra\">\n      <div class=\"cheio\" [style.width.%]=\"progresso()\"></div>\n      <app-mini-gato class=\"gato\" [style.left.%]=\"progresso()\" [acao]=\"progresso() >= 100 ? 'lamber-pata' : 'andar'\"\n        [pelagem]=\"pelagem()\" [tamanho]=\"tamanho()\" />\n    </div>\n    <p>{{ progresso() >= 100 ? 'Pronto! 🐾' : 'Carregando ' + progresso().toFixed(0) + '%' }}</p>\n  `,\n  styles: `\n    :host { display: flex; flex-direction: column; justify-content: center; width: 100%; height: 100%; padding: 0 28px; box-sizing: border-box; }\n    .barra { position: relative; height: 12px; border-radius: 6px; background: #d9cdee; }\n    .cheio { height: 100%; border-radius: 6px; background: linear-gradient(90deg, #8b5cf6, #c084fc); }\n    .gato { position: absolute; bottom: 8px; transform: translateX(-75%); }\n    p { margin: 14px 0 0; text-align: center; font: 700 13px monospace; color: #5b4a7a; }\n  `,\n})\nexport class MiniCarregando {\n  /** Pelagem: `preto`, `branco`, `frajola`, `rajado` ou `laranja`. */\n  readonly pelagem = input<NomePelagem>('frajola');\n  /** Largura do gatinho em pixels. */\n  readonly tamanho = input(48);\n  /** Segundos para ir de 0 a 100%. */\n  readonly duracao = input(6);\n\n  protected readonly progresso = signal(0);\n\n  constructor() {\n    let pausa = 0;\n    criarLoop((dt) => {\n      if (this.progresso() >= 100) {\n        pausa += dt;\n        if (pausa > 2.4) { pausa = 0; this.progresso.set(0); }\n        return;\n      }\n      this.progresso.update((p) => Math.min(100, p + (100 / this.duracao()) * dt));\n    });\n  }\n}\n",
    "parametros": [
      {
        "nome": "pelagem",
        "tipo": "NomePelagem",
        "padrao": "'frajola'",
        "descricao": "Pelagem: `preto`, `branco`, `frajola`, `rajado` ou `laranja`."
      },
      {
        "nome": "tamanho",
        "tipo": "number",
        "padrao": "48",
        "descricao": "Largura do gatinho em pixels."
      },
      {
        "nome": "duracao",
        "tipo": "number",
        "padrao": "6",
        "descricao": "Segundos para ir de 0 a 100%."
      }
    ]
  },
  "mini-chuva.ts": {
    "pasta": "src/app/gatinhos",
    "fonte": "import { Component, ElementRef, inject, input, signal } from '@angular/core';\nimport { MiniGato } from '../compartilhado/mini-gato';\nimport { NOMES_PELAGENS, NomePelagem } from '../compartilhado/cores';\nimport { AcaoMini } from '../compartilhado/pixel-gato';\nimport { criarLoop } from '../compartilhado/animacao';\n\n/** Um gatinho da chuva. */\ninterface Pingo { id: number; x: number; y: number; vy: number; pelagem: NomePelagem; acao: AcaoMini; t: number; esquerda: boolean }\n\n/**\n * 🌧️ Chuva de mini gatinhos: eles caem (gravidade), pousam de pé (quadros\n * do pouso), e saem trotando para um dos lados.\n */\n@Component({\n  selector: 'app-mini-chuva',\n  imports: [MiniGato],\n  template: `\n    @for (p of pingos(); track p.id) {\n      <app-mini-gato class=\"g\" [style.transform]=\"'translate(' + p.x + 'px,' + p.y + 'px)'\"\n        [acao]=\"p.acao\" [quadro]=\"p.acao === 'pular' ? (p.vy > 0 ? 5 : 6) : -1\" [pelagem]=\"p.pelagem\" [tamanho]=\"tamanho()\" [espelhar]=\"p.esquerda\" />\n    }\n  `,\n  styles: `\n    :host { display: block; position: relative; width: 100%; height: 100%; overflow: hidden; }\n    .g { position: absolute; left: 0; top: 0; }\n  `,\n})\nexport class MiniChuva {\n  /** Largura de cada gatinho em pixels. */\n  readonly tamanho = input(40);\n  /** Gatinhos por segundo. */\n  readonly intensidade = input(1.6);\n\n  protected readonly pingos = signal<Pingo[]>([]);\n  private readonly host = inject(ElementRef).nativeElement as HTMLElement;\n\n  constructor() {\n    let id = 0, acumulado = 0;\n    criarLoop((dt) => {\n      const W = this.host.clientWidth || 400, H = this.host.clientHeight || 230, T = this.tamanho();\n      const chao = H - T * 0.69 - 6;\n      acumulado += dt * this.intensidade();\n      const lista = this.pingos().map((p) => ({ ...p }));\n      while (acumulado > 1) {\n        acumulado--;\n        lista.push({ id: id++, x: Math.random() * (W - T), y: -T, vy: 0, pelagem: NOMES_PELAGENS[id % 5], acao: 'pular', t: 0, esquerda: Math.random() < 0.5 });\n      }\n      for (const p of lista) {\n        if (p.acao === 'pular') {\n          p.vy += 700 * dt; p.y += p.vy * dt;\n          if (p.y >= chao) { p.y = chao; p.vy = 0; p.t += dt; if (p.t > 0.25) p.acao = 'trotar'; }\n        } else p.x += (p.esquerda ? -1 : 1) * 0.87 * T * dt;\n      }\n      this.pingos.set(lista.filter((p) => p.x > -T && p.x < W).slice(-40));\n    });\n  }\n}\n",
    "parametros": [
      {
        "nome": "tamanho",
        "tipo": "number",
        "padrao": "40",
        "descricao": "Largura de cada gatinho em pixels."
      },
      {
        "nome": "intensidade",
        "tipo": "number",
        "padrao": "1.6",
        "descricao": "Gatinhos por segundo."
      }
    ]
  },
  "mini-contador.ts": {
    "pasta": "src/app/gatinhos",
    "fonte": "import { Component, computed, input, signal } from '@angular/core';\nimport { AcaoMini, MiniGato } from '../compartilhado/mini-gato';\nimport { NOMES_PELAGENS } from '../compartilhado/cores';\n\n/** Ações que os gatinhos da prateleira sorteiam. */\nconst QUIETOS: AcaoMini[] = ['sentar', 'abanar-rabo', 'lamber-pata', 'dormir', 'amassar', 'lavar-rosto', 'bocejar', 'deitar'];\n\n/**\n * ➕ Contador de cliques com gatinhos: cada clique no botão coloca mais um\n * mini gato na prateleira, com pelagem e ação sorteadas. \"Zerar\" esvazia.\n */\n@Component({\n  selector: 'app-mini-contador',\n  imports: [MiniGato],\n  template: `\n    <div class=\"prateleira\">\n      @for (g of gatos(); track $index) {\n        <app-mini-gato class=\"entra\" [acao]=\"g.acao\" [pelagem]=\"g.pelagem\" [tamanho]=\"tamanho()\" [espelhar]=\"g.espelhar\" />\n      }\n    </div>\n    <div class=\"controles\">\n      <button type=\"button\" (click)=\"mais()\">+1 gatinho</button>\n      <button type=\"button\" class=\"zerar\" (click)=\"gatos.set([])\">zerar</button>\n      <span>{{ total() }} {{ total() === 1 ? 'gato' : 'gatos' }}</span>\n    </div>\n  `,\n  styles: `\n    :host { display: flex; flex-direction: column; justify-content: center; gap: 10px; width: 100%; height: 100%; padding: 10px; box-sizing: border-box; }\n    .prateleira { display: flex; flex-wrap: wrap; align-content: flex-end; min-height: 120px; border-bottom: 6px solid #8b5cf6; padding: 0 4px; }\n    .entra { animation: cai .35s cubic-bezier(.3, 1.5, .6, 1); }\n    @keyframes cai { from { transform: translateY(-40px); opacity: 0; } }\n    .controles { display: flex; gap: 8px; align-items: center; justify-content: center; }\n    button { padding: 6px 12px; border: none; border-radius: 8px; background: #8b5cf6; color: #fff; font: 700 13px inherit; cursor: pointer; }\n    .zerar { background: #c9b6ea; color: #4c2f86; }\n    span { font: 700 13px monospace; color: #4c2f86; }\n  `,\n})\nexport class MiniContador {\n  /** Largura de cada gatinho em pixels. */\n  readonly tamanho = input(40);\n  /** Máximo de gatinhos na prateleira. */\n  readonly maximo = input(24);\n\n  protected readonly gatos = signal<{ acao: AcaoMini; pelagem: (typeof NOMES_PELAGENS)[number]; espelhar: boolean }[]>([]);\n  protected readonly total = computed(() => this.gatos().length);\n\n  protected mais(): void {\n    const n = this.gatos().length;\n    if (n >= this.maximo()) return;\n    this.gatos.update((l) => [...l, {\n      acao: QUIETOS[Math.floor(Math.random() * QUIETOS.length)],\n      pelagem: NOMES_PELAGENS[n % 5],\n      espelhar: Math.random() < 0.5,\n    }]);\n  }\n}\n",
    "parametros": [
      {
        "nome": "tamanho",
        "tipo": "number",
        "padrao": "40",
        "descricao": "Largura de cada gatinho em pixels."
      },
      {
        "nome": "maximo",
        "tipo": "number",
        "padrao": "24",
        "descricao": "Máximo de gatinhos na prateleira."
      }
    ]
  },
  "mini-controle.ts": {
    "pasta": "src/app/gatinhos",
    "fonte": "import { Component, input, signal } from '@angular/core';\nimport { ACOES, AcaoMini, MiniGato } from '../compartilhado/mini-gato';\nimport { NOMES_PELAGENS, NomePelagem } from '../compartilhado/cores';\n\n/**\n * 🎮 Controle remoto de gatinho: um botão para cada ação e um para cada\n * pelagem. Bom para experimentar todas as ações do `app-mini-gato`.\n */\n@Component({\n  selector: 'app-mini-controle',\n  imports: [MiniGato],\n  template: `\n    <div class=\"palco\"><app-mini-gato [acao]=\"acao()\" [pelagem]=\"pelagem()\" [tamanho]=\"tamanho()\" /></div>\n    <div class=\"botoes\">\n      @for (a of acoes; track a) {\n        <button type=\"button\" [class.ativo]=\"a === acao()\" (click)=\"acao.set(a)\">{{ a }}</button>\n      }\n    </div>\n    <div class=\"botoes\">\n      @for (p of pelagens; track p) {\n        <button type=\"button\" [class.ativo]=\"p === pelagem()\" (click)=\"pelagem.set(p)\">{{ p }}</button>\n      }\n    </div>\n  `,\n  styles: `\n    :host { display: flex; flex-direction: column; align-items: center; gap: 6px; width: 100%; height: 100%; padding: 8px; box-sizing: border-box; }\n    .palco { flex: 1; display: grid; place-items: end center; }\n    .botoes { display: flex; flex-wrap: wrap; justify-content: center; gap: 4px; }\n    button { padding: 3px 7px; border: 1px solid #b9a3dd; border-radius: 6px; background: #fff; color: #4c2f86; font: 600 11px monospace; cursor: pointer; }\n    button.ativo { background: #8b5cf6; color: #fff; border-color: #8b5cf6; }\n  `,\n})\nexport class MiniControle {\n  /** Largura do gatinho em pixels. */\n  readonly tamanho = input(96);\n\n  protected readonly acoes = ACOES;\n  protected readonly pelagens = NOMES_PELAGENS;\n  protected readonly acao = signal<AcaoMini>('andar');\n  protected readonly pelagem = signal<NomePelagem>('rajado');\n}\n",
    "parametros": [
      {
        "nome": "tamanho",
        "tipo": "number",
        "padrao": "96",
        "descricao": "Largura do gatinho em pixels."
      }
    ]
  },
  "mini-coral.ts": {
    "pasta": "src/app/gatinhos",
    "fonte": "import { Component, computed, input, signal } from '@angular/core';\nimport { MiniGato } from '../compartilhado/mini-gato';\nimport { NOMES_PELAGENS } from '../compartilhado/cores';\nimport { criarLoop } from '../compartilhado/animacao';\n\n/**\n * 🎶 Coral de gatinhos: cada um mia na sua vez, da esquerda para a direita,\n * como uma escala musical. O balão \"miau\" sobe junto com quem está cantando.\n */\n@Component({\n  selector: 'app-mini-coral',\n  imports: [MiniGato],\n  template: `\n    <div class=\"coral\">\n      @for (p of cantores(); track $index) {\n        <div class=\"cantor\">\n          <span class=\"balao\" [class.on]=\"vez() === $index\">{{ notas[$index % notas.length] }}</span>\n          <app-mini-gato [acao]=\"vez() === $index ? 'miar' : 'sentar'\" [quadro]=\"vez() === $index ? 6 : -1\" [pelagem]=\"p\" [tamanho]=\"tamanho() - $index * 4\" />\n        </div>\n      }\n    </div>\n  `,\n  styles: `\n    :host { display: grid; place-items: end center; width: 100%; height: 100%; padding-bottom: 14px; box-sizing: border-box; }\n    .coral { display: flex; align-items: end; gap: 2px; }\n    .cantor { display: flex; flex-direction: column; align-items: center; }\n    .balao { font: 700 12px monospace; color: #7c3aed; opacity: 0; transform: translateY(8px); transition: .2s; }\n    .balao.on { opacity: 1; transform: none; }\n  `,\n})\nexport class MiniCoral {\n  /** Quantos gatinhos no coral. */\n  readonly quantidade = input(5);\n  /** Largura do primeiro gatinho (os outros vão diminuindo). */\n  readonly tamanho = input(70);\n  /** Segundos que cada um canta. */\n  readonly tempoPorGato = input(0.5);\n\n  protected readonly notas = ['dó', 'ré', 'mi', 'fá', 'sol', 'lá', 'si'];\n  protected readonly cantores = computed(() => Array.from({ length: this.quantidade() }, (_, i) => NOMES_PELAGENS[i % 5]));\n  protected readonly vez = signal(0);\n\n  constructor() {\n    let t = 0;\n    criarLoop((dt) => {\n      t += dt;\n      if (t > this.tempoPorGato()) { t = 0; this.vez.update((v) => (v + 1) % (this.quantidade() + 1)); }\n    });\n  }\n}\n",
    "parametros": [
      {
        "nome": "quantidade",
        "tipo": "number",
        "padrao": "5",
        "descricao": "Quantos gatinhos no coral."
      },
      {
        "nome": "tamanho",
        "tipo": "number",
        "padrao": "70",
        "descricao": "Largura do primeiro gatinho (os outros vão diminuindo)."
      },
      {
        "nome": "tempoPorGato",
        "tipo": "number",
        "padrao": "0.5",
        "descricao": "Segundos que cada um canta."
      }
    ]
  },
  "mini-corda-bamba.ts": {
    "pasta": "src/app/gatinhos",
    "fonte": "import { Component, ElementRef, inject, input, signal } from '@angular/core';\nimport { MiniGato } from '../compartilhado/mini-gato';\nimport { NomePelagem } from '../compartilhado/cores';\nimport { criarLoop } from '../compartilhado/animacao';\n\n/**\n * 🎪 Equilibrista: o gatinho anda devagar numa corda que balança e afunda\n * no ponto onde ele está (a corda é uma curva SVG com o ponto mais baixo embaixo das patas).\n */\n@Component({\n  selector: 'app-mini-corda-bamba',\n  imports: [MiniGato],\n  template: `\n    <svg class=\"corda\" [attr.viewBox]=\"'0 0 ' + W + ' 100'\" preserveAspectRatio=\"none\">\n      <path [attr.d]=\"'M0 40 Q' + (x() + tamanho() / 2) + ' ' + (40 + afunda() * 2) + ' ' + W + ' 40'\" stroke=\"#6d4c9f\" stroke-width=\"3\" fill=\"none\" />\n    </svg>\n    <div class=\"gato\" [style.transform]=\"'translate(' + x() + 'px,' + (afunda() - tamanho() * 0.62) + 'px) rotate(' + balanco() + 'deg)'\">\n      <app-mini-gato [acao]=\"'andar'\" [velocidade]=\"0.6\" [pelagem]=\"pelagem()\" [tamanho]=\"tamanho()\" />\n    </div>\n  `,\n  styles: `\n    :host { display: block; position: relative; width: 100%; height: 100%; overflow: hidden; }\n    .corda { position: absolute; left: 0; top: 50px; width: 100%; height: 100px; }\n    .gato { position: absolute; left: 0; top: 90px; transform-origin: 50% 100%; }\n  `,\n})\nexport class MiniCordaBamba {\n  /** Pelagem: `preto`, `branco`, `frajola`, `rajado` ou `laranja`. */\n  readonly pelagem = input<NomePelagem>('branco');\n  /** Largura do gatinho em pixels. */\n  readonly tamanho = input(56);\n\n  protected W = 400;\n  protected readonly x = signal(0);\n  protected readonly afunda = signal(0);\n  protected readonly balanco = signal(0);\n  private readonly host = inject(ElementRef).nativeElement as HTMLElement;\n\n  constructor() {\n    let t = 0;\n    criarLoop((dt) => {\n      t += dt;\n      this.W = this.host.clientWidth || 400;\n      const pista = this.W + this.tamanho();\n      this.x.update((x) => ((x + 0.34 * 0.6 * this.tamanho() * dt + this.tamanho()) % pista) - this.tamanho());\n      // afunda mais no meio da corda; balança de leve\n      const meio = 1 - Math.abs((this.x() + this.tamanho() / 2) / this.W - 0.5) * 2;\n      this.afunda.set(Math.max(0, meio) * 14);\n      this.balanco.set(Math.sin(t * 2.2) * 4);\n    });\n  }\n}\n",
    "parametros": [
      {
        "nome": "pelagem",
        "tipo": "NomePelagem",
        "padrao": "'branco'",
        "descricao": "Pelagem: `preto`, `branco`, `frajola`, `rajado` ou `laranja`."
      },
      {
        "nome": "tamanho",
        "tipo": "number",
        "padrao": "56",
        "descricao": "Largura do gatinho em pixels."
      }
    ]
  },
  "mini-cursor-gato.ts": {
    "pasta": "src/app/gatinhos",
    "fonte": "import { Component, input, signal } from '@angular/core';\nimport { MiniGato } from '../compartilhado/mini-gato';\nimport { NomePelagem } from '../compartilhado/cores';\nimport { AcaoMini } from '../compartilhado/pixel-gato';\nimport { criarLoop } from '../compartilhado/animacao';\n\n/**\n * 🐾 Cursor-gatinho: dentro da caixa, o ponteiro do mouse vira um mini gato.\n * Mexendo, ele corre; parado por um tempinho, senta; mais tempo, deita e dorme.\n */\n@Component({\n  selector: 'app-mini-cursor-gato',\n  imports: [MiniGato],\n  host: { '(mousemove)': 'mover($event)', '(mouseleave)': 'dentro.set(false)' },\n  template: `\n    @if (dentro()) {\n      <app-mini-gato class=\"gato\" [style.left.px]=\"x()\" [style.top.px]=\"y()\" [acao]=\"acao()\"\n        [pelagem]=\"pelagem()\" [tamanho]=\"tamanho()\" [espelhar]=\"esquerda()\" />\n    } @else {\n      <p>leve o mouse para dentro</p>\n    }\n  `,\n  styles: `\n    :host { display: block; position: relative; width: 100%; height: 100%; overflow: hidden; cursor: none; }\n    .gato { position: absolute; transform: translate(-50%, -80%); pointer-events: none; }\n    p { margin: 0; position: absolute; inset: 0; display: grid; place-items: center; font-size: 12px; color: #6b5a8a; }\n  `,\n})\nexport class MiniCursorGato {\n  /** Pelagem: `preto`, `branco`, `frajola`, `rajado` ou `laranja`. */\n  readonly pelagem = input<NomePelagem>('branco');\n  /** Largura do gatinho em pixels. */\n  readonly tamanho = input(48);\n\n  protected readonly x = signal(0);\n  protected readonly y = signal(0);\n  protected readonly dentro = signal(false);\n  protected readonly esquerda = signal(false);\n  protected readonly acao = signal<AcaoMini>('sentar');\n  private parado = 0;\n\n  constructor() {\n    criarLoop((dt) => {\n      this.parado += dt;\n      this.acao.set(this.parado < 0.15 ? 'correr' : this.parado < 2.5 ? 'sentar' : this.parado < 3.2 ? 'deitar' : 'dormir');\n    });\n  }\n\n  protected mover(e: MouseEvent): void {\n    const el = e.currentTarget as HTMLElement;\n    const r = el.getBoundingClientRect();\n    const nx = e.clientX - r.left;\n    if (Math.abs(nx - this.x()) > 1) this.esquerda.set(nx < this.x());\n    this.x.set(nx);\n    this.y.set(e.clientY - r.top);\n    this.dentro.set(true);\n    this.parado = 0;\n  }\n}\n",
    "parametros": [
      {
        "nome": "pelagem",
        "tipo": "NomePelagem",
        "padrao": "'branco'",
        "descricao": "Pelagem: `preto`, `branco`, `frajola`, `rajado` ou `laranja`."
      },
      {
        "nome": "tamanho",
        "tipo": "number",
        "padrao": "48",
        "descricao": "Largura do gatinho em pixels."
      }
    ]
  },
  "mini-desfile.ts": {
    "pasta": "src/app/gatinhos",
    "fonte": "import { Component, ElementRef, computed, inject, input, signal } from '@angular/core';\nimport { MiniGato } from '../compartilhado/mini-gato';\nimport { NOMES_PELAGENS } from '../compartilhado/cores';\nimport { AcaoMini } from '../compartilhado/pixel-gato';\nimport { criarLoop } from '../compartilhado/animacao';\n\n/** Quantos corpos por segundo cada ação de deslocamento anda (com velocidade 1). */\nconst PASSO: Partial<Record<AcaoMini, number>> = { andar: 0.34, trotar: 0.87, correr: 2.3 };\n\n/**\n * 🎏 Desfile de mini gatinhos: um de cada pelagem, em fila, atravessando a caixa.\n * A velocidade de deslocamento é calculada a partir da ação, para as patinhas\n * não \"patinarem\" no chão.\n */\n@Component({\n  selector: 'app-mini-desfile',\n  imports: [MiniGato],\n  template: `\n    @for (g of gatos(); track $index) {\n      <app-mini-gato class=\"g\" [acao]=\"acao()\" [pelagem]=\"g\" [tamanho]=\"tamanho()\" [style.transform]=\"'translateX(' + posicao($index) + 'px)'\" />\n    }\n    <div class=\"chao\"></div>\n  `,\n  styles: `\n    :host { display: block; position: relative; width: 100%; height: 100%; overflow: hidden; }\n    .g { position: absolute; left: 0; bottom: 14px; }\n    .chao { position: absolute; left: 0; right: 0; bottom: 12px; height: 2px; background: #b9a3dd; }\n  `,\n})\nexport class MiniDesfile {\n  /** Ação de todos: `andar`, `trotar` ou `correr`. */\n  readonly acao = input<AcaoMini>('andar');\n  /** Largura de cada gatinho em pixels. */\n  readonly tamanho = input(56);\n  /** Quantos gatinhos no desfile. */\n  readonly quantidade = input(5);\n\n  protected readonly gatos = computed(() => Array.from({ length: this.quantidade() }, (_, i) => NOMES_PELAGENS[i % 5]));\n  private readonly host = inject(ElementRef).nativeElement as HTMLElement;\n  private readonly x = signal(0);\n\n  constructor() {\n    criarLoop((dt) => this.x.update((x) => x + (PASSO[this.acao()] ?? 0.4) * this.tamanho() * dt));\n  }\n\n  /** Posição do gato `i`: todos seguem a mesma pista, um atrás do outro. */\n  protected posicao(i: number): number {\n    const T = this.tamanho();\n    const pista = (this.host.clientWidth || 400) + T * (this.quantidade() + 1);\n    return ((this.x() - i * T * 1.15) % pista + pista) % pista - T * (this.quantidade() + 1) + T;\n  }\n}\n",
    "parametros": [
      {
        "nome": "acao",
        "tipo": "AcaoMini",
        "padrao": "'andar'",
        "descricao": "Ação de todos: `andar`, `trotar` ou `correr`."
      },
      {
        "nome": "tamanho",
        "tipo": "number",
        "padrao": "56",
        "descricao": "Largura de cada gatinho em pixels."
      },
      {
        "nome": "quantidade",
        "tipo": "number",
        "padrao": "5",
        "descricao": "Quantos gatinhos no desfile."
      }
    ]
  },
  "mini-escada.ts": {
    "pasta": "src/app/gatinhos",
    "fonte": "import { Component, computed, input, signal } from '@angular/core';\nimport { MiniGato } from '../compartilhado/mini-gato';\nimport { NomePelagem } from '../compartilhado/cores';\nimport { AcaoMini } from '../compartilhado/pixel-gato';\nimport { criarLoop } from '../compartilhado/animacao';\n\n/**\n * 🪜 Gatinho subindo uma escada, um degrau por pulo. No topo ele senta,\n * e depois a cena recomeça. Cada pulo é um arco (parábola) do degrau atual ao próximo.\n */\n@Component({\n  selector: 'app-mini-escada',\n  imports: [MiniGato],\n  template: `\n    @for (d of degraus(); track $index) {\n      <div class=\"degrau\" [style.left.px]=\"$index * largura()\" [style.height.px]=\"($index + 1) * altura()\" [style.width.px]=\"largura()\"></div>\n    }\n    <div class=\"gato\" [style.transform]=\"'translate(' + x() + 'px,' + -y() + 'px)'\">\n      <app-mini-gato [acao]=\"acao()\" [quadro]=\"quadro()\" [pelagem]=\"pelagem()\" [tamanho]=\"tamanho()\" />\n    </div>\n  `,\n  styles: `\n    :host { display: block; position: relative; width: 100%; height: 100%; overflow: hidden; }\n    .degrau { position: absolute; bottom: 0; background: #b9a3dd; border-top: 3px solid #7e5fb8; box-sizing: border-box; }\n    .gato { position: absolute; left: 0; bottom: 0; }\n  `,\n})\nexport class MiniEscada {\n  /** Pelagem: `preto`, `branco`, `frajola`, `rajado` ou `laranja`. */\n  readonly pelagem = input<NomePelagem>('preto');\n  /** Largura do gatinho em pixels. */\n  readonly tamanho = input(48);\n  /** Número de degraus. */\n  readonly quantidade = input(6);\n\n  protected readonly degraus = computed(() => Array.from({ length: this.quantidade() }));\n  protected readonly largura = computed(() => this.tamanho() * 1.15);\n  protected readonly altura = computed(() => this.tamanho() * 0.42);\n  protected readonly x = signal(0);\n  protected readonly y = signal(0);\n  protected readonly acao = signal<AcaoMini>('sentar');\n  protected readonly quadro = signal(-1);\n\n  constructor() {\n    let degrau = 0, t = 0;\n    criarLoop((dt) => {\n      t += dt;\n      const L = this.largura(), A = this.altura(), base = (d: number) => (d + 1) * A - 4;\n      if (degrau >= this.quantidade() - 1) {\n        this.acao.set('abanar-rabo'); this.quadro.set(-1);\n        if (t > 2.5) { degrau = 0; t = 0; this.x.set(0); this.y.set(base(0)); }\n        return;\n      }\n      // 0,25 s parado (agacha) + 0,55 s de pulo\n      const p = Math.min(Math.max((t - 0.25) / 0.55, 0), 1);\n      this.acao.set('pular'); this.quadro.set(Math.min(7, Math.floor(p * 8)));\n      const voo = Math.min(Math.max((p - 0.25) / 0.5, 0), 1);\n      this.x.set(degrau * L + voo * L);\n      this.y.set(base(degrau) + voo * A + 22 * 4 * voo * (1 - voo));\n      if (t > 0.85) { degrau++; t = 0; }\n    });\n  }\n}\n",
    "parametros": [
      {
        "nome": "pelagem",
        "tipo": "NomePelagem",
        "padrao": "'preto'",
        "descricao": "Pelagem: `preto`, `branco`, `frajola`, `rajado` ou `laranja`."
      },
      {
        "nome": "tamanho",
        "tipo": "number",
        "padrao": "48",
        "descricao": "Largura do gatinho em pixels."
      },
      {
        "nome": "quantidade",
        "tipo": "number",
        "padrao": "6",
        "descricao": "Número de degraus."
      }
    ]
  },
  "mini-esconde-esconde.ts": {
    "pasta": "src/app/gatinhos",
    "fonte": "import { Component, input, signal } from '@angular/core';\nimport { MiniGato } from '../compartilhado/mini-gato';\nimport { NOMES_PELAGENS, NomePelagem } from '../compartilhado/cores';\nimport { criarLoop } from '../compartilhado/animacao';\n\n/**\n * 🙈 Esconde-esconde: gatinhos aparecem atrás de caixas aleatórias e\n * somem de novo. Clique num gatinho enquanto ele está à vista para marcar ponto!\n */\n@Component({\n  selector: 'app-mini-esconde-esconde',\n  imports: [MiniGato],\n  template: `\n    <div class=\"fileira\">\n      @for (c of caixas; track $index) {\n        <div class=\"lugar\">\n          <div class=\"gato\" [class.visivel]=\"visivel() === $index\" (click)=\"pegar($index)\">\n            <app-mini-gato [acao]=\"'sentar'\" [pelagem]=\"pelagens[$index]\" [tamanho]=\"tamanho()\" />\n          </div>\n          <div class=\"caixa\"></div>\n        </div>\n      }\n    </div>\n    <span class=\"placar\">achados: {{ pontos() }}</span>\n  `,\n  styles: `\n    :host { display: grid; place-items: center; width: 100%; height: 100%; position: relative; }\n    .fileira { display: flex; gap: 14px; }\n    .lugar { position: relative; width: 60px; height: 90px; overflow: hidden; }\n    .gato { position: absolute; left: 50%; bottom: -30px; transform: translateX(-50%); transition: bottom .25s; cursor: pointer; }\n    .gato.visivel { bottom: 26px; }\n    .caixa { position: absolute; bottom: 0; width: 100%; height: 44px; background: #b07a46; border: 3px solid #5b3a1e; box-sizing: border-box; border-radius: 3px; }\n    .placar { position: absolute; top: 8px; left: 12px; font: 700 12px monospace; color: #6b5a8a; }\n  `,\n})\nexport class MiniEscondeEsconde {\n  /** Largura de cada gatinho em pixels. */\n  readonly tamanho = input(46);\n\n  protected readonly caixas = [0, 1, 2, 3, 4];\n  protected readonly pelagens: NomePelagem[] = [...NOMES_PELAGENS];\n  protected readonly visivel = signal(-1);\n  protected readonly pontos = signal(0);\n\n  constructor() {\n    let t = 0;\n    criarLoop((dt) => {\n      t += dt;\n      if (t > 1.1) {\n        t = 0;\n        this.visivel.set(this.visivel() >= 0 ? -1 : Math.floor(Math.random() * 5));\n      }\n    });\n  }\n\n  protected pegar(i: number): void {\n    if (this.visivel() !== i) return;\n    this.pontos.update((p) => p + 1);\n    this.visivel.set(-1);\n  }\n}\n",
    "parametros": [
      {
        "nome": "tamanho",
        "tipo": "number",
        "padrao": "46",
        "descricao": "Largura de cada gatinho em pixels."
      }
    ]
  },
  "mini-folha-sprites.ts": {
    "pasta": "src/app/gatinhos",
    "fonte": "import { Component, computed, input } from '@angular/core';\nimport { AcaoMini, MiniGato } from '../compartilhado/mini-gato';\nimport { NomePelagem } from '../compartilhado/cores';\nimport { QUADROS } from '../compartilhado/pixel-gato';\n\n/**\n * 🎞️ Folha de sprites: todos os quadros de uma ação lado a lado (como nas\n * folhas de sprite de videogame), com a animação rodando no começo da linha.\n */\n@Component({\n  selector: 'app-mini-folha-sprites',\n  imports: [MiniGato],\n  template: `\n    @for (a of acoes(); track a) {\n      <div class=\"linha\">\n        <app-mini-gato class=\"vivo\" [acao]=\"a\" [pelagem]=\"pelagem()\" [tamanho]=\"tamanho()\" />\n        @for (q of quadros(a); track q) {\n          <app-mini-gato [acao]=\"a\" [quadro]=\"q\" [pelagem]=\"pelagem()\" [tamanho]=\"tamanho()\" />\n        }\n      </div>\n    }\n  `,\n  styles: `\n    :host { display: flex; flex-direction: column; justify-content: center; gap: 4px; width: 100%; height: 100%; padding: 6px; box-sizing: border-box; overflow: auto; }\n    .linha { display: flex; gap: 3px; align-items: end; }\n    .vivo { background: #ede4fb; border-radius: 4px; margin-right: 6px; }\n  `,\n})\nexport class MiniFolhaSprites {\n  /** Ações mostradas, uma por linha. */\n  readonly acoes = input<AcaoMini[]>(['andar', 'trotar', 'correr', 'pular']);\n  /** Pelagem: `preto`, `branco`, `frajola`, `rajado` ou `laranja`. */\n  readonly pelagem = input<NomePelagem>('preto');\n  /** Largura de cada quadro em pixels. */\n  readonly tamanho = input(40);\n\n  protected readonly quadros = (a: AcaoMini) => Array.from({ length: QUADROS[a] }, (_, i) => i);\n  protected readonly total = computed(() => this.acoes().length);\n}\n",
    "parametros": [
      {
        "nome": "acoes",
        "tipo": "AcaoMini[]",
        "padrao": "['andar', 'trotar', 'correr', 'pular']",
        "descricao": "Ações mostradas, uma por linha."
      },
      {
        "nome": "pelagem",
        "tipo": "NomePelagem",
        "padrao": "'preto'",
        "descricao": "Pelagem: `preto`, `branco`, `frajola`, `rajado` ou `laranja`."
      },
      {
        "nome": "tamanho",
        "tipo": "number",
        "padrao": "40",
        "descricao": "Largura de cada quadro em pixels."
      }
    ]
  },
  "mini-galeria.ts": {
    "pasta": "src/app/gatinhos",
    "fonte": "import { Component, input } from '@angular/core';\nimport { ACOES, MiniGato } from '../compartilhado/mini-gato';\nimport { NomePelagem } from '../compartilhado/cores';\n\n/**\n * 🖼️ Galeria com TODAS as ações do mini gatinho rodando ao mesmo tempo,\n * cada uma com o nome embaixo.\n */\n@Component({\n  selector: 'app-mini-galeria',\n  imports: [MiniGato],\n  template: `\n    @for (a of acoes; track a) {\n      <figure><app-mini-gato [acao]=\"a\" [pelagem]=\"pelagem()\" [tamanho]=\"tamanho()\" /><figcaption>{{ a }}</figcaption></figure>\n    }\n  `,\n  styles: `\n    :host { display: flex; flex-wrap: wrap; align-content: center; justify-content: center; gap: 6px 10px; width: 100%; height: 100%; padding: 6px; box-sizing: border-box; overflow: auto; }\n    figure { margin: 0; display: flex; flex-direction: column; align-items: center; }\n    figcaption { font: 600 9px monospace; color: #6b5a8a; }\n  `,\n})\nexport class MiniGaleria {\n  /** Pelagem: `preto`, `branco`, `frajola`, `rajado` ou `laranja`. */\n  readonly pelagem = input<NomePelagem>('laranja');\n  /** Largura de cada gatinho em pixels. */\n  readonly tamanho = input(48);\n\n  protected readonly acoes = ACOES;\n}\n",
    "parametros": [
      {
        "nome": "pelagem",
        "tipo": "NomePelagem",
        "padrao": "'laranja'",
        "descricao": "Pelagem: `preto`, `branco`, `frajola`, `rajado` ou `laranja`."
      },
      {
        "nome": "tamanho",
        "tipo": "number",
        "padrao": "48",
        "descricao": "Largura de cada gatinho em pixels."
      }
    ]
  },
  "mini-janela.ts": {
    "pasta": "src/app/gatinhos",
    "fonte": "import { Component, input, signal } from '@angular/core';\nimport { MiniGato } from '../compartilhado/mini-gato';\nimport { NomePelagem } from '../compartilhado/cores';\nimport { AcaoMini } from '../compartilhado/pixel-gato';\n\n/**\n * 🪟 Gatinho no parapeito da janela, abanando o rabo para a lua (ou para o sol).\n * Clique na janela para trocar dia ↔ noite; à noite ele dorme.\n */\n@Component({\n  selector: 'app-mini-janela',\n  imports: [MiniGato],\n  host: { '(click)': 'noite.set(!noite())' },\n  template: `\n    <div class=\"janela\" [class.noite]=\"noite()\">\n      <span class=\"astro\">{{ noite() ? '🌙' : '☀️' }}</span>\n      <div class=\"parapeito\"></div>\n      <app-mini-gato class=\"gato\" [acao]=\"acao()\" [pelagem]=\"pelagem()\" [tamanho]=\"tamanho()\" />\n    </div>\n  `,\n  styles: `\n    :host { display: grid; place-items: center; width: 100%; height: 100%; cursor: pointer; }\n    .janela { position: relative; width: 170px; height: 150px; border: 8px solid #6d4c9f; border-radius: 6px; background: linear-gradient(#9fd3ff, #d9f0ff); overflow: hidden; transition: background .6s; }\n    .janela::before, .janela::after { content: ''; position: absolute; background: #6d4c9f; }\n    .janela::before { left: 50%; top: 0; bottom: 0; width: 6px; transform: translateX(-50%); }\n    .janela::after { top: 45%; left: 0; right: 0; height: 6px; }\n    .janela.noite { background: linear-gradient(#1b1036, #3b2466); }\n    .astro { position: absolute; top: 8px; right: 14px; font-size: 26px; }\n    .parapeito { position: absolute; left: 0; right: 0; bottom: 0; height: 12px; background: #a17bd6; }\n    .gato { position: absolute; left: 20px; bottom: 12px; z-index: 1; }\n  `,\n})\nexport class MiniJanela {\n  /** Pelagem: `preto`, `branco`, `frajola`, `rajado` ou `laranja`. */\n  readonly pelagem = input<NomePelagem>('preto');\n  /** Largura do gatinho em pixels. */\n  readonly tamanho = input(80);\n\n  protected readonly noite = signal(false);\n  protected acao(): AcaoMini {\n    return this.noite() ? 'dormir' : 'abanar-rabo';\n  }\n}\n",
    "parametros": [
      {
        "nome": "pelagem",
        "tipo": "NomePelagem",
        "padrao": "'preto'",
        "descricao": "Pelagem: `preto`, `branco`, `frajola`, `rajado` ou `laranja`."
      },
      {
        "nome": "tamanho",
        "tipo": "number",
        "padrao": "80",
        "descricao": "Largura do gatinho em pixels."
      }
    ]
  },
  "mini-mae-filhotes.ts": {
    "pasta": "src/app/gatinhos",
    "fonte": "import { Component, ElementRef, inject, input, signal } from '@angular/core';\nimport { MiniGato } from '../compartilhado/mini-gato';\nimport { NOMES_PELAGENS, NomePelagem } from '../compartilhado/cores';\nimport { criarLoop } from '../compartilhado/animacao';\n\n/**\n * 👪 Mamãe gata andando e os filhotes atrás. Como os filhotes têm metade do\n * tamanho, para acompanhar a mãe eles precisam TROTAR (passos mais rápidos):\n * a ação de cada um é escolhida pela velocidade em \"corpos por segundo\".\n */\n@Component({\n  selector: 'app-mini-mae-filhotes',\n  imports: [MiniGato],\n  template: `\n    <app-mini-gato class=\"g\" [style.transform]=\"'translateX(' + pos(0) + 'px)'\" [acao]=\"'andar'\" [pelagem]=\"pelagemMae()\" [tamanho]=\"tamanho()\" />\n    @for (f of filhotes(); track $index) {\n      <app-mini-gato class=\"g\" [style.transform]=\"'translateX(' + pos($index + 1) + 'px)'\" [acao]=\"'trotar'\"\n        [velocidade]=\"ritmoFilhote()\" [pelagem]=\"f\" [tamanho]=\"tamanho() / 2\" />\n    }\n  `,\n  styles: `\n    :host { display: block; position: relative; width: 100%; height: 100%; overflow: hidden; }\n    .g { position: absolute; left: 0; bottom: 14px; }\n  `,\n})\nexport class MiniMaeFilhotes {\n  /** Pelagem da mamãe. */\n  readonly pelagemMae = input<NomePelagem>('laranja');\n  /** Largura da mamãe em pixels. */\n  readonly tamanho = input(84);\n  /** Quantos filhotes. */\n  readonly quantidade = input(3);\n\n  protected filhotes(): NomePelagem[] {\n    return Array.from({ length: this.quantidade() }, (_, i) => NOMES_PELAGENS[(i + 1) % 5]);\n  }\n  /** Mãe anda 0,34 corpo/s; o filhote (meio corpo) precisa de 0,68 dos SEUS corpos/s trotando (0,87 por ritmo 1). */\n  protected ritmoFilhote(): number {\n    return (0.34 * 2) / 0.87;\n  }\n\n  private readonly x = signal(0);\n  private readonly host = inject(ElementRef).nativeElement as HTMLElement;\n\n  constructor() {\n    criarLoop((dt) => this.x.update((x) => x + 0.34 * this.tamanho() * dt));\n  }\n\n  protected pos(i: number): number {\n    const T = this.tamanho();\n    const atraso = i === 0 ? 0 : T * 0.95 + (i - 1) * T * 0.6;\n    const pista = (this.host.clientWidth || 400) + T * 3.5;\n    return ((this.x() - atraso) % pista + pista) % pista - T * 2.5;\n  }\n}\n",
    "parametros": [
      {
        "nome": "pelagemMae",
        "tipo": "NomePelagem",
        "padrao": "'laranja'",
        "descricao": "Pelagem da mamãe."
      },
      {
        "nome": "tamanho",
        "tipo": "number",
        "padrao": "84",
        "descricao": "Largura da mamãe em pixels."
      },
      {
        "nome": "quantidade",
        "tipo": "number",
        "padrao": "3",
        "descricao": "Quantos filhotes."
      }
    ]
  },
  "mini-novelo.ts": {
    "pasta": "src/app/gatinhos",
    "fonte": "import { Component, ElementRef, inject, input, signal } from '@angular/core';\nimport { MiniGato } from '../compartilhado/mini-gato';\nimport { NomePelagem } from '../compartilhado/cores';\nimport { AcaoMini } from '../compartilhado/pixel-gato';\nimport { criarLoop } from '../compartilhado/animacao';\n\n/**\n * 🧶 Mini gatinho brincando com um novelo: espreita, corre e dá uma\n * patada, e o novelo rola para o outro lado (girando conforme anda).\n */\n@Component({\n  selector: 'app-mini-novelo',\n  imports: [MiniGato],\n  template: `\n    <span class=\"novelo\" [style.transform]=\"'translateX(' + bola() + 'px) rotate(' + bola() * 4 + 'deg)'\">🧶</span>\n    <app-mini-gato class=\"gato\" [style.transform]=\"'translateX(' + gato() + 'px)'\" [acao]=\"acao()\" [pelagem]=\"pelagem()\"\n      [tamanho]=\"tamanho()\" [espelhar]=\"esquerda()\" />\n  `,\n  styles: `\n    :host { display: block; position: relative; width: 100%; height: 100%; overflow: hidden; }\n    .novelo { position: absolute; left: 0; bottom: 14px; font-size: 22px; line-height: 1; }\n    .gato { position: absolute; left: 0; bottom: 14px; }\n  `,\n})\nexport class MiniNovelo {\n  /** Pelagem: `preto`, `branco`, `frajola`, `rajado` ou `laranja`. */\n  readonly pelagem = input<NomePelagem>('branco');\n  /** Largura do gatinho em pixels. */\n  readonly tamanho = input(60);\n\n  protected readonly bola = signal(200);\n  protected readonly gato = signal(20);\n  protected readonly acao = signal<AcaoMini>('espreitar');\n  protected readonly esquerda = signal(false);\n  private readonly host = inject(ElementRef).nativeElement as HTMLElement;\n\n  constructor() {\n    let vBola = 0, espera = 1.2;\n    criarLoop((dt) => {\n      const T = this.tamanho(), W = this.host.clientWidth || 400;\n      // novelo rola e vai parando\n      vBola *= Math.pow(0.35, dt);\n      this.bola.update((b) => Math.min(Math.max(b + vBola * dt, 0), W - 26));\n      const alvo = this.bola() + (this.esquerda() ? 24 : -T + 6);\n      const d = alvo - this.gato();\n      if (espera > 0) { espera -= dt; this.acao.set('espreitar'); return; }\n      if (Math.abs(d) > 4) {\n        this.esquerda.set(this.bola() < this.gato() + T / 2);\n        this.acao.set('correr');\n        this.gato.update((g) => g + Math.sign(d) * Math.min(Math.abs(d), 2.3 * T * dt));\n      } else {\n        // patada! o novelo vai para o lado de onde há mais espaço\n        vBola = (this.bola() > W / 2 ? -1 : 1) * (160 + Math.random() * 120);\n        espera = 0.8;\n      }\n    });\n  }\n}\n",
    "parametros": [
      {
        "nome": "pelagem",
        "tipo": "NomePelagem",
        "padrao": "'branco'",
        "descricao": "Pelagem: `preto`, `branco`, `frajola`, `rajado` ou `laranja`."
      },
      {
        "nome": "tamanho",
        "tipo": "number",
        "padrao": "60",
        "descricao": "Largura do gatinho em pixels."
      }
    ]
  },
  "mini-pega-pega.ts": {
    "pasta": "src/app/gatinhos",
    "fonte": "import { Component, ElementRef, inject, input, signal } from '@angular/core';\nimport { MiniGato } from '../compartilhado/mini-gato';\nimport { NomePelagem } from '../compartilhado/cores';\nimport { criarLoop } from '../compartilhado/animacao';\n\n/**\n * 🏃 Pega-pega: dois gatinhos correndo um atrás do outro de parede a parede.\n * Ao bater na parede, os dois viram e quem fugia passa a perseguir.\n */\n@Component({\n  selector: 'app-mini-pega-pega',\n  imports: [MiniGato],\n  template: `\n    <app-mini-gato class=\"g\" [style.transform]=\"'translateX(' + a() + 'px)'\" [acao]=\"'correr'\" [pelagem]=\"pelagemA()\" [tamanho]=\"tamanho()\" [espelhar]=\"sentido() < 0\" />\n    <app-mini-gato class=\"g\" [style.transform]=\"'translateX(' + b() + 'px)'\" [acao]=\"'correr'\" [pelagem]=\"pelagemB()\" [tamanho]=\"tamanho()\" [espelhar]=\"sentido() < 0\" />\n  `,\n  styles: `\n    :host { display: block; position: relative; width: 100%; height: 100%; overflow: hidden; }\n    .g { position: absolute; left: 0; bottom: 14px; }\n  `,\n})\nexport class MiniPegaPega {\n  /** Pelagem do primeiro gatinho. */\n  readonly pelagemA = input<NomePelagem>('laranja');\n  /** Pelagem do segundo gatinho. */\n  readonly pelagemB = input<NomePelagem>('preto');\n  /** Largura de cada gatinho em pixels. */\n  readonly tamanho = input(54);\n\n  protected readonly a = signal(0);\n  protected readonly b = signal(-80);\n  protected readonly sentido = signal(1);\n  private readonly host = inject(ElementRef).nativeElement as HTMLElement;\n\n  constructor() {\n    criarLoop((dt) => {\n      const W = (this.host.clientWidth || 400) - this.tamanho();\n      const v = 2.3 * this.tamanho() * this.sentido() * dt;\n      this.a.update((x) => x + v);\n      this.b.update((x) => x + v * 0.97);\n      const frente = this.sentido() > 0 ? Math.max(this.a(), this.b()) : Math.min(this.a(), this.b());\n      if (frente > W || frente < 0) this.sentido.update((s) => -s);\n    });\n  }\n}\n",
    "parametros": [
      {
        "nome": "pelagemA",
        "tipo": "NomePelagem",
        "padrao": "'laranja'",
        "descricao": "Pelagem do primeiro gatinho."
      },
      {
        "nome": "pelagemB",
        "tipo": "NomePelagem",
        "padrao": "'preto'",
        "descricao": "Pelagem do segundo gatinho."
      },
      {
        "nome": "tamanho",
        "tipo": "number",
        "padrao": "54",
        "descricao": "Largura de cada gatinho em pixels."
      }
    ]
  },
  "mini-pilha-dormindo.ts": {
    "pasta": "src/app/gatinhos",
    "fonte": "import { Component, computed, input } from '@angular/core';\nimport { MiniGato } from '../compartilhado/mini-gato';\nimport { NOMES_PELAGENS } from '../compartilhado/cores';\n\n/**\n * 💤 Pilha de gatinhos dormindo, um em cima do outro, respirando\n * em ritmos diferentes (cada um com uma `velocidade` própria).\n */\n@Component({\n  selector: 'app-mini-pilha-dormindo',\n  imports: [MiniGato],\n  template: `\n    <div class=\"pilha\">\n      @for (g of gatos(); track $index) {\n        <app-mini-gato [acao]=\"'dormir'\" [pelagem]=\"g\" [tamanho]=\"tamanho() - $index * 8\" [velocidade]=\"0.7 + $index * 0.25\"\n          [espelhar]=\"$index % 2 === 1\" [style.margin-bottom.px]=\"-tamanho() * 0.32\" />\n      }\n    </div>\n    <span class=\"zzz\">z z z</span>\n  `,\n  styles: `\n    :host { display: grid; place-items: end center; width: 100%; height: 100%; position: relative; padding-bottom: 26px; box-sizing: border-box; }\n    .pilha { display: flex; flex-direction: column-reverse; align-items: center; }\n    .zzz { position: absolute; top: 16px; right: 30%; font: 700 15px monospace; color: #6b4fa0; animation: z 2.4s ease-in-out infinite; }\n    @keyframes z { 0%, 100% { transform: translateY(4px); opacity: .3; } 50% { transform: translateY(-6px); opacity: 1; } }\n  `,\n})\nexport class MiniPilhaDormindo {\n  /** Quantos gatinhos na pilha. */\n  readonly quantidade = input(4);\n  /** Largura do gatinho de baixo (os de cima são menores). */\n  readonly tamanho = input(96);\n\n  protected readonly gatos = computed(() => Array.from({ length: this.quantidade() }, (_, i) => NOMES_PELAGENS[(i + 3) % 5]));\n}\n",
    "parametros": [
      {
        "nome": "quantidade",
        "tipo": "number",
        "padrao": "4",
        "descricao": "Quantos gatinhos na pilha."
      },
      {
        "nome": "tamanho",
        "tipo": "number",
        "padrao": "96",
        "descricao": "Largura do gatinho de baixo (os de cima são menores)."
      }
    ]
  },
  "mini-pixels-gigantes.ts": {
    "pasta": "src/app/gatinhos",
    "fonte": "import { Component, input } from '@angular/core';\nimport { AcaoMini, MiniGato } from '../compartilhado/mini-gato';\nimport { NomePelagem } from '../compartilhado/cores';\n\n/**\n * 🔍 O sprite ampliado com a grade de pixels por cima, para ver como cada\n * quadro é feito: 32 × 22 quadradinhos, um contorno de 1 pixel e poucas cores.\n */\n@Component({\n  selector: 'app-mini-pixels-gigantes',\n  imports: [MiniGato],\n  template: `\n    <div class=\"lupa\" [style.width.px]=\"tamanho()\" [style.height.px]=\"tamanho() * 22 / 32\" [style.--px.px]=\"tamanho() / 32\">\n      <app-mini-gato [acao]=\"acao()\" [pelagem]=\"pelagem()\" [tamanho]=\"tamanho()\" [velocidade]=\"velocidade()\" />\n    </div>\n  `,\n  styles: `\n    :host { display: grid; place-items: center; width: 100%; height: 100%; }\n    .lupa { position: relative; background: #fff; }\n    .lupa::after {\n      content: ''; position: absolute; inset: 0; pointer-events: none;\n      background-image: linear-gradient(#0002 1px, transparent 1px), linear-gradient(90deg, #0002 1px, transparent 1px);\n      background-size: var(--px) var(--px);\n    }\n  `,\n})\nexport class MiniPixelsGigantes {\n  /** Ação mostrada. */\n  readonly acao = input<AcaoMini>('andar');\n  /** Pelagem: `preto`, `branco`, `frajola`, `rajado` ou `laranja`. */\n  readonly pelagem = input<NomePelagem>('laranja');\n  /** Largura do sprite ampliado em pixels. */\n  readonly tamanho = input(256);\n  /** Velocidade da animação (mais lenta para dar tempo de ver cada quadro). */\n  readonly velocidade = input(0.4);\n}\n",
    "parametros": [
      {
        "nome": "acao",
        "tipo": "AcaoMini",
        "padrao": "'andar'",
        "descricao": "Ação mostrada."
      },
      {
        "nome": "pelagem",
        "tipo": "NomePelagem",
        "padrao": "'laranja'",
        "descricao": "Pelagem: `preto`, `branco`, `frajola`, `rajado` ou `laranja`."
      },
      {
        "nome": "tamanho",
        "tipo": "number",
        "padrao": "256",
        "descricao": "Largura do sprite ampliado em pixels."
      },
      {
        "nome": "velocidade",
        "tipo": "number",
        "padrao": "0.4",
        "descricao": "Velocidade da animação (mais lenta para dar tempo de ver cada quadro)."
      }
    ]
  },
  "mini-pula-obstaculos.ts": {
    "pasta": "src/app/gatinhos",
    "fonte": "import { Component, inject, ElementRef, input, signal } from '@angular/core';\nimport { MiniGato } from '../compartilhado/mini-gato';\nimport { NomePelagem } from '../compartilhado/cores';\nimport { criarLoop } from '../compartilhado/animacao';\n\n/**\n * 📦 Corredor infinito: o gatinho corre parado no meio enquanto caixas vêm\n * da direita; quando uma caixa chega perto, ele pula sozinho\n * (ou quando você clica / aperta espaço com a caixa em foco).\n *\n * O pulo usa física simples: velocidade vertical + gravidade.\n */\n@Component({\n  selector: 'app-mini-pula-obstaculos',\n  imports: [MiniGato],\n  host: { '(click)': 'pular()', '(keydown.space)': 'pular(); $event.preventDefault()', tabindex: '0' },\n  template: `\n    <div class=\"gato\" [style.transform]=\"'translateY(' + -y() + 'px)'\">\n      <app-mini-gato [acao]=\"y() > 0 ? 'pular' : 'correr'\" [quadro]=\"y() > 0 ? (vy() > 0 ? 3 : 5) : -1\" [pelagem]=\"pelagem()\" [tamanho]=\"tamanho()\" />\n    </div>\n    @for (c of caixas(); track $index) {\n      <div class=\"caixa\" [style.left.px]=\"c\"></div>\n    }\n    <div class=\"chao\" [style.background-position-x.px]=\"-chao()\"></div>\n    <span class=\"placar\">pulos: {{ pulos() }}</span>\n  `,\n  styles: `\n    :host { display: block; position: relative; width: 100%; height: 100%; overflow: hidden; cursor: pointer; outline: none; }\n    .gato { position: absolute; left: 40px; bottom: 16px; z-index: 1; }\n    .caixa { position: absolute; bottom: 16px; width: 18px; height: 18px; background: #b07a46; border: 2px solid #5b3a1e; box-sizing: border-box; }\n    .chao { position: absolute; left: 0; right: 0; bottom: 0; height: 16px; background: repeating-linear-gradient(90deg, #8f74c4 0 8px, #a88ed6 8px 16px); }\n    .placar { position: absolute; top: 8px; left: 10px; font: 700 12px monospace; color: #6b5a8a; }\n  `,\n})\nexport class MiniPulaObstaculos {\n  /** Pelagem: `preto`, `branco`, `frajola`, `rajado` ou `laranja`. */\n  readonly pelagem = input<NomePelagem>('laranja');\n  /** Largura do gatinho em pixels. */\n  readonly tamanho = input(56);\n  /** Velocidade do cenário em pixels por segundo. */\n  readonly velocidade = input(150);\n\n  protected readonly y = signal(0);\n  protected readonly vy = signal(0);\n  protected readonly caixas = signal<number[]>([]);\n  protected readonly chao = signal(0);\n  protected readonly pulos = signal(0);\n  private readonly host = inject(ElementRef).nativeElement as HTMLElement;\n\n  constructor() {\n    let proxima = 1;\n    criarLoop((dt) => {\n      const v = this.velocidade();\n      this.chao.update((c) => (c + v * dt) % 16);\n      // caixas andando para a esquerda; novas aparecem de tempos em tempos\n      proxima -= dt;\n      let cx = this.caixas().map((x) => x - v * dt).filter((x) => x > -20);\n      if (proxima <= 0) { cx = [...cx, this.host.clientWidth || 400]; proxima = 1.2 + Math.random() * 1.4; }\n      this.caixas.set(cx);\n      // pulo automático quando a caixa chega perto\n      const frente = 40 + this.tamanho() * 0.8;\n      if (this.y() === 0 && cx.some((x) => x > frente - 4 && x < frente + 14)) this.pular();\n      // física\n      if (this.y() > 0 || this.vy() > 0) {\n        this.vy.update((vy) => vy - 900 * dt);\n        this.y.update((y) => Math.max(0, y + this.vy() * dt));\n        if (this.y() === 0) this.vy.set(0);\n      }\n    });\n  }\n\n  protected pular(): void {\n    if (this.y() > 0) return;\n    this.vy.set(330);\n    this.y.set(0.1);\n    this.pulos.update((n) => n + 1);\n  }\n}\n",
    "parametros": [
      {
        "nome": "pelagem",
        "tipo": "NomePelagem",
        "padrao": "'laranja'",
        "descricao": "Pelagem: `preto`, `branco`, `frajola`, `rajado` ou `laranja`."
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
        "padrao": "150",
        "descricao": "Velocidade do cenário em pixels por segundo."
      }
    ]
  },
  "mini-relogio.ts": {
    "pasta": "src/app/gatinhos",
    "fonte": "import { Component, computed, input, signal } from '@angular/core';\nimport { MiniGato } from '../compartilhado/mini-gato';\nimport { NomePelagem } from '../compartilhado/cores';\nimport { criarLoop } from '../compartilhado/animacao';\n\n/**\n * 🕰️ Relógio de gatinho: mostra a hora e, a cada segundo, o gato abana o\n * rabo para um lado (como um pêndulo). Na virada do minuto ele mia.\n */\n@Component({\n  selector: 'app-mini-relogio',\n  imports: [MiniGato],\n  template: `\n    <div class=\"relogio\">\n      <app-mini-gato [acao]=\"segundos() === 0 ? 'miar' : 'abanar-rabo'\" [quadro]=\"segundos() === 0 ? -1 : (segundos() % 2 ? 2 : 6)\"\n        [pelagem]=\"pelagem()\" [tamanho]=\"tamanho()\" />\n      <span class=\"hora\">{{ texto() }}</span>\n    </div>\n  `,\n  styles: `\n    :host { display: grid; place-items: center; width: 100%; height: 100%; }\n    .relogio { display: flex; flex-direction: column; align-items: center; gap: 8px; }\n    .hora { font: 800 28px monospace; color: #4c2f86; letter-spacing: 2px; }\n  `,\n})\nexport class MiniRelogio {\n  /** Pelagem: `preto`, `branco`, `frajola`, `rajado` ou `laranja`. */\n  readonly pelagem = input<NomePelagem>('preto');\n  /** Largura do gatinho em pixels. */\n  readonly tamanho = input(88);\n\n  private readonly agora = signal(new Date());\n  protected readonly segundos = computed(() => this.agora().getSeconds());\n  protected readonly texto = computed(() => this.agora().toLocaleTimeString('pt-BR'));\n\n  constructor() {\n    criarLoop(() => {\n      const d = new Date();\n      if (d.getSeconds() !== this.agora().getSeconds()) this.agora.set(d);\n    });\n  }\n}\n",
    "parametros": [
      {
        "nome": "pelagem",
        "tipo": "NomePelagem",
        "padrao": "'preto'",
        "descricao": "Pelagem: `preto`, `branco`, `frajola`, `rajado` ou `laranja`."
      },
      {
        "nome": "tamanho",
        "tipo": "number",
        "padrao": "88",
        "descricao": "Largura do gatinho em pixels."
      }
    ]
  },
  "mini-roda.ts": {
    "pasta": "src/app/gatinhos",
    "fonte": "import { Component, computed, input, signal } from '@angular/core';\nimport { MiniGato } from '../compartilhado/mini-gato';\nimport { NOMES_PELAGENS } from '../compartilhado/cores';\nimport { criarLoop } from '../compartilhado/animacao';\n\n/**\n * 🌀 \"Spinner\" de carregamento feito de gatinhos correndo em círculo,\n * um atrás do outro. Cada gato é girado para ficar com as patas para fora.\n */\n@Component({\n  selector: 'app-mini-roda',\n  imports: [MiniGato],\n  template: `\n    <div class=\"roda\" [style.width.px]=\"raio() * 2\" [style.height.px]=\"raio() * 2\" [style.transform]=\"'rotate(' + giro() + 'deg)'\">\n      @for (g of gatos(); track $index) {\n        <div class=\"braco\" [style.transform]=\"'rotate(' + ($index * 360 / gatos().length) + 'deg) translateY(' + raio() + 'px)'\">\n          <app-mini-gato [acao]=\"'correr'\" [pelagem]=\"g\" [tamanho]=\"tamanho()\" [espelhar]=\"true\" />\n        </div>\n      }\n    </div>\n  `,\n  styles: `\n    :host { display: grid; place-items: center; width: 100%; height: 100%; }\n    .roda { position: relative; }\n    .braco { position: absolute; left: 50%; top: 50%; width: 0; height: 0; display: grid; place-items: center; }\n    .braco app-mini-gato { transform: translate(-50%, -100%); }\n  `,\n})\nexport class MiniRoda {\n  /** Quantos gatinhos na roda. */\n  readonly quantidade = input(5);\n  /** Raio da roda em pixels. */\n  readonly raio = input(62);\n  /** Largura de cada gatinho em pixels. */\n  readonly tamanho = input(44);\n  /** Voltas por segundo. */\n  readonly voltas = input(0.35);\n\n  protected readonly gatos = computed(() => Array.from({ length: this.quantidade() }, (_, i) => NOMES_PELAGENS[i % 5]));\n  protected readonly giro = signal(0);\n\n  constructor() {\n    criarLoop((dt) => this.giro.update((g) => (g + 360 * this.voltas() * dt) % 360));\n  }\n}\n",
    "parametros": [
      {
        "nome": "quantidade",
        "tipo": "number",
        "padrao": "5",
        "descricao": "Quantos gatinhos na roda."
      },
      {
        "nome": "raio",
        "tipo": "number",
        "padrao": "62",
        "descricao": "Raio da roda em pixels."
      },
      {
        "nome": "tamanho",
        "tipo": "number",
        "padrao": "44",
        "descricao": "Largura de cada gatinho em pixels."
      },
      {
        "nome": "voltas",
        "tipo": "number",
        "padrao": "0.35",
        "descricao": "Voltas por segundo."
      }
    ]
  },
  "mini-rolagem.ts": {
    "pasta": "src/app/gatinhos",
    "fonte": "import { Component, input, signal } from '@angular/core';\nimport { MiniGato } from '../compartilhado/mini-gato';\nimport { NomePelagem } from '../compartilhado/cores';\nimport { AcaoMini } from '../compartilhado/pixel-gato';\n\n/**\n * 📜 Role o texto: o gatinho na régua de cima acompanha o quanto você rolou.\n * Rolando, ele anda; parado, ele senta. No fim do texto, ele deita.\n */\n@Component({\n  selector: 'app-mini-rolagem',\n  imports: [MiniGato],\n  template: `\n    <div class=\"regua\">\n      <app-mini-gato class=\"gato\" [style.left.%]=\"progresso() * 100\" [acao]=\"acao()\" [pelagem]=\"pelagem()\" [tamanho]=\"tamanho()\" [espelhar]=\"voltando()\" />\n    </div>\n    <div class=\"texto\" (scroll)=\"rolar($event)\">\n      @for (n of paragrafos; track n) {\n        <p>Parágrafo {{ n }}. Gatos dormem de 12 a 16 horas por dia, ronronam quando estão felizes (e às vezes quando estão nervosos) e\n          caem quase sempre de pé graças ao reflexo de endireitamento. Continue rolando…</p>\n      }\n    </div>\n  `,\n  styles: `\n    :host { display: flex; flex-direction: column; width: 100%; height: 100%; }\n    .regua { position: relative; height: 42px; border-bottom: 2px solid #b9a3dd; margin: 0 40px 0 10px; }\n    .gato { position: absolute; bottom: 0; }\n    .texto { flex: 1; overflow-y: auto; padding: 4px 12px; font-size: 12px; color: #4b3d63; }\n    p { margin: 0 0 10px; }\n  `,\n})\nexport class MiniRolagem {\n  /** Pelagem: `preto`, `branco`, `frajola`, `rajado` ou `laranja`. */\n  readonly pelagem = input<NomePelagem>('rajado');\n  /** Largura do gatinho em pixels. */\n  readonly tamanho = input(44);\n\n  protected readonly paragrafos = [1, 2, 3, 4, 5, 6, 7, 8];\n  protected readonly progresso = signal(0);\n  protected readonly voltando = signal(false);\n  protected readonly acao = signal<AcaoMini>('sentar');\n  private timer?: ReturnType<typeof setTimeout>;\n\n  protected rolar(e: Event): void {\n    const el = e.target as HTMLElement;\n    const p = el.scrollTop / Math.max(el.scrollHeight - el.clientHeight, 1);\n    this.voltando.set(p < this.progresso());\n    this.progresso.set(p);\n    this.acao.set('andar');\n    clearTimeout(this.timer);\n    this.timer = setTimeout(() => this.acao.set(p > 0.98 ? 'dormir' : 'sentar'), 250);\n  }\n}\n",
    "parametros": [
      {
        "nome": "pelagem",
        "tipo": "NomePelagem",
        "padrao": "'rajado'",
        "descricao": "Pelagem: `preto`, `branco`, `frajola`, `rajado` ou `laranja`."
      },
      {
        "nome": "tamanho",
        "tipo": "number",
        "padrao": "44",
        "descricao": "Largura do gatinho em pixels."
      }
    ]
  },
  "mini-rotina.ts": {
    "pasta": "src/app/gatinhos",
    "fonte": "import { Component, ElementRef, computed, inject, input, signal } from '@angular/core';\nimport { MiniGato } from '../compartilhado/mini-gato';\nimport { NomePelagem } from '../compartilhado/cores';\nimport { AcaoMini } from '../compartilhado/pixel-gato';\nimport { criarLoop } from '../compartilhado/animacao';\n\n/** Uma etapa da rotina: ação, duração (s) e se o gato se desloca. */\ninterface Etapa { acao: AcaoMini; segundos: number; anda?: boolean }\n\n/** O dia de um gato, em ordem. */\nconst ROTINA: Etapa[] = [\n  { acao: 'andar', segundos: 3, anda: true },\n  { acao: 'sentar', segundos: 1.5 },\n  { acao: 'lamber-pata', segundos: 2 },\n  { acao: 'lavar-rosto', segundos: 1.6 },\n  { acao: 'bocejar', segundos: 1.5 },\n  { acao: 'deitar', segundos: 1.2 },\n  { acao: 'dormir', segundos: 3.5 },\n  { acao: 'espreguicar', segundos: 1.6 },\n  { acao: 'trotar', segundos: 2, anda: true },\n];\n\n/**\n * 🗓️ A rotina de um gatinho: anda, senta, se lambe, boceja, deita, dorme,\n * se espreguiça e sai trotando. Uma pequena \"máquina de estados\" que troca\n * a ação do sprite depois de alguns segundos.\n */\n@Component({\n  selector: 'app-mini-rotina',\n  imports: [MiniGato],\n  template: `\n    <div class=\"gato\" [style.transform]=\"'translateX(' + x() + 'px)'\">\n      @if (etapa().acao === 'dormir') { <span class=\"zzz\">z<small>z</small></span> }\n      <app-mini-gato [acao]=\"etapa().acao\" [pelagem]=\"pelagem()\" [cor]=\"cor()\" [tamanho]=\"tamanho()\" />\n    </div>\n    <span class=\"rotulo\">{{ etapa().acao }}</span>\n  `,\n  styles: `\n    :host { display: block; position: relative; width: 100%; height: 100%; overflow: hidden; }\n    .gato { position: absolute; left: 0; bottom: 14px; }\n    .zzz { position: absolute; right: 0; top: -14px; font: 700 14px monospace; color: #6b4fa0; animation: sobe 1.4s infinite; }\n    .rotulo { position: absolute; top: 8px; left: 10px; font: 600 12px monospace; color: #6b5a8a; }\n    @keyframes sobe { from { transform: translateY(6px); opacity: 0; } 50% { opacity: 1; } to { transform: translateY(-8px); opacity: 0; } }\n  `,\n})\nexport class MiniRotina {\n  /** Pelagem: `preto`, `branco`, `frajola`, `rajado` ou `laranja`. */\n  readonly pelagem = input<NomePelagem>('rajado');\n  /** Cor personalizada do pelo (vazio = usa a cor da pelagem). */\n  readonly cor = input('');\n  /** Largura do gatinho em pixels. */\n  readonly tamanho = input(72);\n\n  private readonly indice = signal(0);\n  protected readonly etapa = computed(() => ROTINA[this.indice()]);\n  protected readonly x = signal(10);\n  private readonly host = inject(ElementRef).nativeElement as HTMLElement;\n\n  constructor() {\n    let t = 0;\n    criarLoop((dt) => {\n      t += dt;\n      const e = this.etapa();\n      if (e.anda) {\n        const v = (e.acao === 'trotar' ? 0.87 : 0.34) * this.tamanho();\n        const max = (this.host.clientWidth || 400) + this.tamanho();\n        this.x.update((x) => (x + v * dt > max ? -this.tamanho() : x + v * dt));\n      }\n      if (t > e.segundos) {\n        t = 0;\n        this.indice.update((i) => (i + 1) % ROTINA.length);\n      }\n    });\n  }\n}\n",
    "parametros": [
      {
        "nome": "pelagem",
        "tipo": "NomePelagem",
        "padrao": "'rajado'",
        "descricao": "Pelagem: `preto`, `branco`, `frajola`, `rajado` ou `laranja`."
      },
      {
        "nome": "cor",
        "tipo": "string",
        "padrao": "''",
        "descricao": "Cor personalizada do pelo (vazio = usa a cor da pelagem)."
      },
      {
        "nome": "tamanho",
        "tipo": "number",
        "padrao": "72",
        "descricao": "Largura do gatinho em pixels."
      }
    ]
  },
  "mini-segue-mouse.ts": {
    "pasta": "src/app/gatinhos",
    "fonte": "import { Component, ElementRef, computed, inject, input, signal } from '@angular/core';\nimport { MiniGato } from '../compartilhado/mini-gato';\nimport { NomePelagem } from '../compartilhado/cores';\nimport { AcaoMini } from '../compartilhado/pixel-gato';\nimport { criarLoop } from '../compartilhado/animacao';\n\n/**\n * 🖱️ Mini gatinho que segue o mouse pelo chão: longe ele CORRE, médio ele\n * TROTA, perto ele ANDA e, quando chega, SENTA e abana o rabo.\n * A velocidade de cada marcha casa com o tamanho da passada do sprite.\n */\n@Component({\n  selector: 'app-mini-segue-mouse',\n  imports: [MiniGato],\n  host: { '(mousemove)': 'alvo = $event.offsetX', '(touchmove)': 'aoTocar($event)' },\n  template: `\n    <app-mini-gato class=\"gato\" [style.transform]=\"'translateX(' + (x() - tamanho() / 2) + 'px)'\"\n      [acao]=\"acao()\" [pelagem]=\"pelagem()\" [cor]=\"cor()\" [tamanho]=\"tamanho()\" [espelhar]=\"esquerda()\" />\n    <p>passe o mouse aqui</p>\n  `,\n  styles: `\n    :host { display: block; position: relative; width: 100%; height: 100%; overflow: hidden; }\n    .gato { position: absolute; left: 0; bottom: 14px; pointer-events: none; }\n    p { position: absolute; top: 6px; width: 100%; text-align: center; margin: 0; font-size: 12px; color: #6b5a8a; pointer-events: none; }\n  `,\n})\nexport class MiniSegueMouse {\n  /** Pelagem: `preto`, `branco`, `frajola`, `rajado` ou `laranja`. */\n  readonly pelagem = input<NomePelagem>('laranja');\n  /** Cor personalizada do pelo (vazio = usa a cor da pelagem). */\n  readonly cor = input('');\n  /** Largura do gatinho em pixels. */\n  readonly tamanho = input(64);\n\n  protected alvo = 120;\n  protected readonly x = signal(60);\n  protected readonly esquerda = signal(false);\n  protected readonly acao = signal<AcaoMini>('sentar');\n  private readonly host = inject(ElementRef).nativeElement as HTMLElement;\n\n  constructor() {\n    criarLoop((dt) => {\n      const T = this.tamanho();\n      const d = this.alvo - this.x();\n      const dist = Math.abs(d);\n      // marcha pela distância; velocidade = corpos/s da marcha × tamanho\n      const [acao, v]: [AcaoMini, number] = dist > T * 2.5 ? ['correr', 2.3] : dist > T ? ['trotar', 0.87] : dist > 6 ? ['andar', 0.34] : ['abanar-rabo', 0];\n      this.acao.set(acao);\n      if (!v) return;\n      this.esquerda.set(d < 0);\n      this.x.update((x) => x + Math.sign(d) * Math.min(dist, v * T * dt));\n    });\n  }\n\n  protected aoTocar(e: TouchEvent): void {\n    const r = this.host.getBoundingClientRect();\n    this.alvo = e.touches[0].clientX - r.left;\n  }\n}\n",
    "parametros": [
      {
        "nome": "pelagem",
        "tipo": "NomePelagem",
        "padrao": "'laranja'",
        "descricao": "Pelagem: `preto`, `branco`, `frajola`, `rajado` ou `laranja`."
      },
      {
        "nome": "cor",
        "tipo": "string",
        "padrao": "''",
        "descricao": "Cor personalizada do pelo (vazio = usa a cor da pelagem)."
      },
      {
        "nome": "tamanho",
        "tipo": "number",
        "padrao": "64",
        "descricao": "Largura do gatinho em pixels."
      }
    ]
  },
  "mini-sofa.ts": {
    "pasta": "src/app/gatinhos",
    "fonte": "import { Component, input } from '@angular/core';\nimport { AcaoMini, MiniGato } from '../compartilhado/mini-gato';\nimport { NOMES_PELAGENS } from '../compartilhado/cores';\n\n/**\n * 🛋️ Cinco gatinhos no sofá, cada um fazendo uma coisa diferente — como\n * numa tarde de domingo. Mostra várias ações do `app-mini-gato` lado a lado.\n */\n@Component({\n  selector: 'app-mini-sofa',\n  imports: [MiniGato],\n  template: `\n    <div class=\"sofa\">\n      <div class=\"gatos\">\n        @for (a of acoes(); track $index) {\n          <app-mini-gato [acao]=\"a\" [pelagem]=\"pelagens[$index % 5]\" [tamanho]=\"tamanho()\" [espelhar]=\"$index % 2 === 1\" />\n        }\n      </div>\n      <div class=\"assento\"></div>\n      <div class=\"pes\"><span></span><span></span></div>\n    </div>\n  `,\n  styles: `\n    :host { display: grid; place-items: center; width: 100%; height: 100%; }\n    .sofa { position: relative; width: 92%; }\n    .gatos { display: flex; justify-content: space-around; align-items: end; position: relative; z-index: 1; margin-bottom: -6px; }\n    .assento { height: 34px; border-radius: 14px; background: linear-gradient(#a26bd6, #7b45b5); box-shadow: inset 0 4px 0 #c49af0; }\n    .pes { display: flex; justify-content: space-between; padding: 0 20px; }\n    .pes span { width: 10px; height: 12px; background: #4a2a75; }\n  `,\n})\nexport class MiniSofa {\n  /** As ações de cada gatinho, da esquerda para a direita. */\n  readonly acoes = input<AcaoMini[]>(['dormir', 'lamber-pata', 'abanar-rabo', 'amassar', 'bocejar']);\n  /** Largura de cada gatinho em pixels. */\n  readonly tamanho = input(64);\n\n  protected readonly pelagens = NOMES_PELAGENS;\n}\n",
    "parametros": [
      {
        "nome": "acoes",
        "tipo": "AcaoMini[]",
        "padrao": "['dormir', 'lamber-pata', 'abanar-rabo', 'amassar', 'bocejar']",
        "descricao": "As ações de cada gatinho, da esquerda para a direita."
      },
      {
        "nome": "tamanho",
        "tipo": "number",
        "padrao": "64",
        "descricao": "Largura de cada gatinho em pixels."
      }
    ]
  },
  "mini-tamanhos.ts": {
    "pasta": "src/app/gatinhos",
    "fonte": "import { Component, input } from '@angular/core';\nimport { AcaoMini, MiniGato } from '../compartilhado/mini-gato';\nimport { NomePelagem } from '../compartilhado/cores';\n\n/**\n * 📏 O mesmo sprite em vários tamanhos: como os pixels são quadrados SVG\n * com `shape-rendering=\"crispEdges\"`, ele fica nítido de 16 px a 160 px.\n */\n@Component({\n  selector: 'app-mini-tamanhos',\n  imports: [MiniGato],\n  template: `\n    @for (t of tamanhos(); track t) {\n      <div class=\"item\"><app-mini-gato [acao]=\"acao()\" [pelagem]=\"pelagem()\" [tamanho]=\"t\" /><small>{{ t }}px</small></div>\n    }\n  `,\n  styles: `\n    :host { display: flex; align-items: end; justify-content: center; gap: 8px; width: 100%; height: 100%; padding-bottom: 12px; box-sizing: border-box; }\n    .item { display: flex; flex-direction: column; align-items: center; gap: 4px; }\n    small { font: 600 10px monospace; color: #6b5a8a; }\n  `,\n})\nexport class MiniTamanhos {\n  /** Larguras mostradas, em pixels. */\n  readonly tamanhos = input([16, 24, 32, 48, 72, 108]);\n  /** Ação de todos. */\n  readonly acao = input<AcaoMini>('trotar');\n  /** Pelagem: `preto`, `branco`, `frajola`, `rajado` ou `laranja`. */\n  readonly pelagem = input<NomePelagem>('rajado');\n}\n",
    "parametros": [
      {
        "nome": "tamanhos",
        "tipo": "string[]",
        "padrao": "[16, 24, 32, 48, 72, 108]",
        "descricao": "Larguras mostradas, em pixels."
      },
      {
        "nome": "acao",
        "tipo": "AcaoMini",
        "padrao": "'trotar'",
        "descricao": "Ação de todos."
      },
      {
        "nome": "pelagem",
        "tipo": "NomePelagem",
        "padrao": "'rajado'",
        "descricao": "Pelagem: `preto`, `branco`, `frajola`, `rajado` ou `laranja`."
      }
    ]
  },
  "mini-teclas-correm.ts": {
    "pasta": "src/app/gatinhos",
    "fonte": "import { Component, input, signal } from '@angular/core';\nimport { MiniGato } from '../compartilhado/mini-gato';\nimport { NOMES_PELAGENS, NomePelagem } from '../compartilhado/cores';\nimport { AcaoMini } from '../compartilhado/pixel-gato';\n\n/** Um gatinho criado por uma tecla. */\ninterface Corredor { id: number; pelagem: NomePelagem; acao: AcaoMini; altura: number; duracao: number }\n\n/**\n * ⌨️ Cada tecla apertada no campo solta um mini gatinho que atravessa a caixa.\n * Vogais soltam gatos correndo; consoantes, gatos trotando; espaço, um andando.\n * Cada gato some sozinho quando a animação CSS termina (`animationend`).\n */\n@Component({\n  selector: 'app-mini-teclas-correm',\n  imports: [MiniGato],\n  template: `\n    <input placeholder=\"digite aqui…\" (keydown)=\"soltar($event.key)\" />\n    @for (c of corredores(); track c.id) {\n      <div class=\"corredor\" [style.bottom.px]=\"c.altura\" [style.animation-duration.s]=\"c.duracao\" (animationend)=\"remover(c.id)\">\n        <app-mini-gato [acao]=\"c.acao\" [pelagem]=\"c.pelagem\" [tamanho]=\"tamanho()\" />\n      </div>\n    }\n  `,\n  styles: `\n    :host { display: block; position: relative; width: 100%; height: 100%; overflow: hidden; }\n    input { position: absolute; top: 10px; left: 50%; transform: translateX(-50%); width: 70%; padding: 7px 10px; border-radius: 8px; border: 2px solid #b9a3dd; font: inherit; }\n    .corredor { position: absolute; left: -60px; animation: atravessa linear forwards; }\n    @keyframes atravessa { to { left: 100%; } }\n  `,\n})\nexport class MiniTeclasCorrem {\n  /** Largura de cada gatinho em pixels. */\n  readonly tamanho = input(44);\n\n  protected readonly corredores = signal<Corredor[]>([]);\n  private id = 0;\n\n  protected soltar(tecla: string): void {\n    if (tecla.length !== 1) return;\n    const vogal = 'aeiouAEIOU'.includes(tecla);\n    const acao: AcaoMini = tecla === ' ' ? 'andar' : vogal ? 'correr' : 'trotar';\n    const corposPorSegundo = acao === 'correr' ? 2.3 : acao === 'trotar' ? 0.87 : 0.34;\n    const duracao = 420 / (corposPorSegundo * this.tamanho());\n    this.corredores.update((l) => [\n      ...l.slice(-14),\n      { id: this.id++, pelagem: NOMES_PELAGENS[tecla.charCodeAt(0) % 5], acao, altura: 6 + Math.random() * 110, duracao },\n    ]);\n  }\n\n  protected remover(id: number): void {\n    this.corredores.update((l) => l.filter((c) => c.id !== id));\n  }\n}\n",
    "parametros": [
      {
        "nome": "tamanho",
        "tipo": "number",
        "padrao": "44",
        "descricao": "Largura de cada gatinho em pixels."
      }
    ]
  },
  "mini-telhado-noite.ts": {
    "pasta": "src/app/gatinhos",
    "fonte": "import { Component, ElementRef, inject, input, signal } from '@angular/core';\nimport { MiniGato } from '../compartilhado/mini-gato';\nimport { criarLoop } from '../compartilhado/animacao';\n\n/**\n * 🌃 Silhuetas de gatinhos andando em cima de um muro à noite, cada um num\n * ritmo, com a lua ao fundo. Todos são `app-mini-gato` pintados de preto\n * (input `cor`).\n */\n@Component({\n  selector: 'app-mini-telhado-noite',\n  imports: [MiniGato],\n  template: `\n    <div class=\"lua\"></div>\n    @for (g of gatos; track $index) {\n      <app-mini-gato class=\"g\" [style.transform]=\"'translateX(' + pos(g) + 'px)'\" [acao]=\"g.acao\" cor=\"#0d0814\" corDetalhe=\"#0d0814\"\n        corOlhos=\"#ffe066\" pelagem=\"preto\" [tamanho]=\"g.t * tamanho() / 64\" [espelhar]=\"g.v < 0\" />\n    }\n    <div class=\"muro\"></div>\n  `,\n  styles: `\n    :host { display: block; position: relative; width: 100%; height: 100%; overflow: hidden; background: radial-gradient(circle at 70% 30%, #3b2466, #0e0820 70%); }\n    .lua { position: absolute; top: 22px; right: 26%; width: 60px; height: 60px; border-radius: 50%; background: #fff6cf; box-shadow: 0 0 40px #fff6cf88; }\n    .g { position: absolute; left: 0; bottom: 40px; }\n    .muro { position: absolute; left: 0; right: 0; bottom: 0; height: 40px; background: repeating-linear-gradient(90deg, #1a1030 0 38px, #140c26 38px 40px); border-top: 3px solid #241640; }\n  `,\n})\nexport class MiniTelhadoNoite {\n  /** Largura do maior gatinho em pixels. */\n  readonly tamanho = input(64);\n\n  protected readonly gatos = [\n    { acao: 'andar' as const, t: 64, v: 0.34, x0: 0 },\n    { acao: 'trotar' as const, t: 44, v: -0.87, x0: 200 },\n    { acao: 'andar' as const, t: 52, v: 0.34, x0: 380 },\n  ];\n  private readonly tempo = signal(0);\n  private readonly host = inject(ElementRef).nativeElement as HTMLElement;\n\n  constructor() {\n    criarLoop((dt) => this.tempo.update((t) => t + dt));\n  }\n\n  protected pos(g: { t: number; v: number; x0: number }): number {\n    const t = g.t * (this.tamanho() / 64);\n    const pista = (this.host.clientWidth || 400) + t * 2;\n    return ((g.x0 + g.v * t * this.tempo()) % pista + pista) % pista - t;\n  }\n}\n",
    "parametros": [
      {
        "nome": "tamanho",
        "tipo": "number",
        "padrao": "64",
        "descricao": "Largura do maior gatinho em pixels."
      }
    ]
  },
  "olhos-no-escuro.ts": {
    "pasta": "src/app/gatinhos",
    "fonte": "import { Component, computed, input } from '@angular/core';\nimport { aleatorio } from '../compartilhado/animacao';\n\n/**\n * 🌑 Olhinhos de gato brilhando no escuro. Cada par aparece, pisca e\n * some num ritmo sorteado — só CSS depois do sorteio.\n */\n@Component({\n  selector: 'app-olhos-no-escuro',\n  template: `\n    @for (o of olhos(); track $index) {\n      <svg class=\"par\" viewBox=\"0 0 40 14\" [style.left.%]=\"o.x\" [style.top.%]=\"o.y\" [style.width.px]=\"o.tamanho\"\n           [style.animation-duration.s]=\"o.duracao\" [style.animation-delay.s]=\"o.atraso\" aria-hidden=\"true\">\n        <ellipse cx=\"9\" cy=\"7\" rx=\"7\" ry=\"5.5\" [attr.fill]=\"o.cor\" />\n        <ellipse cx=\"31\" cy=\"7\" rx=\"7\" ry=\"5.5\" [attr.fill]=\"o.cor\" />\n        <ellipse cx=\"9\" cy=\"7\" rx=\"1.4\" ry=\"5\" fill=\"#000\" />\n        <ellipse cx=\"31\" cy=\"7\" rx=\"1.4\" ry=\"5\" fill=\"#000\" />\n      </svg>\n    }\n  `,\n  styles: `\n    :host { display: block; position: relative; width: 100%; height: 100%; overflow: hidden; background: radial-gradient(circle at 50% 120%, #2a1745, #07040d 70%); }\n    .par { position: absolute; opacity: 0; filter: drop-shadow(0 0 6px currentColor); animation: aparecer ease-in-out infinite; }\n    @keyframes aparecer {\n      0%, 100% { opacity: 0; transform: scaleY(.1); }\n      15%, 45%, 55%, 85% { opacity: 1; transform: scaleY(1); }\n      50% { opacity: 1; transform: scaleY(.1); } /* piscadinha */\n    }\n  `,\n})\nexport class OlhosNoEscuro {\n  /** Quantos pares de olhos. */\n  readonly quantidade = input(7);\n  /** Cores possíveis dos olhos (sorteadas). */\n  readonly cores = input(['#c6dd3e', '#e9c440', '#5fb0e6', '#9ccc4f']);\n\n  protected readonly olhos = computed(() =>\n    Array.from({ length: this.quantidade() }, () => ({\n      x: aleatorio(5, 85),\n      y: aleatorio(8, 80),\n      tamanho: aleatorio(26, 46),\n      duracao: aleatorio(3, 6),\n      atraso: -aleatorio(0, 6),\n      cor: this.cores()[Math.floor(Math.random() * this.cores().length)],\n    })),\n  );\n}\n",
    "parametros": [
      {
        "nome": "quantidade",
        "tipo": "number",
        "padrao": "7",
        "descricao": "Quantos pares de olhos."
      },
      {
        "nome": "cores",
        "tipo": "string[]",
        "padrao": "['#c6dd3e', '#e9c440', '#5fb0e6', '#9ccc4f']",
        "descricao": "Cores possíveis dos olhos (sorteadas)."
      }
    ]
  },
  "olhos-seguem-mouse.ts": {
    "pasta": "src/app/gatinhos",
    "fonte": "import { Component, ElementRef, inject, input, signal } from '@angular/core';\nimport { GatoFrente } from '../compartilhado/gato-frente';\nimport { NomePelagem } from '../compartilhado/cores';\n\n/**\n * 👀 Gatinho cujos olhos acompanham o mouse em QUALQUER lugar da página.\n *\n * Escuta `document:mousemove`, calcula o ângulo entre o centro do gato\n * e o ponteiro e repassa isso para os inputs `olharX`/`olharY` do\n * `app-gato-frente`.\n */\n@Component({\n  selector: 'app-olhos-seguem-mouse',\n  imports: [GatoFrente],\n  host: { '(document:mousemove)': 'aoMoverMouse($event)' },\n  template: `<app-gato-frente [pelagem]=\"pelagem()\" [cor]=\"cor()\" [tamanho]=\"tamanho()\" [olharX]=\"olharX()\" [olharY]=\"olharY()\" />`,\n  styles: `:host { display: inline-block; }`,\n})\nexport class OlhosSeguemMouse {\n  /** Pelagem: `preto`, `branco`, `frajola`, `rajado` ou `laranja`. */\n  readonly pelagem = input<NomePelagem>('laranja');\n  /** Cor personalizada do pelo (vazio = usa a cor da pelagem). */\n  readonly cor = input('');\n  /** Largura do gatinho em pixels. */\n  readonly tamanho = input(90);\n\n  private readonly host = inject(ElementRef).nativeElement as HTMLElement;\n  protected readonly olharX = signal(0);\n  protected readonly olharY = signal(0);\n\n  protected aoMoverMouse(evento: MouseEvent): void {\n    const caixa = this.host.getBoundingClientRect();\n    const centroX = caixa.left + caixa.width / 2;\n    const centroY = caixa.top + caixa.height * 0.4; // altura aproximada dos olhos\n    const angulo = Math.atan2(evento.clientY - centroY, evento.clientX - centroX);\n    // Perto do gato o olhar é mais \"fraco\"; longe, vai até a borda do olho\n    const forca = Math.min(Math.hypot(evento.clientX - centroX, evento.clientY - centroY) / 120, 1);\n    this.olharX.set(Math.cos(angulo) * forca);\n    this.olharY.set(Math.sin(angulo) * forca);\n  }\n}\n",
    "parametros": [
      {
        "nome": "pelagem",
        "tipo": "NomePelagem",
        "padrao": "'laranja'",
        "descricao": "Pelagem: `preto`, `branco`, `frajola`, `rajado` ou `laranja`."
      },
      {
        "nome": "cor",
        "tipo": "string",
        "padrao": "''",
        "descricao": "Cor personalizada do pelo (vazio = usa a cor da pelagem)."
      },
      {
        "nome": "tamanho",
        "tipo": "number",
        "padrao": "90",
        "descricao": "Largura do gatinho em pixels."
      }
    ]
  },
  "patinha-bate-botao.ts": {
    "pasta": "src/app/gatinhos",
    "fonte": "import { Component, computed, input } from '@angular/core';\nimport { NomePelagem, montarPelagem } from '../compartilhado/cores';\n\n/**\n * 🐾 Uma patinha sai de trás da borda e dá um tapinha no botão,\n * que treme com o golpe. Tudo em CSS: a pata e o botão usam a mesma\n * duração, então o tremor acontece exatamente no momento do tapa.\n */\n@Component({\n  selector: 'app-patinha-bate-botao',\n  template: `\n    <div class=\"cena\" [style.--intervalo]=\"intervalo() + 's'\">\n      <svg class=\"pata\" viewBox=\"0 0 120 40\" aria-hidden=\"true\">\n        <!-- braço -->\n        <rect x=\"-10\" y=\"8\" width=\"100\" height=\"24\" rx=\"12\" [attr.fill]=\"p().cor\" [attr.stroke]=\"p().contorno\" stroke-width=\"2\" />\n        <!-- patinha e almofadinhas -->\n        <circle cx=\"96\" cy=\"20\" r=\"15\" [attr.fill]=\"corPata()\" [attr.stroke]=\"p().contorno\" stroke-width=\"2\" />\n        <ellipse cx=\"101\" cy=\"20\" rx=\"5\" ry=\"6\" [attr.fill]=\"corAlmofada()\" />\n        <circle cx=\"105\" cy=\"9\" r=\"3\" [attr.fill]=\"corAlmofada()\" />\n        <circle cx=\"109\" cy=\"17\" r=\"3\" [attr.fill]=\"corAlmofada()\" />\n        <circle cx=\"108\" cy=\"27\" r=\"3\" [attr.fill]=\"corAlmofada()\" />\n      </svg>\n      <button type=\"button\">{{ texto() }}</button>\n    </div>\n  `,\n  styles: `\n    :host { display: flex; align-items: center; justify-content: center; width: 100%; height: 100%; overflow: hidden; position: relative; }\n    .cena { position: relative; }\n    button {\n      padding: 12px 20px; border: none; border-radius: 10px; background: #e9c46a; color: #5a4100;\n      font: 600 15px inherit; animation: levar-tapa var(--intervalo) infinite;\n    }\n    /* A pata fica à esquerda, escondida fora da caixa */\n    .pata { position: absolute; right: 100%; top: 50%; width: 120px; margin-top: -20px; animation: tapa var(--intervalo) infinite; }\n    @keyframes tapa {\n      0%, 20% { transform: translateX(-320px); }\n      40% { transform: translateX(-100px); }\n      48% { transform: translateX(6px); }        /* encosta no botão */\n      56%, 100% { transform: translateX(-320px); }\n    }\n    @keyframes levar-tapa {\n      0%, 47%, 70%, 100% { transform: translateX(0) rotate(0); }\n      52% { transform: translateX(12px) rotate(6deg); }\n      58% { transform: translateX(-6px) rotate(-4deg); }\n      64% { transform: translateX(3px) rotate(2deg); }\n    }\n  `,\n})\nexport class PatinhaBateBotao {\n  /** Texto do botão. */\n  readonly texto = input('Não aperte!');\n  /** Pelagem: `preto`, `branco`, `frajola`, `rajado` ou `laranja`. */\n  readonly pelagem = input<NomePelagem>('branco');\n  /** Cor personalizada do pelo (vazio = usa a cor da pelagem). */\n  readonly cor = input('');\n  /** Segundos entre um tapinha e outro. */\n  readonly intervalo = input(2.4);\n\n  /** Cores finais (pelagem + cor personalizada). */\n  protected readonly p = computed(() => montarPelagem(this.pelagem(), this.cor()));\n  /** Almofadinhas: rosadas, ou cinza-escuro em gatos pretos. */\n  protected readonly corAlmofada = computed(() => (this.p().padrao === 'liso' && this.pelagem() === 'preto' ? '#4b3f49' : '#f7a8b8'));\n  /** Patinha branca no frajola (as \"meias\" brancas). */\n  protected readonly corPata = computed(() => (this.p().padrao === 'frajola' ? this.p().detalhe : this.p().cor));\n}\n",
    "parametros": [
      {
        "nome": "texto",
        "tipo": "string",
        "padrao": "'Não aperte!'",
        "descricao": "Texto do botão."
      },
      {
        "nome": "pelagem",
        "tipo": "NomePelagem",
        "padrao": "'branco'",
        "descricao": "Pelagem: `preto`, `branco`, `frajola`, `rajado` ou `laranja`."
      },
      {
        "nome": "cor",
        "tipo": "string",
        "padrao": "''",
        "descricao": "Cor personalizada do pelo (vazio = usa a cor da pelagem)."
      },
      {
        "nome": "intervalo",
        "tipo": "number",
        "padrao": "2.4",
        "descricao": "Segundos entre um tapinha e outro."
      }
    ]
  },
  "pegadas-andando.ts": {
    "pasta": "src/app/gatinhos",
    "fonte": "import { Component, computed, input } from '@angular/core';\n\n/**\n * 🐾 Trilha de pegadas: um gato invisível atravessa a caixa e as\n * pegadas aparecem uma de cada vez, alternando esquerda e direita\n * (como na neve!), e depois somem.\n */\n@Component({\n  selector: 'app-pegadas-andando',\n  template: `\n    @for (p of pegadas(); track $index) {\n      <svg class=\"pegada\" viewBox=\"0 0 40 40\" [style.left.%]=\"p.x\" [style.top.%]=\"p.y\"\n           [style.animation-duration.s]=\"duracao()\" [style.animation-delay.s]=\"p.atraso\" aria-hidden=\"true\">\n        <ellipse cx=\"20\" cy=\"26\" rx=\"9\" ry=\"8\" [attr.fill]=\"cor()\" />\n        <ellipse cx=\"9\" cy=\"15\" rx=\"3.5\" ry=\"4.5\" [attr.fill]=\"cor()\" />\n        <ellipse cx=\"16\" cy=\"9\" rx=\"3.5\" ry=\"4.5\" [attr.fill]=\"cor()\" />\n        <ellipse cx=\"24\" cy=\"9\" rx=\"3.5\" ry=\"4.5\" [attr.fill]=\"cor()\" />\n        <ellipse cx=\"31\" cy=\"15\" rx=\"3.5\" ry=\"4.5\" [attr.fill]=\"cor()\" />\n      </svg>\n    }\n  `,\n  styles: `\n    :host { display: block; position: relative; width: 100%; height: 100%; overflow: hidden; }\n    .pegada { position: absolute; width: 22px; height: 22px; rotate: 90deg; opacity: 0; animation: pisar linear infinite; }\n    @keyframes pisar {\n      0% { opacity: 0; transform: scale(.6); }\n      3% { opacity: 1; transform: scale(1); }\n      45% { opacity: 1; }\n      60%, 100% { opacity: 0; }\n    }\n  `,\n})\nexport class PegadasAndando {\n  /** Cor das pegadas. */\n  readonly cor = input('#7c3aed');\n  /** Quantas pegadas na trilha. */\n  readonly quantidade = input(14);\n  /** Segundos para a trilha inteira aparecer e sumir. */\n  readonly duracao = input(5);\n\n  /** Pegadas em zigue-zague: pares pares em cima, ímpares embaixo. */\n  protected readonly pegadas = computed(() =>\n    Array.from({ length: this.quantidade() }, (_, i) => ({\n      x: 3 + (i / this.quantidade()) * 90,\n      y: i % 2 ? 54 : 38,\n      atraso: (i / this.quantidade()) * this.duracao() * 0.5,\n    })),\n  );\n}\n",
    "parametros": [
      {
        "nome": "cor",
        "tipo": "string",
        "padrao": "'#7c3aed'",
        "descricao": "Cor das pegadas."
      },
      {
        "nome": "quantidade",
        "tipo": "number",
        "padrao": "14",
        "descricao": "Quantas pegadas na trilha."
      },
      {
        "nome": "duracao",
        "tipo": "number",
        "padrao": "5",
        "descricao": "Segundos para a trilha inteira aparecer e sumir."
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
  "rabo-atras-sofa.ts": {
    "pasta": "src/app/gatinhos",
    "fonte": "import { Component, computed, input } from '@angular/core';\nimport { NomePelagem, montarPelagem } from '../compartilhado/cores';\n\n/**\n * 🛋️ O gato está escondido atrás do sofá… mas o rabo entrega!\n * Só o rabinho aparece, ondulando devagar. Passe o mouse e ele fica agitado.\n */\n@Component({\n  selector: 'app-rabo-atras-sofa',\n  template: `\n    <svg viewBox=\"0 0 200 120\" aria-hidden=\"true\">\n      <!-- rabo: duas partes que giram em ritmos diferentes -->\n      <g transform=\"translate(120 70)\">\n        <g class=\"base\">\n          <path d=\"M0 0 C2 -16 -6 -28 -2 -40\" [attr.stroke]=\"p().contorno\" stroke-width=\"11\" />\n          <path d=\"M0 0 C2 -16 -6 -28 -2 -40\" [attr.stroke]=\"p().cor\" stroke-width=\"7.5\" />\n          @if (p().padrao === 'rajado') {\n            <path d=\"M0 0 C2 -16 -6 -28 -2 -40\" [attr.stroke]=\"p().detalhe\" stroke-width=\"7.5\" stroke-dasharray=\"4 6\" stroke-linecap=\"butt\" />\n          }\n          <g transform=\"translate(-2 -40)\">\n            <g class=\"ponta\">\n              <path d=\"M0 0 C2 -10 10 -14 14 -10\" [attr.stroke]=\"p().contorno\" stroke-width=\"11\" />\n              <path d=\"M0 0 C2 -10 10 -14 14 -10\" [attr.stroke]=\"p().padrao === 'frajola' ? p().detalhe : p().cor\" stroke-width=\"7.5\" />\n            </g>\n          </g>\n        </g>\n      </g>\n      <!-- sofá -->\n      <rect x=\"20\" y=\"62\" width=\"160\" height=\"40\" rx=\"12\" fill=\"#7c3aed\" />\n      <rect x=\"10\" y=\"70\" width=\"26\" height=\"40\" rx=\"10\" fill=\"#6d28d9\" />\n      <rect x=\"164\" y=\"70\" width=\"26\" height=\"40\" rx=\"10\" fill=\"#6d28d9\" />\n      <rect x=\"36\" y=\"86\" width=\"128\" height=\"22\" rx=\"6\" fill=\"#8b5cf6\" />\n      <rect x=\"26\" y=\"108\" width=\"8\" height=\"8\" fill=\"#3b1d6e\" /><rect x=\"166\" y=\"108\" width=\"8\" height=\"8\" fill=\"#3b1d6e\" />\n    </svg>\n  `,\n  styles: `\n    :host { display: flex; align-items: flex-end; justify-content: center; width: 100%; height: 100%; }\n    svg { width: 90%; max-width: 300px; }\n    path { fill: none; stroke-linecap: round; }\n    .base, .ponta { transform-box: view-box; transform-origin: 0 0; }\n    .base { animation: base 2.4s ease-in-out infinite alternate; }\n    .ponta { animation: ponta 1.6s ease-in-out infinite alternate; }\n    :host(:hover) .base { animation-duration: .5s; }\n    :host(:hover) .ponta { animation-duration: .3s; }\n    @keyframes base { from { transform: rotate(-12deg); } to { transform: rotate(14deg); } }\n    @keyframes ponta { from { transform: rotate(-30deg); } to { transform: rotate(25deg); } }\n  `,\n})\nexport class RaboAtrasSofa {\n  /** Pelagem: `preto`, `branco`, `frajola`, `rajado` ou `laranja`. */\n  readonly pelagem = input<NomePelagem>('rajado');\n  /** Cor personalizada do pelo (vazio = usa a cor da pelagem). */\n  readonly cor = input('');\n\n  protected readonly p = computed(() => montarPelagem(this.pelagem(), this.cor()));\n}\n",
    "parametros": [
      {
        "nome": "pelagem",
        "tipo": "NomePelagem",
        "padrao": "'rajado'",
        "descricao": "Pelagem: `preto`, `branco`, `frajola`, `rajado` ou `laranja`."
      },
      {
        "nome": "cor",
        "tipo": "string",
        "padrao": "''",
        "descricao": "Cor personalizada do pelo (vazio = usa a cor da pelagem)."
      }
    ]
  },
  "varal-gatinhos.ts": {
    "pasta": "src/app/gatinhos",
    "fonte": "import { Component, computed, input } from '@angular/core';\nimport { GatoFrente } from '../compartilhado/gato-frente';\nimport { NOMES_PELAGENS } from '../compartilhado/cores';\n\n/**\n * 👕 Varal de gatinhos: vários gatos pendurados num fio, balançando\n * em \"onda\" (cada um começa o balanço um pouquinho depois do anterior).\n */\n@Component({\n  selector: 'app-varal-gatinhos',\n  imports: [GatoFrente],\n  template: `\n    <div class=\"corda\"></div>\n    <div class=\"fila\">\n      @for (gato of gatos(); track $index) {\n        <div class=\"pendente\" [style.animation-delay]=\"gato.atraso\">\n          <span class=\"prendedor\"></span>\n          <app-gato-frente [pelagem]=\"gato.pelagem\" [tamanho]=\"tamanho()\" bracos=\"cima\" [olharX]=\"gato.olhar\" />\n        </div>\n      }\n    </div>\n  `,\n  styles: `\n    :host { display: block; position: relative; width: 100%; height: 100%; padding-top: 18px; box-sizing: border-box; }\n    .corda { position: absolute; top: 22px; left: 0; right: 0; height: 3px; background: #b08968; }\n    .fila { display: flex; justify-content: space-evenly; }\n    .pendente { display: flex; flex-direction: column; align-items: center; transform-origin: 50% 0; animation: onda 1.4s ease-in-out infinite alternate; }\n    .prendedor { width: 8px; height: 16px; background: #e76f51; border-radius: 2px; margin-bottom: -8px; z-index: 1; }\n    @keyframes onda { from { transform: rotate(-10deg); } to { transform: rotate(10deg); } }\n  `,\n})\nexport class VaralGatinhos {\n  /** Quantos gatinhos ficam no varal. */\n  readonly quantidade = input(5);\n  /** Largura de cada gatinho em pixels. */\n  readonly tamanho = input(44);\n  /** Atraso (s) entre um gatinho e o próximo, criando o efeito de onda. */\n  readonly defasagem = input(0.2);\n\n  protected readonly gatos = computed(() =>\n    Array.from({ length: this.quantidade() }, (_, i) => ({\n      pelagem: NOMES_PELAGENS[i % NOMES_PELAGENS.length],\n      atraso: `${-i * this.defasagem()}s`,\n      olhar: i % 2 ? 0.7 : -0.7,\n    })),\n  );\n}\n",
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
    "fonte": "/**\n * 🎨 PELAGENS\n *\n * Cada pelagem define as cores de um gato de verdade:\n * - `cor`      → cor principal do pelo\n * - `detalhe`  → cor das listras (rajado) ou das manchas brancas (frajola)\n * - `padrao`   → 'liso', 'rajado' ou 'frajola' (preto e branco)\n * - `olhos`    → cor da íris\n * - `contorno` → cor do traço em volta do desenho\n * - `nariz`    → cor do narizinho\n *\n * Todos os gatos aceitam `pelagem=\"preto\"` (ou outra) e, se quiser,\n * `cor`, `corDetalhe` e `corOlhos` para personalizar.\n */\nexport type PadraoPelo = 'liso' | 'rajado' | 'frajola';\nexport type NomePelagem = 'preto' | 'branco' | 'frajola' | 'rajado' | 'laranja';\n\nexport interface Pelagem {\n  cor: string;\n  detalhe: string;\n  padrao: PadraoPelo;\n  olhos: string;\n  contorno: string;\n  nariz: string;\n}\n\nexport const PELAGENS: Record<NomePelagem, Pelagem> = {\n  preto: { cor: '#25222b', detalhe: '#25222b', padrao: 'liso', olhos: '#c6dd3e', contorno: '#0c0a10', nariz: '#4b3f49' },\n  branco: { cor: '#f8f6f2', detalhe: '#e4ddd4', padrao: 'liso', olhos: '#5fb0e6', contorno: '#4b4257', nariz: '#f1a3b4' },\n  frajola: { cor: '#25222b', detalhe: '#f8f6f2', padrao: 'frajola', olhos: '#e9c440', contorno: '#0c0a10', nariz: '#f1a3b4' },\n  rajado: { cor: '#a2a1aa', detalhe: '#56545f', padrao: 'rajado', olhos: '#9ccc4f', contorno: '#2e2b35', nariz: '#c98a95' },\n  laranja: { cor: '#f0a04b', detalhe: '#c4661c', padrao: 'rajado', olhos: '#d9a320', contorno: '#4a2a12', nariz: '#e88a8a' },\n};\n\n/** Lista com o nome de todas as pelagens, na ordem de exibição. */\nexport const NOMES_PELAGENS = Object.keys(PELAGENS) as NomePelagem[];\n\n/** Nomes \"bonitos\" para mostrar na tela. */\nexport const ROTULOS_PELAGENS: Record<NomePelagem, string> = {\n  preto: 'Pretinho',\n  branco: 'Branquinho',\n  frajola: 'Preto e branco',\n  rajado: 'Cinza rajado',\n  laranja: 'Laranjinha',\n};\n\n/**\n * Junta uma pelagem pronta com cores personalizadas.\n * Valores vazios ('') mantêm a cor original da pelagem.\n */\nexport function montarPelagem(nome: NomePelagem, cor = '', detalhe = '', olhos = ''): Pelagem {\n  const base = PELAGENS[nome] ?? PELAGENS.laranja;\n  return { ...base, cor: cor || base.cor, detalhe: detalhe || base.detalhe, olhos: olhos || base.olhos };\n}\n\n/** Sorteia o nome de uma pelagem. */\nexport function pelagemAleatoria(): NomePelagem {\n  return NOMES_PELAGENS[Math.floor(Math.random() * NOMES_PELAGENS.length)];\n}\n\n/**\n * Escurece (fator < 1) ou clareia (fator > 1) uma cor hexadecimal.\n * Usado para pintar as patinhas do lado de lá um pouco mais escuras.\n */\nexport function ajustarCor(hex: string, fator: number): string {\n  const m = /^#?([\\da-f]{2})([\\da-f]{2})([\\da-f]{2})$/i.exec(hex);\n  if (!m) return hex; // cores CSS por nome ficam como estão\n  const canal = (v: string) => Math.max(0, Math.min(255, Math.round(parseInt(v, 16) * fator)));\n  return '#' + [m[1], m[2], m[3]].map((v) => canal(v).toString(16).padStart(2, '0')).join('');\n}\n\n/** Gera ids únicos para <clipPath>/<filter> de cada desenho SVG. */\nlet contadorIds = 0;\nexport function novoIdSvg(prefixo: string): string {\n  return `${prefixo}-${++contadorIds}`;\n}\n\n/** `true` se a cor (hex) for escura — útil para escolher bigodes claros ou escuros. */\nexport function ehCorEscura(hex: string): boolean {\n  const m = /^#?([\\da-f]{2})([\\da-f]{2})([\\da-f]{2})$/i.exec(hex);\n  if (!m) return false;\n  const [r, g, b] = [m[1], m[2], m[3]].map((v) => parseInt(v, 16));\n  return r * 0.3 + g * 0.59 + b * 0.11 < 70;\n}\n",
    "parametros": []
  },
  "galope-real.ts": {
    "pasta": "src/app/compartilhado",
    "fonte": "/**\n * 📷 Silhuetas de um gato REAL galopando, quadro a quadro.\n *\n * Fonte: Eadweard Muybridge, \"Animal Locomotion\", prancha 719 — \"Cat galloping\"\n * (1887, domínio público). As fotos foram recortadas em silhuetas pelo projeto\n * qflow-kit (licença MIT, github.com/llkhacquan/qflow-kit) e vetorizadas aqui\n * com potrace. Cada string é o `d` de um `<path>` num quadro de 256 × 144.\n */\nexport const GALOPE_REAL: readonly string[] = [\n  'M99.5 141.1C94.9 140.3 88.3 136.0 82.8 130.2C78.0 125.3 78.1 125.0 83.4 121.3C88.1 118.0 90.7 112.4 89.1 109.2C87.1 105.3 86.1 102.3 85.5 98.8C84.7 93.6 83.6 93.9 72.9 101.9C59.2 112.2 52.2 114.5 35.8 114.3C23.2 114.2 19.0 113.2 19.0 110.5C19.0 106.9 31.0 105.4 32.9 108.8C33.6 109.9 34.2 110.1 34.7 109.4C35.2 108.8 39.0 108.0 43.3 107.7C48.3 107.3 52.0 106.4 53.8 105.2C55.3 104.2 61.2 100.3 67.0 96.6C72.8 92.8 78.6 89.0 80.0 88.0C81.4 87.1 85.6 84.2 89.5 81.6C96.0 77.1 103.0 74.6 103.0 76.7C103.0 77.2 104.3 77.5 106.0 77.2C108.0 76.9 109.0 76.2 109.0 75.0C109.0 71.4 122.8 70.9 138.2 74.1C150.6 76.7 165.4 78.0 169.5 76.8C171.1 76.4 174.6 76.0 177.1 76.0C180.0 76.0 183.9 75.0 187.2 73.5C195.9 69.4 199.3 70.5 195.0 76.0C192.6 79.0 192.5 80.0 194.5 80.0C195.3 80.0 196.0 80.7 196.0 81.6C196.0 83.1 196.8 83.2 202.0 82.7C207.0 82.1 208.0 82.3 208.0 83.5C208.0 84.4 208.7 85.3 209.5 85.6C210.3 86.0 211.0 87.1 211.0 88.1C211.0 90.0 210.5 90.2 202.5 90.5C200.7 90.5 198.4 91.6 196.8 93.3C195.3 94.8 193.7 96.0 193.3 96.0C192.8 96.0 191.6 97.5 190.5 99.2C187.5 104.3 184.9 106.6 179.8 108.5C176.0 109.9 175.0 110.8 175.0 112.5C175.0 115.2 172.5 117.6 168.7 118.6C167.1 118.9 165.4 120.3 164.7 121.7C163.3 124.7 160.5 125.4 152.4 124.5C146.5 123.9 145.9 123.6 146.2 121.7C146.5 119.8 147.3 119.4 152.0 119.0C157.1 118.5 157.5 118.3 157.2 116.0C156.8 112.6 155.2 111.9 149.5 112.6C146.8 113.0 138.9 113.4 132.1 113.4C122.4 113.5 119.5 113.9 119.2 115.0C118.5 116.9 110.3 124.8 105.8 127.8C103.7 129.1 102.0 131.0 102.0 131.9C102.0 134.1 109.0 137.2 113.3 136.9C117.8 136.6 121.2 137.9 120.8 139.9C120.4 141.7 107.2 142.4 99.5 141.1Z',\n  'M69.7 139.0C58.6 138.3 59.0 138.5 56.3 130.5C51.8 117.5 52.2 111.6 57.5 110.6C62.9 109.5 71.0 102.6 71.0 99.0C71.0 94.9 68.3 95.0 62.3 99.6C51.4 107.9 36.7 113.5 23.0 114.4C12.6 115.1 9.7 114.3 11.6 111.3C12.8 109.4 14.9 108.8 27.0 106.9C37.9 105.3 42.1 103.7 49.4 98.6C53.0 96.1 56.3 94.0 56.7 94.0C57.2 94.0 59.8 92.4 62.5 90.4C65.3 88.5 68.8 86.3 70.5 85.6C72.2 84.9 74.6 83.2 76.0 81.8C79.9 78.0 87.5 75.4 102.9 72.4C111.4 70.7 114.1 70.8 139.7 72.6C147.8 73.2 149.3 73.0 152.8 71.2C155.0 70.1 158.6 68.8 160.7 68.4C162.8 68.0 166.7 66.9 169.3 65.9C171.9 64.8 176.0 64.0 178.4 64.0C180.8 64.0 186.1 62.9 190.1 61.6C194.2 60.3 200.1 58.9 203.2 58.5C207.1 58.0 209.0 57.3 209.0 56.4C209.0 55.5 210.2 55.0 212.6 55.0C216.0 55.0 216.1 55.1 215.5 58.0C215.0 60.4 215.2 61.1 216.7 61.7C219.0 62.5 223.9 68.0 224.0 69.8C224.0 70.6 224.7 72.7 225.6 74.5C227.6 78.8 227.1 81.1 223.8 83.0C221.3 84.4 221.0 84.3 219.7 82.6C218.5 81.0 217.9 80.9 214.8 81.9C212.8 82.6 209.5 82.8 207.2 82.4C202.8 81.7 194.0 84.5 194.0 86.6C194.0 87.2 193.1 88.9 192.0 90.3C190.8 91.8 190.0 94.3 190.0 96.8C190.0 99.5 189.1 102.1 187.0 105.1C185.4 107.5 184.0 110.0 184.0 110.5C184.0 112.6 178.1 118.0 175.8 118.0C170.3 118.0 169.5 113.7 174.5 111.6C176.4 110.8 178.0 109.6 178.0 109.0C178.0 107.3 168.7 101.9 167.0 102.7C155.9 107.8 145.0 110.1 128.5 111.0C109.1 112.0 103.5 113.3 95.7 118.5C89.0 122.9 80.2 125.4 74.3 124.5C68.9 123.7 67.9 125.5 71.0 130.5C72.7 133.3 73.8 134.0 76.3 134.0C80.2 134.1 83.5 136.3 82.7 138.5C82.3 139.3 81.5 139.9 80.8 139.8C80.1 139.8 75.1 139.4 69.7 139.0Z',\n  'M32.8 141.3C31.4 141.0 31.0 139.8 31.0 136.3C31.0 129.3 28.7 131.0 26.4 139.8C25.9 141.5 22.1 141.3 21.4 139.5C19.9 135.7 24.0 128.5 32.6 119.7C37.3 114.9 41.6 111.0 42.1 111.0C43.4 111.0 56.0 98.3 56.0 97.0C56.0 96.5 57.8 95.2 60.0 94.3C64.5 92.3 64.9 91.5 62.0 90.7C59.9 90.2 44.5 99.1 35.4 106.1C29.1 111.0 26.0 111.3 26.0 107.0C26.0 104.6 26.6 103.8 29.2 102.7C31.0 101.9 33.4 100.3 34.4 99.1C35.5 98.0 37.1 97.0 38.0 97.0C38.9 97.0 40.6 95.7 41.8 94.1C45.9 88.5 62.7 78.0 67.5 78.0C69.0 78.0 71.1 77.5 72.2 76.9C73.4 76.3 80.4 75.6 87.9 75.3C95.4 75.1 104.9 74.2 109.0 73.4C113.1 72.5 121.7 71.6 128.0 71.4C142.0 70.8 146.7 69.7 154.7 65.4C158.1 63.5 161.9 62.0 163.3 62.0C164.7 62.0 168.8 61.1 172.4 59.9C176.1 58.8 181.4 58.0 184.3 58.0C191.2 58.2 209.1 55.1 211.1 53.4C214.1 50.8 217.0 51.6 217.0 55.2C217.0 57.5 218.0 59.2 220.9 61.9C223.4 64.2 225.2 67.0 225.9 69.7C226.5 72.0 227.5 74.2 228.0 74.5C229.8 75.6 229.0 78.8 226.4 80.9C223.4 83.2 220.0 83.7 220.0 81.7C220.0 79.5 198.5 80.2 196.0 82.5C194.0 84.3 194.0 84.4 195.9 86.4C198.7 89.5 199.5 94.6 197.6 97.5C196.7 98.8 196.0 101.1 196.0 102.5C196.0 103.9 195.3 106.6 194.6 108.5C193.2 111.7 192.7 112.0 189.1 112.0C185.5 112.0 185.0 111.7 185.0 109.7C185.0 108.1 185.9 106.9 187.5 106.2C191.1 104.5 190.6 103.2 185.2 100.9C182.6 99.7 179.2 98.2 177.7 97.4C173.9 95.5 171.1 95.6 167.5 97.8C157.4 104.0 139.8 107.6 125.5 106.6C102.2 104.8 84.0 107.2 71.0 113.6C62.7 117.7 55.8 120.0 51.7 120.0C45.9 120.0 41.3 123.5 39.1 129.5C36.6 136.2 36.6 136.4 38.5 138.0C42.1 141.0 38.9 142.9 32.8 141.3Z',\n  'M19.0 124.6C19.0 122.8 20.3 121.2 23.4 118.9C27.3 116.1 30.0 113.0 28.4 113.0C28.1 113.0 25.2 114.5 22.0 116.2C15.8 119.7 13.1 119.3 14.4 115.4C15.2 113.0 34.3 100.2 43.4 96.0C47.1 94.2 52.5 90.9 55.4 88.6C58.2 86.3 61.3 84.1 62.2 83.7C64.2 83.0 64.7 81.0 62.9 81.0C61.4 81.0 52.5 83.8 44.6 86.7C37.5 89.4 24.0 97.1 18.7 101.6C11.9 107.3 9.3 102.2 15.9 96.1C25.2 87.6 36.0 81.4 54.2 74.4C66.4 69.7 74.9 68.2 90.1 68.1C97.6 68.1 105.9 67.4 110.6 66.4C114.9 65.5 125.9 64.4 135.0 64.0C149.9 63.4 152.1 63.1 157.3 60.6C164.6 57.3 173.8 55.7 186.0 55.5C202.3 55.3 212.2 54.0 214.7 51.7C217.9 48.8 220.3 50.1 219.5 54.2C218.9 57.2 219.3 57.8 222.9 60.5C225.9 62.7 227.0 64.4 227.5 67.2C227.9 69.2 228.8 71.6 229.5 72.7C231.6 75.3 231.3 77.7 228.8 79.4C226.3 81.1 222.0 81.5 222.0 80.1C222.0 79.6 219.9 79.1 217.2 79.1C214.6 79.1 209.6 79.1 206.1 79.0C201.4 78.9 199.2 79.4 198.1 80.5C196.2 82.4 197.9 84.0 201.8 84.0C205.2 84.0 213.0 92.1 213.0 95.5C213.0 98.9 211.3 102.0 209.5 102.0C208.5 102.0 208.0 100.9 208.0 98.6C208.0 96.4 207.4 95.0 206.4 94.6C201.9 92.9 200.6 95.1 204.0 98.8C207.8 102.9 205.1 111.0 200.0 111.0C197.9 111.0 197.8 110.7 198.3 106.6C198.9 102.2 198.9 102.2 195.1 100.7C193.1 99.8 189.6 98.8 187.4 98.4C185.3 98.1 181.1 96.8 178.2 95.8C172.4 93.7 171.4 93.7 160.0 96.9C147.5 100.4 133.7 100.6 113.7 97.4C107.9 96.4 80.2 101.6 69.0 105.7C63.8 107.6 56.5 109.6 52.8 110.0C44.5 111.1 38.8 113.8 33.0 119.2C25.0 126.7 19.0 129.0 19.0 124.6Z',\n  'M20.7 120.3C19.1 118.8 20.3 117.0 24.5 114.3C27.0 112.8 29.3 110.7 29.6 109.8C29.9 108.8 30.6 108.0 31.1 108.0C31.6 108.0 32.0 107.3 32.0 106.5C32.0 104.8 29.4 104.5 28.4 106.1C27.3 107.9 19.7 111.0 16.2 111.0C10.9 111.0 12.2 107.3 18.5 104.2C21.2 102.8 25.3 100.3 27.5 98.5C33.7 93.6 40.4 90.0 43.5 90.0C46.4 90.0 56.0 85.0 59.2 81.8C60.2 80.8 61.7 80.0 62.5 80.0C64.4 80.0 64.5 76.4 62.7 75.7C61.9 75.4 59.3 76.1 56.9 77.2C54.5 78.3 47.8 80.7 42.0 82.6C23.5 88.5 18.2 90.7 14.5 94.0C13.4 95.0 11.3 96.2 9.8 96.5C5.5 97.6 6.0 93.3 10.7 88.9C17.0 83.2 20.3 81.3 28.2 79.1C32.4 77.9 41.5 74.5 48.3 71.5C61.4 65.7 74.0 63.0 86.7 63.0C89.9 63.0 98.3 62.3 105.3 61.3C117.5 59.7 118.8 59.7 130.3 61.3C145.2 63.4 148.0 63.4 152.8 61.4C159.9 58.4 171.0 57.1 183.5 57.9C190.0 58.3 208.0 55.3 210.1 53.4C210.9 52.7 212.7 52.0 213.9 52.0C216.0 52.0 216.2 52.3 215.6 55.4C215.0 58.6 215.3 59.1 219.5 62.5C222.8 65.3 224.0 67.0 224.0 68.9C224.0 70.4 224.7 72.5 225.5 73.6C230.1 79.7 224.1 85.5 215.4 83.2C202.7 79.8 195.2 80.4 193.1 85.0C191.4 89.0 191.4 89.0 201.2 90.6C217.5 93.2 219.1 93.8 222.7 97.6C226.9 102.2 227.1 105.0 223.2 105.0C221.7 105.0 219.6 104.4 218.5 103.6C213.9 100.5 206.7 100.8 210.5 104.0C212.2 105.4 212.6 113.5 211.0 114.5C209.2 115.6 206.2 114.0 205.1 111.1C203.4 107.2 198.0 104.9 188.0 104.0C178.3 103.0 171.6 100.9 168.3 97.8L166.0 95.6L156.7 97.6C145.3 100.0 129.8 100.0 117.7 97.6C102.1 94.6 92.2 95.3 76.5 100.5C66.7 103.8 60.8 105.0 54.8 105.0C44.6 105.0 41.7 106.3 34.1 114.1C27.5 120.8 23.1 122.8 20.7 120.3Z',\n  'M33.0 115.0C33.0 113.5 32.2 112.8 30.0 112.3C25.8 111.5 26.2 109.0 30.9 105.2C33.4 103.2 35.3 100.5 36.3 97.7C39.3 88.8 42.5 85.0 47.0 85.0C54.2 85.0 64.5 78.2 65.2 73.0C65.7 69.0 62.8 69.4 51.7 74.8C46.1 77.5 39.0 80.5 36.0 81.5C29.1 83.7 17.5 89.4 13.3 92.6C6.5 97.8 4.4 93.5 11.0 87.6C13.2 85.6 15.6 84.0 16.3 84.0C17.0 84.0 18.0 83.2 18.7 82.1C19.3 81.1 21.5 79.9 23.6 79.6C25.6 79.2 28.0 78.5 28.9 78.1C29.8 77.7 37.5 73.9 46.0 69.7C65.0 60.5 70.0 59.3 95.1 57.9L114.8 56.8L126.1 60.0C136.1 62.8 138.2 63.1 144.5 62.5C148.3 62.1 158.5 61.6 167.0 61.5C175.5 61.4 184.3 60.8 186.5 60.1C188.7 59.5 193.5 59.0 197.1 59.0C201.3 59.0 204.3 58.5 205.6 57.5C208.5 55.3 210.0 55.7 210.0 58.7C210.0 60.4 211.3 62.5 214.0 65.1C216.1 67.2 218.2 70.1 218.5 71.7C218.9 73.2 219.5 75.3 220.1 76.2C221.7 79.3 221.1 82.7 218.5 84.4C215.8 86.2 213.0 86.5 213.0 85.0C213.0 84.5 210.8 84.0 208.1 84.0C205.4 84.0 202.0 83.6 200.6 83.0C197.1 81.7 192.1 83.6 191.4 86.5C190.1 91.9 191.1 93.1 199.5 96.0C203.9 97.4 208.5 99.2 209.7 99.8C210.9 100.5 214.1 101.5 216.9 102.1C219.7 102.7 222.6 103.9 223.3 104.9C223.9 105.9 225.3 106.9 226.2 107.3C227.2 107.6 228.0 108.7 228.0 109.6C228.0 111.0 227.2 111.2 222.5 110.6C218.0 110.1 217.0 110.3 217.0 111.5C217.0 113.7 212.7 113.4 209.7 111.0C206.9 108.8 198.5 107.0 190.8 107.0C181.0 107.0 172.0 104.3 167.3 99.9C163.6 96.5 162.3 95.9 160.2 96.4C158.7 96.8 150.2 97.3 141.2 97.7C123.7 98.3 114.4 97.1 105.2 92.9C98.5 89.9 93.3 90.4 83.9 95.0C73.5 100.1 71.0 100.5 59.2 99.0C47.5 97.5 45.6 98.1 44.0 104.0C42.0 111.4 38.7 116.5 35.7 116.8C33.5 117.1 33.0 116.7 33.0 115.0Z',\n  'M205.0 128.0C197.6 125.6 188.9 120.5 178.2 112.3C175.8 110.5 173.2 109.0 172.5 109.0C171.7 109.0 169.7 107.6 168.0 106.0C162.6 100.7 158.9 99.7 146.5 100.3C129.6 101.2 103.4 97.5 97.6 93.4C94.8 91.5 91.7 91.6 88.9 93.9C79.4 101.3 70.2 102.6 59.5 98.0C53.4 95.4 52.1 96.3 52.8 103.1C53.3 108.9 52.1 111.9 48.0 114.3C42.1 117.8 40.3 114.1 44.7 107.4C45.7 105.7 45.8 104.2 45.1 100.9C43.9 95.4 45.0 86.0 47.0 84.9C47.8 84.4 50.3 83.6 52.5 83.0C58.5 81.4 59.8 80.0 60.1 74.5C60.5 67.8 59.2 67.7 49.4 74.2C45.1 77.1 37.7 81.4 33.0 83.8C21.7 89.5 16.0 93.0 16.0 94.0C16.0 95.2 5.0 101.1 4.0 100.5C3.4 100.1 3.0 99.4 3.0 98.7C3.0 97.2 11.1 89.0 12.7 89.0C13.4 89.0 14.4 88.1 14.9 87.1C15.5 86.1 17.2 84.7 18.7 84.0C24.3 81.7 33.7 76.0 41.3 70.3C44.4 67.9 47.3 66.0 47.6 66.0C47.9 66.0 49.4 65.2 50.8 64.1C52.3 63.1 58.2 60.8 64.0 58.9C82.4 53.2 103.6 53.8 121.4 60.7L130.4 64.2L154.0 64.2C178.5 64.1 194.4 62.7 197.1 60.4C200.0 57.8 203.0 58.6 203.0 61.9C203.0 64.2 204.0 65.7 207.5 68.6C210.2 70.8 212.0 73.1 212.0 74.4C212.1 75.5 212.7 77.6 213.5 79.0C215.7 82.8 215.3 85.6 212.4 87.9C209.1 90.5 207.5 90.5 198.0 88.1C188.3 85.7 185.6 86.7 184.7 93.2C183.9 99.0 184.0 99.1 197.0 102.1C215.1 106.2 221.0 109.1 221.0 113.5C221.0 116.5 217.1 116.9 210.5 114.5C208.3 113.7 204.7 113.1 202.5 113.0L198.5 113.0L201.8 116.2C203.8 118.2 207.8 120.4 212.1 122.0C227.5 127.4 220.6 133.1 205.0 128.0Z',\n  'M164.8 138.8C163.9 138.1 163.0 136.3 162.6 134.9C162.3 133.5 160.5 130.3 158.5 127.7C155.3 123.6 149.0 109.8 149.0 107.1C149.0 106.5 147.1 106.0 144.8 106.0C137.5 106.0 121.0 102.7 105.5 98.3C94.4 95.2 92.6 95.2 86.5 98.4C82.7 100.5 80.3 101.0 74.9 101.0C67.4 101.0 66.2 102.1 70.0 105.5C72.3 107.5 72.4 110.9 70.6 116.0C68.8 121.0 65.7 120.8 64.9 115.7C64.6 113.5 63.0 110.6 61.3 108.7C57.5 104.6 53.0 96.9 53.0 94.4C53.1 92.1 55.5 89.2 59.2 86.7C62.3 84.8 62.7 83.0 60.8 80.0C59.8 78.5 59.8 77.4 60.8 74.7C62.5 70.0 62.3 68.0 60.2 68.0C58.2 68.0 47.7 74.0 44.5 77.0C43.4 78.0 40.0 80.2 37.0 81.8C28.0 86.6 23.6 89.4 13.8 96.8C10.6 99.2 7.8 101.5 7.5 102.1C6.8 103.1 3.0 103.4 3.0 102.4C3.0 101.3 7.3 94.0 8.0 94.0C8.3 94.0 10.4 92.3 12.6 90.2C14.7 88.2 17.6 85.8 19.0 85.0C25.9 81.0 28.8 79.0 36.2 73.5C48.2 64.6 52.1 62.6 65.8 58.5C77.9 54.9 78.7 54.7 89.4 55.3C99.9 55.8 110.2 57.8 114.4 60.1C115.4 60.7 117.8 62.1 119.7 63.1C122.9 64.9 127.8 66.5 138.5 69.2C141.3 69.9 144.9 69.8 150.8 68.9C158.2 67.8 159.5 67.9 164.5 69.5C169.1 71.1 170.7 71.2 174.7 70.3C177.3 69.6 182.8 68.6 186.8 67.9C190.8 67.2 194.5 66.1 195.1 65.3C195.7 64.6 197.3 64.0 198.7 64.0C200.9 64.0 201.0 64.3 200.5 67.2C199.9 70.2 200.3 70.9 204.3 74.2C207.6 76.9 208.9 78.8 209.3 81.6C209.6 83.6 210.7 86.1 211.6 87.1C213.3 88.9 213.3 89.2 211.4 91.7C207.9 96.3 206.8 96.6 198.8 94.8C194.8 93.9 190.6 92.9 189.5 92.5C185.9 91.4 182.7 95.5 183.4 100.3C184.2 105.3 184.7 106.0 187.1 106.0C188.2 106.0 193.9 107.5 199.8 109.4C205.7 111.2 213.4 113.3 217.0 113.9C224.9 115.4 227.0 116.5 227.0 119.0C227.0 121.0 221.4 123.5 218.9 122.5C218.1 122.3 210.3 121.1 201.5 120.0C185.4 118.0 174.2 115.1 172.0 112.4C171.3 111.6 169.6 111.0 168.2 111.0C165.8 111.0 165.7 111.1 166.4 116.5C167.1 122.8 169.6 130.9 171.4 132.8C172.1 133.5 175.8 134.4 179.6 134.8C185.7 135.4 186.5 135.7 186.8 137.8C187.1 140.0 187.0 140.0 176.8 140.0C170.0 140.0 165.8 139.6 164.8 138.8Z',\n  'M132.8 139.8C130.8 136.9 130.4 135.0 130.0 124.4C129.4 110.2 129.1 109.7 120.7 108.0C117.3 107.3 111.0 105.6 106.7 104.2L99.0 101.7L96.2 103.6C94.7 104.7 92.0 106.2 90.2 106.9C86.0 108.6 86.2 109.4 90.9 111.2C95.8 113.1 98.2 116.7 98.8 123.1C99.3 128.0 99.2 128.0 96.3 128.0C94.3 128.0 92.8 127.2 91.3 125.2C90.0 123.4 87.3 121.8 84.2 120.7C71.6 116.7 68.7 112.4 72.9 104.1C75.3 99.5 74.7 96.5 71.0 92.9C66.7 88.9 65.0 84.7 65.3 79.3L65.5 74.5L61.5 74.2C58.4 74.0 56.3 74.7 52.0 77.3C49.0 79.2 42.5 83.1 37.7 86.1C32.9 89.0 27.3 92.8 25.2 94.5C23.2 96.1 20.3 98.2 18.8 98.9C17.2 99.7 13.5 102.8 10.3 105.7C4.8 111.0 1.8 112.0 1.2 108.9C0.8 106.5 8.1 98.0 10.7 98.0C12.1 98.0 13.0 97.3 13.2 95.9C13.4 94.7 15.0 92.9 16.9 91.9C18.7 90.9 21.1 89.2 22.2 88.1C23.2 86.9 24.7 86.0 25.5 86.0C26.3 86.0 27.5 85.2 28.2 84.2C29.6 82.3 42.5 72.5 48.0 69.3C50.1 68.1 55.7 66.6 61.8 65.6C67.5 64.7 73.1 63.5 74.2 62.9C77.7 61.0 88.2 59.6 97.6 59.7C105.7 59.8 107.7 60.2 115.6 63.5C138.3 72.9 139.8 73.3 147.1 72.0C154.6 70.6 157.9 71.3 164.2 75.6C167.2 77.8 168.6 78.1 171.7 77.6C173.8 77.2 179.3 76.5 183.9 76.0C188.8 75.5 193.0 74.4 194.0 73.5C194.9 72.7 196.9 72.0 198.5 72.0C201.0 72.0 201.2 72.3 200.7 74.8C200.2 77.3 200.7 78.2 204.5 81.4C207.0 83.5 209.2 86.3 209.6 87.8C209.9 89.3 210.9 92.3 211.8 94.4L213.4 98.3L210.0 101.1C206.2 104.3 203.3 104.8 202.4 102.5C202.0 101.5 201.1 101.2 199.9 101.5C198.8 101.9 195.5 101.6 192.5 101.0C183.1 99.0 181.5 100.7 184.8 108.8C186.2 112.2 187.2 113.2 190.0 114.0C191.9 114.5 194.8 115.9 196.5 117.0C205.5 123.2 212.9 126.1 220.5 126.2L228.0 126.4L228.0 129.2C228.0 135.5 217.1 136.0 200.6 130.6C196.3 129.2 192.3 128.0 191.7 128.0C190.8 128.0 181.7 123.9 178.0 121.9C171.9 118.5 166.6 116.0 165.6 116.0C164.8 116.0 163.0 115.0 161.4 113.8C159.1 111.9 157.3 111.6 151.3 111.6C142.1 111.6 141.7 112.0 139.5 124.3L137.8 134.1L140.1 136.6C141.4 138.0 143.5 139.0 145.2 139.0C147.3 139.0 148.0 139.5 148.0 141.0C148.0 142.8 147.3 143.0 141.6 143.0C135.5 143.0 135.0 142.8 132.8 139.8Z',\n];\n",
    "parametros": []
  },
  "gato-frente.ts": {
    "pasta": "src/app/compartilhado",
    "fonte": "import { Component, computed, input } from '@angular/core';\nimport { NomePelagem, ajustarCor, ehCorEscura, montarPelagem, novoIdSvg } from './cores';\nimport { limitar } from './animacao';\n\n/** Posições possíveis dos bracinhos do gato de frente. */\nexport type PoseBracos = 'baixo' | 'cima' | 'aceno' | 'lambendo';\n\n/**\n * 🐱 Gatinho de FRENTE (sentado), desenhado em SVG.\n *\n * Base dos exemplos em que o gato fica parado, pendurado, acena,\n * amassa pãozinho, dorme, boceja, se lambe ou acompanha algo com os olhos.\n *\n * Uso:\n * ```html\n * <app-gato-frente pelagem=\"rajado\" bracos=\"aceno\" [olharX]=\"0.5\" />\n * <app-gato-frente pelagem=\"preto\" corOlhos=\"#7ee0ff\" [mexerOrelhas]=\"true\" />\n * ```\n */\n@Component({\n  selector: 'app-gato-frente',\n  template: `\n    <svg\n      viewBox=\"0 -22 100 134\"\n      [attr.width]=\"tamanho()\"\n      [attr.height]=\"tamanho() * 1.34\"\n      [style.--ritmo]=\"ritmo()\"\n      aria-hidden=\"true\"\n    >\n      <defs>\n        <clipPath [attr.id]=\"idCabeca\"><ellipse cx=\"50\" cy=\"47\" rx=\"27\" ry=\"24\" /></clipPath>\n        <clipPath [attr.id]=\"idCorpo\"><path [attr.d]=\"corpo\" /></clipPath>\n      </defs>\n\n      <!-- Rabo (com anéis se for rajado) -->\n      <g class=\"cauda\" [class.abanando]=\"abanarRabo()\">\n        <path d=\"M66 100 Q98 98 94 70 Q92 58 84 56\" [attr.stroke]=\"p().contorno\" stroke-width=\"10\" />\n        <path d=\"M66 100 Q98 98 94 70 Q92 58 84 56\" [attr.stroke]=\"p().cor\" stroke-width=\"6.5\" />\n        @if (p().padrao === 'rajado') {\n          <path d=\"M66 100 Q98 98 94 70 Q92 58 84 56\" [attr.stroke]=\"p().detalhe\" stroke-width=\"6.5\" stroke-dasharray=\"4 6\" stroke-linecap=\"butt\" />\n        }\n      </g>\n\n      <!-- Corpo sentado (formato de pera) -->\n      <g class=\"tronco\" [class.respirando]=\"dormindo()\">\n        <path [attr.d]=\"corpo\" [attr.fill]=\"p().cor\" [attr.stroke]=\"p().contorno\" stroke-width=\"2\" />\n        <g [attr.clip-path]=\"'url(#' + idCorpo + ')'\">\n          @if (p().padrao === 'rajado') {\n            <path d=\"M24 78 Q32 80 34 86 M22 90 Q30 91 33 97 M76 78 Q68 80 66 86 M78 90 Q70 91 67 97\" [attr.stroke]=\"p().detalhe\" stroke-width=\"3.5\" />\n          }\n          @if (p().padrao === 'frajola') {\n            <ellipse cx=\"50\" cy=\"92\" rx=\"15\" ry=\"26\" [attr.fill]=\"p().detalhe\" />\n          } @else {\n            <ellipse cx=\"50\" cy=\"92\" rx=\"11\" ry=\"18\" [attr.fill]=\"barriga()\" />\n          }\n        </g>\n      </g>\n\n      <!-- Patinhas de baixo (as que \"amassam pãozinho\") -->\n      <ellipse class=\"pe esq\" [class.amassando]=\"amassar()\" cx=\"40\" cy=\"105\" rx=\"8\" ry=\"5\" [attr.fill]=\"corPatas()\" [attr.stroke]=\"p().contorno\" stroke-width=\"2\" />\n      <ellipse class=\"pe dir\" [class.amassando]=\"amassar()\" cx=\"60\" cy=\"105\" rx=\"8\" ry=\"5\" [attr.fill]=\"corPatas()\" [attr.stroke]=\"p().contorno\" stroke-width=\"2\" />\n\n      <!-- Bracinhos para cima (pose \"pendurado\"): desenhados antes da cabeça -->\n      @if (bracos() === 'cima') {\n        <g>\n          <path d=\"M35 74 L28 -14 M65 74 L72 -14\" [attr.stroke]=\"p().contorno\" stroke-width=\"11\" />\n          <path d=\"M35 74 L28 -14 M65 74 L72 -14\" [attr.stroke]=\"p().cor\" stroke-width=\"7.5\" />\n          <circle cx=\"28\" cy=\"-14\" r=\"5\" [attr.fill]=\"corPatas()\" [attr.stroke]=\"p().contorno\" stroke-width=\"2\" />\n          <circle cx=\"72\" cy=\"-14\" r=\"5\" [attr.fill]=\"corPatas()\" [attr.stroke]=\"p().contorno\" stroke-width=\"2\" />\n        </g>\n      }\n\n      <!-- Orelhas (podem dar umas mexidinhas) -->\n      <g class=\"orelha esq\" [class.mexendo]=\"mexerOrelhas()\">\n        <path d=\"M27 36 L27 8 Q28 5 31 7 L48 24\" [attr.fill]=\"p().cor\" [attr.stroke]=\"p().contorno\" stroke-width=\"2\" />\n        <path d=\"M31 28 L31 14 L41 23\" [attr.fill]=\"p().nariz\" opacity=\".55\" stroke=\"none\" />\n      </g>\n      <g class=\"orelha dir\" [class.mexendo]=\"mexerOrelhas()\">\n        <path d=\"M73 36 L73 8 Q72 5 69 7 L52 24\" [attr.fill]=\"p().cor\" [attr.stroke]=\"p().contorno\" stroke-width=\"2\" />\n        <path d=\"M69 28 L69 14 L59 23\" [attr.fill]=\"p().nariz\" opacity=\".55\" stroke=\"none\" />\n      </g>\n\n      <!-- Cabeça: um pouco mais larga que alta, como gato de verdade -->\n      <ellipse cx=\"50\" cy=\"47\" rx=\"27\" ry=\"24\" [attr.fill]=\"p().cor\" [attr.stroke]=\"p().contorno\" stroke-width=\"2\" />\n      <g [attr.clip-path]=\"'url(#' + idCabeca + ')'\">\n        @if (p().padrao === 'rajado') {\n          <!-- o \"M\" na testa e as listras das bochechas -->\n          <path d=\"M40 26 L43 35 L50 29 L57 35 L60 26 M50 22 L50 30 M22 48 L32 50 M22 55 L31 55 M78 48 L68 50 M78 55 L69 55\"\n                [attr.stroke]=\"p().detalhe\" stroke-width=\"2.6\" />\n        }\n        @if (p().padrao === 'frajola') {\n          <!-- máscara branca no focinho, típica do preto e branco -->\n          <path d=\"M50 38 C40 40 34 52 33 72 L67 72 C66 52 60 40 50 38 Z\" [attr.fill]=\"p().detalhe\" />\n        }\n      </g>\n\n      <!-- Olhos: íris colorida e pupila em fenda (ou fechados) -->\n      @if (dormindo()) {\n        <path d=\"M34 47 Q40 52 46 47 M54 47 Q60 52 66 47\" [attr.stroke]=\"p().contorno\" stroke-width=\"2.5\" />\n      } @else {\n        <g class=\"olhos\" [class.piscando]=\"piscar()\">\n          <ellipse cx=\"39\" cy=\"45\" rx=\"6.5\" ry=\"7\" [attr.fill]=\"p().olhos\" [attr.stroke]=\"p().contorno\" stroke-width=\"1.5\" />\n          <ellipse cx=\"61\" cy=\"45\" rx=\"6.5\" ry=\"7\" [attr.fill]=\"p().olhos\" [attr.stroke]=\"p().contorno\" stroke-width=\"1.5\" />\n          <ellipse [attr.cx]=\"39 + desvioX()\" [attr.cy]=\"45 + desvioY()\" [attr.rx]=\"pupila()\" ry=\"5.4\" fill=\"#111\" />\n          <ellipse [attr.cx]=\"61 + desvioX()\" [attr.cy]=\"45 + desvioY()\" [attr.rx]=\"pupila()\" ry=\"5.4\" fill=\"#111\" />\n          <circle [attr.cx]=\"40.5 + desvioX()\" [attr.cy]=\"42.5 + desvioY()\" r=\"1.4\" fill=\"#fff\" />\n          <circle [attr.cx]=\"62.5 + desvioX()\" [attr.cy]=\"42.5 + desvioY()\" r=\"1.4\" fill=\"#fff\" />\n        </g>\n      }\n\n      <!-- Nariz, boca (que pode bocejar) e bigodes -->\n      <path d=\"M46.5 54 L53.5 54 L50 58 Z\" [attr.fill]=\"p().nariz\" />\n      <g class=\"boca\" [class.bocejando]=\"bocejar()\">\n        <path d=\"M50 58 Q47 62.5 43 60 M50 58 Q53 62.5 57 60\" [attr.stroke]=\"p().contorno\" stroke-width=\"1.5\" />\n        <ellipse class=\"bocejo\" cx=\"50\" cy=\"63\" rx=\"4.5\" ry=\"5\" fill=\"#7a2e3f\" [attr.stroke]=\"p().contorno\" stroke-width=\"1.2\" />\n      </g>\n      <path d=\"M30 55 L10 52 M30 58.5 L10 60 M31 61 L13 66 M70 55 L90 52 M70 58.5 L90 60 M69 61 L87 66\" [attr.stroke]=\"corBigode()\" stroke-width=\"1\" />\n\n      <!-- Bracinho que acena -->\n      @if (bracos() === 'aceno') {\n        <g class=\"braco-aceno\">\n          <path d=\"M66 76 L86 40\" [attr.stroke]=\"p().contorno\" stroke-width=\"11\" />\n          <path d=\"M66 76 L86 40\" [attr.stroke]=\"p().cor\" stroke-width=\"7.5\" />\n          <circle cx=\"87\" cy=\"37\" r=\"5.5\" [attr.fill]=\"corPatas()\" [attr.stroke]=\"p().contorno\" stroke-width=\"2\" />\n          <circle cx=\"87\" cy=\"37\" r=\"2\" [attr.fill]=\"p().nariz\" />\n        </g>\n      }\n\n      <!-- Patinha subindo até a boca para se lamber -->\n      @if (bracos() === 'lambendo') {\n        <g class=\"braco-lambendo\">\n          <path d=\"M40 80 L44 64\" [attr.stroke]=\"p().contorno\" stroke-width=\"11\" />\n          <path d=\"M40 80 L44 64\" [attr.stroke]=\"p().cor\" stroke-width=\"7.5\" />\n          <ellipse cx=\"45\" cy=\"62\" rx=\"6\" ry=\"5\" [attr.fill]=\"corPatas()\" [attr.stroke]=\"p().contorno\" stroke-width=\"2\" />\n          <ellipse class=\"lingua\" cx=\"50\" cy=\"61\" rx=\"2.2\" ry=\"3\" fill=\"#f07a92\" />\n        </g>\n      }\n    </svg>\n  `,\n  styles: `\n    :host { display: inline-block; line-height: 0; }\n    svg { overflow: visible; }\n    path:not([fill]) { fill: none; }\n    path { stroke-linecap: round; stroke-linejoin: round; }\n\n    .cauda, .olhos, .pe, .braco-aceno, .braco-lambendo, .tronco, .orelha, .bocejo, .lingua { transform-box: fill-box; }\n\n    /* Rabo abanando a partir da base */\n    .cauda { transform-origin: 0% 100%; }\n    .cauda.abanando { animation: abanar calc(var(--ritmo) * 3) ease-in-out infinite; }\n\n    /* Piscadinha */\n    .olhos { transform-origin: center; }\n    .olhos.piscando { animation: piscar 4.5s infinite; }\n\n    /* Orelhas que mexem de vez em quando (cada uma num tempo) */\n    .orelha.esq { transform-origin: 100% 100%; }\n    .orelha.dir { transform-origin: 0% 100%; }\n    .orelha.esq.mexendo { animation: orelha-esq 3.2s ease-in-out infinite; }\n    .orelha.dir.mexendo { animation: orelha-dir 4.1s ease-in-out infinite 1s; }\n\n    /* Bocejo: a boca aberta aparece de tempos em tempos */\n    .bocejo { transform-origin: 50% 0; transform: scale(0); }\n    .bocejando .bocejo { animation: bocejo 5s ease-in-out infinite; }\n\n    /* Amassar pãozinho */\n    .pe.amassando { animation: amassar var(--ritmo) ease-in-out infinite; }\n    .pe.dir.amassando { animation-delay: calc(var(--ritmo) / -2); }\n\n    /* Acenar: o braço gira a partir do ombro */\n    .braco-aceno { transform-origin: 0% 100%; animation: acenar calc(var(--ritmo) / 1.5) ease-in-out infinite alternate; }\n\n    /* Lambendo a patinha: a pata sobe e desce e a linguinha aparece */\n    .braco-lambendo { transform-origin: 0% 100%; animation: lamber var(--ritmo) ease-in-out infinite; }\n    .lingua { transform-origin: 50% 0; animation: lingua var(--ritmo) ease-in-out infinite; }\n\n    /* Respiração quando está dormindo */\n    .tronco { transform-origin: 50% 100%; }\n    .tronco.respirando { animation: respirar 3s ease-in-out infinite; }\n\n    @keyframes abanar { 0%, 100% { transform: rotate(0); } 50% { transform: rotate(-14deg); } }\n    @keyframes piscar { 0%, 93%, 100% { transform: scaleY(1); } 96% { transform: scaleY(0.1); } }\n    @keyframes orelha-esq { 0%, 80%, 100% { transform: rotate(0); } 85% { transform: rotate(-14deg); } 90% { transform: rotate(4deg); } }\n    @keyframes orelha-dir { 0%, 75%, 100% { transform: rotate(0); } 80% { transform: rotate(14deg); } 86% { transform: rotate(-4deg); } }\n    @keyframes bocejo { 0%, 55%, 85%, 100% { transform: scale(0); } 65%, 78% { transform: scale(1); } }\n    @keyframes amassar { 0%, 100% { transform: translateY(0); } 50% { transform: translateY(-7px); } }\n    @keyframes acenar { from { transform: rotate(-12deg); } to { transform: rotate(22deg); } }\n    @keyframes lamber { 0%, 100% { transform: rotate(0) translateY(0); } 50% { transform: rotate(-8deg) translateY(-2px); } }\n    @keyframes lingua { 0%, 40%, 100% { transform: scaleY(0); } 60%, 80% { transform: scaleY(1); } }\n    @keyframes respirar { 0%, 100% { transform: scale(1); } 50% { transform: scale(1.04, 1.07); } }\n  `,\n})\nexport class GatoFrente {\n  /** Pelagem pronta: `preto`, `branco`, `frajola`, `rajado` ou `laranja`. */\n  readonly pelagem = input<NomePelagem>('laranja');\n  /** Cor do pelo personalizada (vazio = cor da pelagem escolhida). */\n  readonly cor = input('');\n  /** Cor das listras/manchas personalizada (vazio = da pelagem). */\n  readonly corDetalhe = input('');\n  /** Cor dos olhos personalizada (vazio = da pelagem). */\n  readonly corOlhos = input('');\n  /** Largura do desenho em pixels. A altura é proporcional (×1,34). */\n  readonly tamanho = input(90);\n  /** Pose dos bracinhos: `baixo` (sentado), `cima` (pendurado), `aceno` ou `lambendo`. */\n  readonly bracos = input<PoseBracos>('baixo');\n  /** Para onde as pupilas olham na horizontal: -1 (esquerda) a 1 (direita). */\n  readonly olharX = input(0);\n  /** Para onde as pupilas olham na vertical: -1 (cima) a 1 (baixo). */\n  readonly olharY = input(0);\n  /** Pupilas abertas (0 = fendinha, 1 = bem redondas, como gato animado). */\n  readonly pupilaAberta = input(0.5);\n  /** Pisca os olhos de vez em quando. */\n  readonly piscar = input(true);\n  /** Balança o rabinho. */\n  readonly abanarRabo = input(true);\n  /** Mexe as orelhas de vez em quando. */\n  readonly mexerOrelhas = input(false);\n  /** Boceja de tempos em tempos. */\n  readonly bocejar = input(false);\n  /** Mexe as patinhas da frente como quem amassa pãozinho. */\n  readonly amassar = input(false);\n  /** Olhos fechados e respiração lenta. */\n  readonly dormindo = input(false);\n  /** Multiplicador da velocidade das animações (2 = duas vezes mais rápido). */\n  readonly velocidade = input(1);\n\n  protected readonly idCabeca = novoIdSvg('cabeca');\n  protected readonly idCorpo = novoIdSvg('corpo-frente');\n  /** Corpo sentado: largo embaixo, estreito no pescoço. */\n  protected readonly corpo = 'M50 62 C34 62 26 76 25 92 C24 103 34 108 50 108 C66 108 76 103 75 92 C74 76 66 62 50 62 Z';\n\n  protected readonly p = computed(() => montarPelagem(this.pelagem(), this.cor(), this.corDetalhe(), this.corOlhos()));\n  /** Patinhas brancas no frajola; nos outros, a cor do pelo. */\n  protected readonly corPatas = computed(() => (this.p().padrao === 'frajola' ? this.p().detalhe : this.p().cor));\n  /** Barriguinha um tom mais clara que o pelo. */\n  protected readonly barriga = computed(() => ajustarCor(this.p().cor, ehCorEscura(this.p().cor) ? 1.5 : 1.12));\n  protected readonly corBigode = computed(() => (ehCorEscura(this.p().cor) ? '#d9d4e0' : this.p().contorno));\n\n  protected readonly ritmo = computed(() => `${0.8 / Math.max(this.velocidade(), 0.1)}s`);\n  /** Largura da pupila: de fendinha (1,4) a redonda (5). */\n  protected readonly pupila = computed(() => 1.4 + limitar(this.pupilaAberta(), 0, 1) * 3.6);\n  /** Converte o \"olhar\" (-1..1) em deslocamento das pupilas, em unidades do SVG. */\n  protected readonly desvioX = computed(() => limitar(this.olharX(), -1, 1) * 2.4);\n  protected readonly desvioY = computed(() => limitar(this.olharY(), -1, 1) * 1.8);\n}\n",
    "parametros": [
      {
        "nome": "pelagem",
        "tipo": "NomePelagem",
        "padrao": "'laranja'",
        "descricao": "Pelagem pronta: `preto`, `branco`, `frajola`, `rajado` ou `laranja`."
      },
      {
        "nome": "cor",
        "tipo": "string",
        "padrao": "''",
        "descricao": "Cor do pelo personalizada (vazio = cor da pelagem escolhida)."
      },
      {
        "nome": "corDetalhe",
        "tipo": "string",
        "padrao": "''",
        "descricao": "Cor das listras/manchas personalizada (vazio = da pelagem)."
      },
      {
        "nome": "corOlhos",
        "tipo": "string",
        "padrao": "''",
        "descricao": "Cor dos olhos personalizada (vazio = da pelagem)."
      },
      {
        "nome": "tamanho",
        "tipo": "number",
        "padrao": "90",
        "descricao": "Largura do desenho em pixels. A altura é proporcional (×1,34)."
      },
      {
        "nome": "bracos",
        "tipo": "'baixo' | 'cima' | 'aceno' | 'lambendo'",
        "padrao": "'baixo'",
        "descricao": "Pose dos bracinhos: `baixo` (sentado), `cima` (pendurado), `aceno` ou `lambendo`."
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
        "nome": "pupilaAberta",
        "tipo": "number",
        "padrao": "0.5",
        "descricao": "Pupilas abertas (0 = fendinha, 1 = bem redondas, como gato animado)."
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
        "nome": "mexerOrelhas",
        "tipo": "boolean",
        "padrao": "false",
        "descricao": "Mexe as orelhas de vez em quando."
      },
      {
        "nome": "bocejar",
        "tipo": "boolean",
        "padrao": "false",
        "descricao": "Boceja de tempos em tempos."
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
        "nome": "velocidade",
        "tipo": "number",
        "padrao": "1",
        "descricao": "Multiplicador da velocidade das animações (2 = duas vezes mais rápido)."
      }
    ]
  },
  "gato-perfil.ts": {
    "pasta": "src/app/compartilhado",
    "fonte": "import { Component, computed, input } from '@angular/core';\nimport { NomePelagem } from './cores';\nimport { MiniGato } from './mini-gato';\nimport { AcaoMini } from './pixel-gato';\n\n/** Tipo de passada: `andar`, `trote` (pares diagonais) ou `galope` (corrida). */\nexport type Marcha = 'andar' | 'trote' | 'galope';\n/** Postura quando não está andando. */\nexport type PosePerfil = 'em-pe' | 'agachado' | 'saltando' | 'espreguicando';\n\n/**\n * Quantos \"corpos\" (larguras do sprite) o gato anda por segundo em cada\n * marcha, com `velocidade = 1`. Vem do tamanho da passada no sprite.\n */\nconst CORPOS_POR_SEGUNDO: Record<Marcha, number> = { andar: 0.34, trote: 0.87, galope: 2.3 };\n\n/**\n * Converte uma velocidade em pixels/segundo no multiplicador de passadas\n * (input `velocidade`), para as patas acompanharem o chão sem \"patinar\".\n */\nexport function ritmoDasPatas(pxPorSegundo: number, tamanho: number, marcha: Marcha = 'andar'): number {\n  return Math.max(pxPorSegundo / (CORPOS_POR_SEGUNDO[marcha] * tamanho), 0.2);\n}\n\n/** Escolhe a marcha natural para uma velocidade (px/s) e um tamanho de gato. */\nexport function marchaPara(pxPorSegundo: number, tamanho: number): Marcha {\n  const corposPorSegundo = pxPorSegundo / tamanho;\n  return corposPorSegundo < 0.7 ? 'andar' : corposPorSegundo < 1.7 ? 'trote' : 'galope';\n}\n\nconst ACAO_DA_MARCHA: Record<Marcha, AcaoMini> = { andar: 'andar', trote: 'trotar', galope: 'correr' };\nconst ACAO_DA_POSE: Record<PosePerfil, AcaoMini> = { 'em-pe': 'parado', agachado: 'espreitar', saltando: 'pular', espreguicando: 'espreguicar' };\n\n/**\n * 🐈 Gatinho de PERFIL (olhando para a direita), usado em todas as\n * animações em que o gato anda, corre ou pula.\n *\n * Por baixo ele é um `app-mini-gato` (sprite em pixel art): aqui só\n * escolhemos a ação certa a partir de `andando`, `marcha`, `pose` e `pulo`.\n */\n@Component({\n  selector: 'app-gato-perfil',\n  imports: [MiniGato],\n  template: `\n    <div class=\"corpo\" [style.transform]=\"'translateY(' + -subida() + 'px)'\">\n      <app-mini-gato\n        [acao]=\"acao()\" [quadro]=\"quadro()\" [velocidade]=\"velocidade()\" [tamanho]=\"tamanho()\"\n        [pelagem]=\"pelagem()\" [cor]=\"cor()\" [corDetalhe]=\"corDetalhe()\" [corOlhos]=\"corOlhos()\"\n      />\n    </div>\n  `,\n  styles: `\n    :host { display: inline-block; line-height: 0; }\n  `,\n})\nexport class GatoPerfil {\n  /** Pelagem: `preto`, `branco`, `frajola`, `rajado` ou `laranja`. */\n  readonly pelagem = input<NomePelagem>('laranja');\n  /** Cor personalizada do pelo (vazio = usa a cor da pelagem). */\n  readonly cor = input('');\n  /** Cor personalizada das listras / manchas. */\n  readonly corDetalhe = input('');\n  /** Cor personalizada dos olhos. */\n  readonly corOlhos = input('');\n  /** Largura do gatinho em pixels. */\n  readonly tamanho = input(110);\n  /** Se `true`, as patinhas se movem. */\n  readonly andando = input(false);\n  /** Tipo de passada quando `andando`: `andar`, `trote` ou `galope`. */\n  readonly marcha = input<Marcha>('andar');\n  /** Multiplicador da velocidade das passadas (use `ritmoDasPatas()` para casar com o deslocamento). */\n  readonly velocidade = input(1);\n  /** Postura quando parado: `em-pe`, `agachado`, `saltando` ou `espreguicando`. */\n  readonly pose = input<PosePerfil>('em-pe');\n  /** Progresso de um pulo, de 0 a 1 (agacha → impulso → voo → pouso). Negativo = sem pulo. */\n  readonly pulo = input(-1);\n  /** Altura do pulo em pixels. */\n  readonly alturaPulo = input(50);\n\n  protected readonly acao = computed<AcaoMini>(() => {\n    if (this.pulo() >= 0) return 'pular';\n    return this.andando() ? ACAO_DA_MARCHA[this.marcha()] : ACAO_DA_POSE[this.pose()];\n  });\n\n  /** No pulo, o quadro vem do progresso; nos outros casos o sprite anima sozinho. */\n  protected readonly quadro = computed(() => {\n    if (this.pulo() >= 0) return Math.min(7, Math.floor(this.pulo() * 8));\n    return this.pose() === 'saltando' && !this.andando() ? 4 : -1;\n  });\n\n  /** Subida do corpo no pulo: arco de parábola durante o voo. */\n  protected readonly subida = computed(() => {\n    const p = this.pulo();\n    if (p < 0) return 0;\n    const voo = Math.min(Math.max((p - 0.25) / 0.5, 0), 1);\n    return this.alturaPulo() * 4 * voo * (1 - voo);\n  });\n}\n",
    "parametros": [
      {
        "nome": "pelagem",
        "tipo": "NomePelagem",
        "padrao": "'laranja'",
        "descricao": "Pelagem: `preto`, `branco`, `frajola`, `rajado` ou `laranja`."
      },
      {
        "nome": "cor",
        "tipo": "string",
        "padrao": "''",
        "descricao": "Cor personalizada do pelo (vazio = usa a cor da pelagem)."
      },
      {
        "nome": "corDetalhe",
        "tipo": "string",
        "padrao": "''",
        "descricao": "Cor personalizada das listras / manchas."
      },
      {
        "nome": "corOlhos",
        "tipo": "string",
        "padrao": "''",
        "descricao": "Cor personalizada dos olhos."
      },
      {
        "nome": "tamanho",
        "tipo": "number",
        "padrao": "110",
        "descricao": "Largura do gatinho em pixels."
      },
      {
        "nome": "andando",
        "tipo": "boolean",
        "padrao": "false",
        "descricao": "Se `true`, as patinhas se movem."
      },
      {
        "nome": "marcha",
        "tipo": "'andar' | 'trote' | 'galope'",
        "padrao": "'andar'",
        "descricao": "Tipo de passada quando `andando`: `andar`, `trote` ou `galope`."
      },
      {
        "nome": "velocidade",
        "tipo": "number",
        "padrao": "1",
        "descricao": "Multiplicador da velocidade das passadas (use `ritmoDasPatas()` para casar com o deslocamento)."
      },
      {
        "nome": "pose",
        "tipo": "'em-pe' | 'agachado' | 'saltando' | 'espreguicando'",
        "padrao": "'em-pe'",
        "descricao": "Postura quando parado: `em-pe`, `agachado`, `saltando` ou `espreguicando`."
      },
      {
        "nome": "pulo",
        "tipo": "number",
        "padrao": "-1",
        "descricao": "Progresso de um pulo, de 0 a 1 (agacha → impulso → voo → pouso). Negativo = sem pulo."
      },
      {
        "nome": "alturaPulo",
        "tipo": "number",
        "padrao": "50",
        "descricao": "Altura do pulo em pixels."
      }
    ]
  },
  "mini-gato.ts": {
    "pasta": "src/app/compartilhado",
    "fonte": "import { Component, computed, input, signal } from '@angular/core';\nimport { NomePelagem, ajustarCor, ehCorEscura, montarPelagem } from './cores';\nimport { criarLoop } from './animacao';\nimport { ACOES, ALTURA, AcaoMini, FPS, LARGURA, Mat, quadros } from './pixel-gato';\n\nexport { ACOES };\nexport type { AcaoMini };\n\n/**\n * 👾 MINI GATINHO em pixel art (32 × 22 pixels), como um sprite de videogame.\n *\n * Ele sabe fazer várias ações (`acao`): andar, trotar, correr, pular, sentar,\n * abanar o rabo, lamber a pata, bocejar, dormir, amassar pãozinho e muito mais.\n * Os quadros são gerados por `pixel-gato.ts` e pintados aqui com as cores da pelagem.\n *\n * Cada cor vira um único `<path>` (um retângulo por sequência de pixels),\n * então mesmo dezenas de gatinhos na tela continuam leves.\n */\n@Component({\n  selector: 'app-mini-gato',\n  template: `\n    <svg\n      [attr.viewBox]=\"'0 0 ' + L + ' ' + A\"\n      [attr.width]=\"tamanho()\"\n      [attr.height]=\"tamanho() * A / L\"\n      [class.espelhado]=\"espelhar()\"\n      shape-rendering=\"crispEdges\"\n      role=\"img\"\n      [attr.aria-label]=\"'Gatinho: ' + acao()\"\n    >\n      @for (c of camadas(); track c.cor) {\n        <path [attr.d]=\"c.d\" [attr.fill]=\"c.cor\" />\n      }\n    </svg>\n  `,\n  styles: `\n    :host { display: inline-block; line-height: 0; }\n    svg { display: block; overflow: visible; image-rendering: pixelated; }\n    .espelhado { transform: scaleX(-1); }\n  `,\n})\nexport class MiniGato {\n  /** O que o gatinho está fazendo (veja a lista `ACOES`). */\n  readonly acao = input<AcaoMini>('andar');\n  /** Pelagem: `preto`, `branco`, `frajola`, `rajado` ou `laranja`. */\n  readonly pelagem = input<NomePelagem>('laranja');\n  /** Cor personalizada do pelo (vazio = usa a cor da pelagem). */\n  readonly cor = input('');\n  /** Cor personalizada das listras / manchas. */\n  readonly corDetalhe = input('');\n  /** Cor personalizada dos olhos. */\n  readonly corOlhos = input('');\n  /** Largura do sprite em pixels da tela (cada pixel do gato fica com tamanho/32). */\n  readonly tamanho = input(64);\n  /** Velocidade da animação (1 = normal, 2 = o dobro...). 0 congela. */\n  readonly velocidade = input(1);\n  /** Se `true`, olha para a esquerda. */\n  readonly espelhar = input(false);\n  /** Mostra sempre este quadro (número), em vez de animar. -1 = anima. */\n  readonly quadro = input(-1);\n\n  protected readonly L = LARGURA;\n  protected readonly A = ALTURA;\n\n  private readonly tempo = signal(Math.random() * 10);\n\n  protected readonly p = computed(() => montarPelagem(this.pelagem(), this.cor(), this.corDetalhe(), this.corOlhos()));\n\n  /** Lista de quadros já rasterizados (cache por ação + padrão). */\n  private readonly lista = computed(() => quadros(this.acao(), this.p().padrao));\n\n  /** Índice do quadro atual. */\n  protected readonly indice = computed(() => {\n    const n = this.lista().length;\n    const fixo = this.quadro();\n    if (fixo >= 0) return Math.min(fixo, n - 1);\n    const i = Math.floor(this.tempo() * FPS[this.acao()]) % n;\n    return i < 0 ? i + n : i; // velocidade negativa = animação ao contrário\n  });\n\n  /** Paleta: material → cor. */\n  private readonly paleta = computed(() => {\n    const p = this.p();\n    // patas do lado de lá: mais claras num gato escuro, mais escuras num gato claro\n    const longe = ajustarCor(p.cor, ehCorEscura(p.cor) ? 1.6 : 0.8);\n    const branco = p.padrao === 'frajola' ? p.detalhe : p.cor;\n    return {\n      [Mat.Pelo]: p.cor,\n      [Mat.Listra]: p.detalhe,\n      [Mat.Branco]: branco,\n      [Mat.Longe]: longe,\n      [Mat.LongeBranco]: ajustarCor(branco, 0.82),\n      [Mat.Olho]: p.olhos,\n      [Mat.Rosa]: p.nariz,\n      [Mat.Boca]: '#3a1622',\n      [Mat.Contorno]: p.contorno,\n    } as Record<number, string>;\n  });\n\n  /** Um `<path>` por cor, juntando pixels vizinhos da mesma linha. */\n  protected readonly camadas = computed(() => {\n    const g = this.lista()[this.indice()];\n    if (!g) return [];\n    const pal = this.paleta();\n    const caminhos = new Map<string, string>();\n    for (let y = 0; y < ALTURA; y++) {\n      let x = 0;\n      while (x < LARGURA) {\n        const m = g[y * LARGURA + x];\n        if (!m) { x++; continue; }\n        let fim = x + 1;\n        while (fim < LARGURA && g[y * LARGURA + fim] === m) fim++;\n        const cor = pal[m];\n        caminhos.set(cor, (caminhos.get(cor) ?? '') + `M${x} ${y}h${fim - x}v1h${x - fim}z`);\n        x = fim;\n      }\n    }\n    return [...caminhos].map(([cor, d]) => ({ cor, d }));\n  });\n\n  constructor() {\n    criarLoop((dt) => {\n      if (this.quadro() < 0 && this.velocidade()) this.tempo.update((t) => t + dt * this.velocidade());\n    });\n  }\n\n}\n",
    "parametros": [
      {
        "nome": "acao",
        "tipo": "AcaoMini",
        "padrao": "'andar'",
        "descricao": "O que o gatinho está fazendo (veja a lista `ACOES`)."
      },
      {
        "nome": "pelagem",
        "tipo": "NomePelagem",
        "padrao": "'laranja'",
        "descricao": "Pelagem: `preto`, `branco`, `frajola`, `rajado` ou `laranja`."
      },
      {
        "nome": "cor",
        "tipo": "string",
        "padrao": "''",
        "descricao": "Cor personalizada do pelo (vazio = usa a cor da pelagem)."
      },
      {
        "nome": "corDetalhe",
        "tipo": "string",
        "padrao": "''",
        "descricao": "Cor personalizada das listras / manchas."
      },
      {
        "nome": "corOlhos",
        "tipo": "string",
        "padrao": "''",
        "descricao": "Cor personalizada dos olhos."
      },
      {
        "nome": "tamanho",
        "tipo": "number",
        "padrao": "64",
        "descricao": "Largura do sprite em pixels da tela (cada pixel do gato fica com tamanho/32)."
      },
      {
        "nome": "velocidade",
        "tipo": "number",
        "padrao": "1",
        "descricao": "Velocidade da animação (1 = normal, 2 = o dobro...). 0 congela."
      },
      {
        "nome": "espelhar",
        "tipo": "boolean",
        "padrao": "false",
        "descricao": "Se `true`, olha para a esquerda."
      },
      {
        "nome": "quadro",
        "tipo": "number",
        "padrao": "-1",
        "descricao": "Mostra sempre este quadro (número), em vez de animar. -1 = anima."
      }
    ]
  },
  "pixel-gato.ts": {
    "pasta": "src/app/compartilhado",
    "fonte": "/**\n * 👾 MINI GATINHOS EM PIXEL ART — o \"motor\" dos sprites.\n *\n * Em vez de desenhar cada quadro à mão, cada pose é descrita com formas\n * simples (elipses para o corpo e a cabeça, \"cápsulas\" para as pernas e o\n * rabo) e depois RASTERIZADA numa grade pequena de 32 × 22 pixels, como um\n * sprite de videogame. Um contorno de 1 pixel é adicionado no final.\n *\n * As poses seguem o movimento de gatos reais (fotos de Muybridge, 1887):\n * - andar: as 4 patas em sequência (traseira, dianteira do mesmo lado...);\n * - trote: pares diagonais juntos;\n * - corrida: galope rotatório (estica → patas da frente pousam → encolhe → voa).\n *\n * Este arquivo não depende do Angular: ele só devolve grades de números\n * (um \"material\" por pixel). Quem pinta é o componente `MiniGato`.\n */\n\nexport const LARGURA = 32;\nexport const ALTURA = 22;\nconst CHAO = 21;\n\n/** Material de cada pixel. 0 = vazio. */\nexport enum Mat {\n  Vazio = 0,\n  Pelo = 1,\n  Listra = 2,\n  Branco = 3,\n  Longe = 4, // pernas do lado de lá (um pouco mais escuras)\n  LongeBranco = 5,\n  Olho = 6,\n  Rosa = 7, // nariz, língua, orelha por dentro\n  Boca = 8,\n  Contorno = 9,\n}\n\n/** Todas as ações que um mini gatinho sabe fazer. */\nexport const ACOES = [\n  'andar', 'trotar', 'correr', 'pular', 'sentar', 'abanar-rabo', 'lamber-pata', 'lavar-rosto',\n  'bocejar', 'miar', 'deitar', 'dormir', 'amassar', 'espreguicar', 'espreitar', 'arrepiar',\n  'rolar', 'cocar-orelha', 'parado',\n] as const;\nexport type AcaoMini = (typeof ACOES)[number];\n\n/** Quadros por segundo sugeridos para cada ação. */\nexport const FPS: Record<AcaoMini, number> = {\n  andar: 9, trotar: 12, correr: 14, pular: 10, sentar: 3, 'abanar-rabo': 6, 'lamber-pata': 5,\n  'lavar-rosto': 6, bocejar: 4, miar: 4, deitar: 2, dormir: 2, amassar: 5, espreguicar: 3,\n  espreitar: 6, arrepiar: 4, rolar: 5, 'cocar-orelha': 12, parado: 3,\n};\n\ntype P = { x: number; y: number };\nconst p = (x: number, y: number): P => ({ x, y });\n\n// ───────────────────────── formas ─────────────────────────\n\ntype Forma =\n  | { t: 'elipse'; c: P; rx: number; ry: number; ang: number; mat: Mat; parte: Parte }\n  | { t: 'linha'; pts: P[]; r: number | number[]; mat: Mat; parte: Parte }\n  | { t: 'tri'; a: P; b: P; c: P; mat: Mat; parte: Parte };\n\n/** Parte do corpo (decide listras e manchas brancas). */\ntype Parte = 'corpo' | 'cabeca' | 'rabo' | 'perna' | 'pata' | 'barriga' | 'focinho' | 'detalhe';\n\nfunction distSeg(q: P, a: P, b: P): { d: number; t: number } {\n  const dx = b.x - a.x, dy = b.y - a.y;\n  const l2 = dx * dx + dy * dy || 1e-6;\n  const t = Math.max(0, Math.min(1, ((q.x - a.x) * dx + (q.y - a.y) * dy) / l2));\n  return { d: Math.hypot(q.x - (a.x + t * dx), q.y - (a.y + t * dy)), t };\n}\n\nfunction dentro(f: Forma, q: P): boolean {\n  if (f.t === 'elipse') {\n    const r = (f.ang * Math.PI) / 180;\n    const dx = q.x - f.c.x, dy = q.y - f.c.y;\n    const u = dx * Math.cos(r) + dy * Math.sin(r);\n    const v = -dx * Math.sin(r) + dy * Math.cos(r);\n    return (u * u) / (f.rx * f.rx) + (v * v) / (f.ry * f.ry) <= 1;\n  }\n  if (f.t === 'linha') {\n    for (let i = 0; i < f.pts.length - 1; i++) {\n      const { d, t } = distSeg(q, f.pts[i], f.pts[i + 1]);\n      const rs = Array.isArray(f.r) ? f.r : [f.r, f.r];\n      const r0 = rs[Math.min(i, rs.length - 1)], r1 = rs[Math.min(i + 1, rs.length - 1)];\n      if (d <= r0 + (r1 - r0) * t) return true;\n    }\n    return false;\n  }\n  const s = (a: P, b: P) => (q.x - b.x) * (a.y - b.y) - (a.x - b.x) * (q.y - b.y);\n  const d1 = s(f.a, f.b), d2 = s(f.b, f.c), d3 = s(f.c, f.a);\n  return !((d1 < 0 || d2 < 0 || d3 < 0) && (d1 > 0 || d2 > 0 || d3 > 0));\n}\n\n// ───────────────────────── esqueleto da pose ─────────────────────────\n\n/** Uma perna: lista de pontos (raiz → pata). */\ntype Perna = P[];\n\ninterface Pose {\n  /** Tronco (elipse). */\n  corpo: { c: P; rx: number; ry: number; ang: number };\n  /** Volumes extras (anca, peito, costas arqueadas...). */\n  extras?: { c: P; rx: number; ry: number; ang: number; branco?: boolean }[];\n  cabeca: { c: P; ang: number };\n  rabo: P[];\n  raboGrosso?: number;\n  /** tl/tp = traseira longe/perto; fl/fp = dianteira longe/perto. */\n  pernas: { tl?: Perna; tp?: Perna; fl?: Perna; fp?: Perna };\n  olhos?: 'aberto' | 'fechado';\n  boca?: 0 | 1 | 2; // fechada, entreaberta, aberta\n  lingua?: boolean;\n  /** Gira e sobe a pose inteira (pulos). */\n  giro?: number;\n  sobe?: number;\n}\n\n/** Cinemática inversa de 2 ossos (devolve a articulação do meio). */\nfunction joelho(raiz: P, alvo: P, a: number, b: number, dobra: 1 | -1): P {\n  const dx = alvo.x - raiz.x, dy = alvo.y - raiz.y;\n  const d = Math.min(Math.hypot(dx, dy), a + b - 0.01);\n  const ang = Math.atan2(dy, dx);\n  const abre = Math.acos(Math.max(-1, Math.min(1, (a * a + d * d - b * b) / (2 * a * d))));\n  const t = ang + dobra * abre;\n  return p(raiz.x + a * Math.cos(t), raiz.y + a * Math.sin(t));\n}\n\n/** Perna traseira: quadril → joelho (para a frente) → jarrete (para trás) → pata. */\nfunction traseira(quadril: P, pata: P, inclina = 0.35): Perna {\n  const jarrete = p(pata.x - 2.2 * Math.sin(inclina), pata.y - 2.2 * Math.cos(inclina));\n  return [quadril, joelho(quadril, jarrete, 3.6, 3.4, -1), jarrete, pata];\n}\n\n/** Perna dianteira: ombro → cotovelo (para trás) → pata. */\nfunction dianteira(ombro: P, pata: P): Perna {\n  return [ombro, joelho(ombro, pata, 3.7, 4.1, 1), pata];\n}\n\nconst suave = (t: number) => t * t * (3 - 2 * t);\nconst frac = (t: number) => t - Math.floor(t);\n\n/** Onde está uma pata na fase `u` do passo (apoio no chão, depois arco no ar). */\nfunction pisada(u: number, x0: number, apoio: number, passada: number, altura: number): P {\n  if (u < apoio) return p(x0 + passada * (0.5 - u / apoio), CHAO - 0.6);\n  const w = (u - apoio) / (1 - apoio);\n  return p(x0 + passada * (-0.5 + suave(w)), CHAO - 0.6 - altura * Math.sin(Math.PI * w));\n}\n\n/** Rabo como curva suave: base, direção inicial (graus), curvatura por segmento. */\nfunction rabo(base: P, ang: number, curva: number, seg = 4, comp = 2.6): P[] {\n  const pts = [base];\n  let a = (ang * Math.PI) / 180;\n  for (let i = 0; i < seg; i++) {\n    const u = pts[pts.length - 1];\n    pts.push(p(u.x + comp * Math.cos(a), u.y + comp * Math.sin(a)));\n    a += (curva * Math.PI) / 180;\n  }\n  return pts;\n}\n\n// Proporções do gatinho em pé\nconst QUADRIL = p(9, 14);\nconst OMBRO = p(19.5, 14);\n\nfunction emPe(extra: Partial<Pose> = {}): Pose {\n  return {\n    corpo: { c: p(14, 13.2), rx: 7.6, ry: 3.3, ang: 0 },\n    extras: [{ c: p(19, 14), rx: 2.6, ry: 3.2, ang: 0 }],\n    cabeca: { c: p(23.6, 9.4), ang: 0 },\n    rabo: rabo(p(7, 12), 200, 28),\n    pernas: {\n      tl: traseira(p(9.6, 14), p(10.4, CHAO - 0.6)),\n      tp: traseira(QUADRIL, p(8.2, CHAO - 0.6)),\n      fl: dianteira(p(20, 14), p(20.6, CHAO - 0.6)),\n      fp: dianteira(OMBRO, p(19.2, CHAO - 0.6)),\n    },\n    ...extra,\n  };\n}\n\n/** Andar (sequência lateral) e trote (pares diagonais). */\nfunction marcha(t: number, trote: boolean): Pose {\n  const apoio = trote ? 0.5 : 0.62;\n  const passada = trote ? 7 : 6;\n  const altura = trote ? 1.6 : 1.1;\n  const fases = trote ? [0, 0.5, 0.5, 0] : [0, 0.5, 0.25, 0.75];\n  const f = (i: number) => frac(t - fases[i]);\n  const tp = pisada(f(0), 8.8, apoio, passada, altura);\n  const tl = pisada(f(1), 10, apoio, passada, altura);\n  const fp = pisada(f(2), 20.4, apoio, passada, altura);\n  const fl = pisada(f(3), 21.4, apoio, passada, altura);\n  // o corpo sobe um pouquinho quando as patas estão bem embaixo\n  const sobe = 0.35 * Math.cos(4 * Math.PI * t);\n  const q = p(QUADRIL.x, QUADRIL.y - sobe);\n  const o = p(OMBRO.x, OMBRO.y - sobe * 0.6);\n  return emPe({\n    corpo: { c: p(14, 13.2 - sobe * 0.8), rx: 7.6, ry: 3.3, ang: 0 },\n    extras: [{ c: p(19, 14 - sobe * 0.6), rx: 2.6, ry: 3.2, ang: 0 }],\n    cabeca: { c: p(23.8, 9.6 - sobe * 0.3 + (trote ? 0.5 : 0)), ang: 0 },\n    rabo: trote ? rabo(p(7, 12), 192, 8 + 4 * Math.sin(2 * Math.PI * t)) : rabo(p(7, 12), 205, 26 + 6 * Math.sin(2 * Math.PI * t)),\n    pernas: {\n      tl: traseira(p(q.x + 0.6, q.y), tl, tl.y < CHAO - 0.7 ? 0.9 : 0.35),\n      tp: traseira(q, tp, tp.y < CHAO - 0.7 ? 0.9 : 0.35),\n      fl: dianteira(p(o.x + 0.5, o.y), fl),\n      fp: dianteira(o, fp),\n    },\n  });\n}\n\n/**\n * Galope em 6 quadros-chave, copiados das fotos de Muybridge:\n * estica no ar → dianteiras pousam → dianteiras empurram e as traseiras vêm\n * por baixo → encolhido no ar → traseiras pousam → traseiras empurram.\n */\nconst GALOPE: { sobe: number; estica: number; tl: P; tp: P; fl: P; fp: P }[] = [\n  { sobe: 1.4, estica: 1, tp: p(-6.5, -3.2), tl: p(-5.2, -2.6), fp: p(6.5, -3), fl: p(5.2, -3.6) },\n  { sobe: 0.4, estica: 0.6, tp: p(-5, -3.4), tl: p(-4, -3), fp: p(3, 0), fl: p(4.8, -1.4) },\n  { sobe: 0, estica: -0.3, tp: p(-1, -3.6), tl: p(0, -3.4), fp: p(-1.5, 0), fl: p(0.5, 0) },\n  { sobe: 0.9, estica: -1, tp: p(2.6, -2.6), tl: p(3.6, -2.4), fp: p(-3.8, -2.6), fl: p(-2.8, -3) },\n  { sobe: 0.2, estica: -0.6, tp: p(2.6, 0), tl: p(3.8, -1.2), fp: p(1, -3.4), fl: p(2.2, -3.6) },\n  { sobe: 0.5, estica: 0.3, tp: p(-2, 0), tl: p(-0.8, 0), fp: p(4.6, -3.2), fl: p(5.6, -3.6) },\n];\n\nfunction galope(t: number): Pose {\n  const n = GALOPE.length;\n  const k = Math.floor(frac(t) * n);\n  const g = GALOPE[k];\n  const q = p(QUADRIL.x - 1.4 * g.estica + 0.4, QUADRIL.y - 0.6 - g.sobe);\n  const o = p(OMBRO.x + 1.2 * g.estica - 0.4, OMBRO.y - 0.4 - g.sobe);\n  const chao = (b: P, d: P) => p(b.x + d.x, CHAO - 0.6 + d.y);\n  const curva = g.estica < 0 ? -8 * g.estica : 0; // costas arqueadas quando encolhe\n  return {\n    corpo: { c: p((q.x + o.x) / 2, 13.4 - g.sobe), rx: 7.2 + 0.8 * g.estica, ry: 3.2 - 0.2 * g.estica, ang: 0 },\n    extras: [\n      { c: p(o.x - 0.6, o.y), rx: 2.6, ry: 3, ang: 0 },\n      { c: p((q.x + o.x) / 2, 11 - g.sobe), rx: 4.6, ry: 1.2 + curva / 6, ang: 0 },\n    ],\n    cabeca: { c: p(o.x + 4.6, 10.4 - g.sobe), ang: 6 },\n    rabo: rabo(p(q.x - 1.8, q.y - 1.6), 182 + 10 * g.estica, 4 + 3 * g.estica),\n    pernas: {\n      tl: traseira(p(q.x + 0.6, q.y), chao(q, g.tl), 1.1),\n      tp: traseira(q, chao(q, g.tp), g.tp.y === 0 ? 0.6 : 1.2),\n      fl: dianteira(p(o.x + 0.5, o.y), chao(o, g.fl)),\n      fp: dianteira(o, chao(o, g.fp)),\n    },\n  };\n}\n\n/** Quanto o gato está no ar em cada quadro do pulo (0–1). O componente faz a subida. */\nexport const ALTURA_PULO = [0, 0, 0.25, 0.85, 1, 0.55, 0.05, 0];\n\n/** Pulo em 8 quadros: agacha, impulso, voo, pouso com as dianteiras, recupera. */\nfunction pulo(t: number): Pose {\n  const k = Math.floor(frac(t) * 8);\n  const agachado = (fundo: number): Pose =>\n    emPe({\n      corpo: { c: p(14, 14.4 + fundo), rx: 7.4, ry: 3.2, ang: -4 },\n      extras: [{ c: p(19, 15 + fundo), rx: 2.6, ry: 3, ang: 0 }],\n      cabeca: { c: p(23.4, 11 + fundo), ang: 0 },\n      rabo: rabo(p(7, 13.5 + fundo), 190, 6),\n      pernas: {\n        tl: traseira(p(9.6, 15.5 + fundo), p(12, CHAO - 0.6), 1.3),\n        tp: traseira(p(9, 15.5 + fundo), p(11, CHAO - 0.6), 1.3),\n        fl: dianteira(p(20, 15 + fundo), p(21.6, CHAO - 0.6)),\n        fp: dianteira(p(19.5, 15 + fundo), p(20.8, CHAO - 0.6)),\n      },\n    });\n  switch (k) {\n    case 0: return agachado(0.6);\n    case 1: return agachado(1.8);\n    case 2: // impulso: traseiras esticam, corpo aponta para cima\n      return {\n        corpo: { c: p(14.5, 11.5), rx: 8, ry: 3, ang: -24 },\n        extras: [{ c: p(19, 9.6), rx: 2.6, ry: 2.8, ang: -24 }],\n        cabeca: { c: p(23, 5), ang: -16 },\n        rabo: rabo(p(7.4, 15), 160, -6),\n        pernas: {\n          tl: traseira(p(9.4, 15), p(5.8, CHAO - 0.6), 0.1),\n          tp: traseira(p(8.8, 15), p(5, CHAO - 0.8), 0.1),\n          fl: dianteira(p(20, 9.8), p(23.4, 9.6)),\n          fp: dianteira(p(19.4, 10), p(22.6, 10.8)),\n        },\n        sobe: -2,\n      };\n    case 3: // voo esticado\n    case 4: // voo encolhido\n      return {\n        corpo: { c: p(14.5, 11), rx: k === 3 ? 8.2 : 7.4, ry: 3.1, ang: k === 3 ? -8 : 2 },\n        extras: [{ c: p(19.5, 11), rx: 2.6, ry: 2.8, ang: 0 }],\n        cabeca: { c: p(24, 7.4), ang: 0 },\n        rabo: rabo(p(7, 10.5), 185, k === 3 ? 4 : 14),\n        pernas: k === 3\n          ? {\n            tl: traseira(p(9.4, 12.2), p(4.6, 16), 1.4), tp: traseira(p(9, 12.4), p(3.8, 16.6), 1.4),\n            fl: dianteira(p(20, 11.6), p(25.6, 13.2)), fp: dianteira(p(19.5, 11.8), p(24.8, 14)),\n          }\n          : {\n            tl: traseira(p(9.4, 12.4), p(12, 17), 1.4), tp: traseira(p(9, 12.6), p(11, 17.4), 1.4),\n            fl: dianteira(p(20, 11.6), p(22.6, 17.2)), fp: dianteira(p(19.5, 11.8), p(21.6, 17.6)),\n          },\n        sobe: -2,\n      };\n    case 5: // descendo: dianteiras procuram o chão\n      return {\n        corpo: { c: p(14.5, 11.8), rx: 8, ry: 3.1, ang: 16 },\n        extras: [{ c: p(19.6, 13.6), rx: 2.6, ry: 2.8, ang: 16 }],\n        cabeca: { c: p(24, 11.4), ang: 14 },\n        rabo: rabo(p(7.2, 9), 200, 10),\n        pernas: {\n          tl: traseira(p(9.4, 9.8), p(7, 13.2), 1.3), tp: traseira(p(9, 10), p(6.2, 13.6), 1.3),\n          fl: dianteira(p(20, 14.6), p(23, 20.2)), fp: dianteira(p(19.4, 14.6), p(22, 20.4)),\n        },\n        sobe: -1,\n      };\n    case 6: // pouso: dianteiras no chão, traseiras chegando\n      return {\n        corpo: { c: p(14, 13.8), rx: 7.6, ry: 3.2, ang: 8 },\n        extras: [{ c: p(19.4, 15), rx: 2.6, ry: 3, ang: 8 }],\n        cabeca: { c: p(23.6, 12), ang: 6 },\n        rabo: rabo(p(7, 12), 196, 8),\n        pernas: {\n          tl: traseira(p(9.4, 13), p(11.6, 18.6), 1.2), tp: traseira(p(9, 13.2), p(10.8, 19), 1.2),\n          fl: dianteira(p(20, 15.6), p(21.2, CHAO - 0.6)), fp: dianteira(p(19.4, 15.6), p(20.4, CHAO - 0.6)),\n        },\n      };\n    default:\n      return agachado(1.2);\n  }\n}\n\n// ── poses sentadas e deitadas ──\n\nfunction sentado(extra: Partial<Pose> & { pataErguida?: P } = {}): Pose {\n  const pata = extra.pataErguida;\n  const ombro = p(17.6, 12.4);\n  return {\n    corpo: { c: p(15.4, 13.4), rx: 3.6, ry: 5.6, ang: 10 },\n    extras: [\n      { c: p(12.8, 16.8), rx: 4.4, ry: 4.2, ang: 0 }, // anca\n      { c: p(17.4, 12.4), rx: 2.6, ry: 3.6, ang: 0, branco: true }, // peito\n    ],\n    cabeca: { c: p(18.4, 6.2), ang: 0 },\n    rabo: [p(9, 19.6), p(6.4, 20.4), p(4, 20), p(2.8, 18.4)],\n    pernas: {\n      tp: [p(13.6, 19.6), p(16.6, 20.4)],\n      fl: dianteira(p(16.6, 12.6), p(17, CHAO - 0.6)),\n      fp: pata ? [ombro, joelho(ombro, pata, 3.4, 3.4, 1), pata] : dianteira(ombro, p(18.4, CHAO - 0.6)),\n    },\n    ...extra,\n  };\n}\n\nfunction deitado(extra: Partial<Pose> = {}): Pose {\n  return {\n    corpo: { c: p(14.6, 17.4), rx: 8, ry: 3.4, ang: 0 },\n    extras: [{ c: p(9.6, 17.6), rx: 3.6, ry: 3.2, ang: 0 }],\n    cabeca: { c: p(23.2, 13.6), ang: 0 },\n    rabo: [p(7, 19), p(8.6, 20.6), p(13, 20.8), p(17, 20.6)],\n    pernas: { fp: [p(20, 19.4), p(25.6, 20.2)], fl: [p(19.4, 19.6), p(24.4, 20.4)] },\n    ...extra,\n  };\n}\n\n/** Monta a pose de uma ação num instante `t` (0–1 = um ciclo completo). */\nexport function pose(acao: AcaoMini, t: number): Pose {\n  const ondaRabo = Math.sin(2 * Math.PI * t);\n  switch (acao) {\n    case 'andar': return marcha(t, false);\n    case 'trotar': return marcha(t, true);\n    case 'correr': return galope(t);\n    case 'pular': return pulo(t);\n    case 'parado': return emPe({ olhos: frac(t) > 0.9 ? 'fechado' : 'aberto' });\n    case 'sentar': return sentado({ olhos: frac(t) > 0.85 ? 'fechado' : 'aberto' });\n    case 'abanar-rabo': {\n      const a = -90 + 60 * ondaRabo;\n      return sentado({ rabo: rabo(p(9, 19.4), 180 + 0.5 * (a + 90), a / 3, 4, 2.4) });\n    }\n    case 'lamber-pata': {\n      const lambe = frac(t * 2) < 0.5;\n      return sentado({\n        pataErguida: p(20.8, 9.6),\n        cabeca: { c: p(19.4, 7.4 + (lambe ? 0.6 : 0)), ang: 14 },\n        olhos: 'fechado', boca: lambe ? 1 : 0, lingua: lambe,\n      });\n    }\n    case 'lavar-rosto': {\n      const y = 6.4 + 2.2 * Math.abs(ondaRabo);\n      return sentado({ pataErguida: p(21.4, y), cabeca: { c: p(18.6, 6.6), ang: 6 }, olhos: 'fechado' });\n    }\n    case 'bocejar': {\n      const k = Math.floor(frac(t) * 6);\n      const boca = ([0, 1, 2, 2, 1, 0] as const)[k];\n      return sentado({ cabeca: { c: p(18.6, 6.2), ang: boca === 2 ? -14 : -4 * boca }, boca, olhos: boca ? 'fechado' : 'aberto', lingua: boca === 2 });\n    }\n    case 'miar': {\n      const boca = frac(t) < 0.4 ? 0 : frac(t) < 0.55 ? 1 : frac(t) < 0.85 ? 2 : 1;\n      return sentado({ cabeca: { c: p(18.6, 6.2), ang: -6 }, boca });\n    }\n    case 'deitar': return deitado({ olhos: frac(t) > 0.8 ? 'fechado' : 'aberto' });\n    case 'dormir': {\n      const r = 0.25 * ondaRabo; // respiração\n      return deitado({\n        corpo: { c: p(14.6, 17.4 - r), rx: 8, ry: 3.4 + r, ang: 0 },\n        cabeca: { c: p(22.6, 16), ang: 10 }, olhos: 'fechado',\n      });\n    }\n    case 'amassar': {\n      const lado = frac(t) < 0.5;\n      return deitado({\n        corpo: { c: p(14, 16.6), rx: 7.6, ry: 3.6, ang: -6 },\n        cabeca: { c: p(22.8, 11.6), ang: 0 }, olhos: 'fechado',\n        pernas: {\n          fp: dianteira(p(20, 15.4), p(23.4, CHAO - 0.6 - (lado ? 1.6 : 0))),\n          fl: dianteira(p(19.4, 15.6), p(22.4, CHAO - 0.6 - (lado ? 0 : 1.6))),\n        },\n      });\n    }\n    case 'espreguicar': {\n      const k = frac(t) < 0.5 ? 0 : 1;\n      return {\n        corpo: { c: p(13.4, 14.4 + k * 0.4), rx: 7.8, ry: 3, ang: 16 },\n        extras: [{ c: p(9, 12.6), rx: 3.4, ry: 3, ang: 0 }],\n        cabeca: { c: p(22.6, 15 + k * 0.6), ang: -10 },\n        rabo: rabo(p(6.6, 10.4), 250, 20 + 6 * k),\n        pernas: {\n          tl: traseira(p(9.4, 13.4), p(9.4, CHAO - 0.6), 0.1),\n          tp: traseira(p(8.8, 13.6), p(7.8, CHAO - 0.6), 0.1),\n          fl: [p(18.6, 18), p(23, 19.8), p(27 + k, 20.2)],\n          fp: [p(18, 18.2), p(22.4, 20.2), p(26.4 + k, 20.4)],\n        },\n        olhos: 'fechado', boca: k ? 1 : 0,\n      };\n    }\n    case 'espreitar': {\n      const rebola = 0.7 * Math.sin(4 * Math.PI * t);\n      return {\n        corpo: { c: p(14.4, 16.6), rx: 7.6, ry: 2.8, ang: -3 },\n        extras: [{ c: p(9.6 + rebola, 15.8), rx: 3.4, ry: 3, ang: 0 }],\n        cabeca: { c: p(24, 14.6), ang: 0 },\n        rabo: rabo(p(6.6, 15.6), 185, -6 + 12 * ondaRabo),\n        pernas: {\n          tl: traseira(p(10 + rebola, 17), p(12.4, CHAO - 0.6), 1.4),\n          tp: traseira(p(9.4 + rebola, 17.2), p(11.4, CHAO - 0.6), 1.4),\n          fl: dianteira(p(20.4, 17.4), p(22.6, CHAO - 0.6)),\n          fp: dianteira(p(19.8, 17.6), p(21.8, CHAO - 0.6)),\n        },\n      };\n    }\n    case 'arrepiar': {\n      const k = frac(t) < 0.5 ? 0 : 0.4;\n      return emPe({\n        corpo: { c: p(14, 11.6 - k), rx: 7, ry: 3.4, ang: 0 },\n        extras: [{ c: p(14, 9 - k), rx: 5, ry: 2.6, ang: 0 }, { c: p(19, 12.6), rx: 2.6, ry: 3, ang: 0 }],\n        cabeca: { c: p(23.4, 10.6), ang: 8 },\n        rabo: rabo(p(7.4, 10), 265, 10, 4, 2.6), raboGrosso: 1.6,\n        pernas: {\n          tl: traseira(p(9.6, 12.6), p(9.6, CHAO - 0.6), 0.2), tp: traseira(p(9, 12.8), p(8, CHAO - 0.6), 0.2),\n          fl: dianteira(p(20, 12.8), p(21.4, CHAO - 0.6)), fp: dianteira(p(19.5, 13), p(20.4, CHAO - 0.6)),\n        },\n        boca: 1,\n      });\n    }\n    case 'rolar': {\n      const m = 0.8 * ondaRabo;\n      return {\n        corpo: { c: p(15, 17.4), rx: 8, ry: 3.2, ang: 0 },\n        extras: [],\n        cabeca: { c: p(23.8, 17), ang: 180 },\n        rabo: [p(7, 18), p(4.6, 19.6), p(2.6, 20)],\n        pernas: {\n          tl: [p(10.4, 15.4), p(9 + m, 12), p(11 + m, 10.6)],\n          tp: [p(9.8, 15.6), p(8 - m, 12.4), p(9.6 - m, 10.8)],\n          fl: [p(19.4, 15.2), p(20.6 - m, 12), p(19 - m, 10.6)],\n          fp: [p(18.8, 15.4), p(19.6 + m, 12.2), p(18 + m, 11)],\n        },\n        olhos: 'aberto',\n      };\n    }\n    case 'cocar-orelha': {\n      const y = frac(t * 2) < 0.5 ? 8.4 : 9.4;\n      return sentado({\n        cabeca: { c: p(18.4, 6.8), ang: 16 }, olhos: 'fechado',\n        pernas: {\n          tp: [p(13, 16.6), p(17.6, 15), p(20.4, y)],\n          fl: dianteira(p(16.6, 12.6), p(17, CHAO - 0.6)),\n          fp: dianteira(p(17.6, 12.4), p(18.4, CHAO - 0.6)),\n        },\n      });\n    }\n  }\n}\n\n// ───────────────────────── rasterização ─────────────────────────\n\n/** Cabeça: crânio, bochechas, orelhas, focinho, olho e nariz (relativos ao centro, girados). */\nfunction formasCabeca(c: P, ang: number, olhos: 'aberto' | 'fechado', boca: number, lingua: boolean): Forma[] {\n  const r = (ang * Math.PI) / 180;\n  const g = (x: number, y: number) => p(c.x + x * Math.cos(r) - y * Math.sin(r), c.y + x * Math.sin(r) + y * Math.cos(r));\n  const f: Forma[] = [\n    { t: 'tri', a: g(-2.8, -1.4), b: g(-1.8, -4.9), c: g(0.2, -2.4), mat: Mat.Pelo, parte: 'cabeca' },\n    { t: 'tri', a: g(0.2, -2.6), b: g(2.2, -5.1), c: g(3, -1.6), mat: Mat.Pelo, parte: 'cabeca' },\n    { t: 'elipse', c: g(0, 0), rx: 3.5, ry: 3, ang, mat: Mat.Pelo, parte: 'cabeca' },\n    { t: 'elipse', c: g(2.6, 1), rx: 1.8, ry: 1.4, ang, mat: Mat.Pelo, parte: 'focinho' },\n    { t: 'elipse', c: g(1.7, -3.2), rx: 0.5, ry: 0.8, ang, mat: Mat.Rosa, parte: 'detalhe' },\n  ];\n  if (olhos === 'aberto') f.push({ t: 'elipse', c: g(1.6, -0.6), rx: 0.55, ry: 0.75, ang: 0, mat: Mat.Olho, parte: 'detalhe' });\n  else f.push({ t: 'linha', pts: [g(1, -0.3), g(2.2, -0.3)], r: 0.3, mat: Mat.Contorno, parte: 'detalhe' });\n  f.push({ t: 'elipse', c: g(4.1, 0.3), rx: 0.5, ry: 0.5, ang: 0, mat: Mat.Rosa, parte: 'detalhe' });\n  if (boca) {\n    f.push({ t: 'elipse', c: g(3.4, 1.9), rx: 0.9, ry: boca === 2 ? 1.1 : 0.55, ang, mat: Mat.Boca, parte: 'detalhe' });\n    if (lingua) f.push({ t: 'elipse', c: g(3.6, 2.4), rx: 0.6, ry: 0.5, ang, mat: Mat.Rosa, parte: 'detalhe' });\n  }\n  return f;\n}\n\nfunction formasPose(ps: Pose): Forma[] {\n  const f: Forma[] = [];\n  const perna = (pts: Perna | undefined, longe: boolean) => {\n    if (!pts) return;\n    const mat = longe ? Mat.Longe : Mat.Pelo;\n    f.push({ t: 'linha', pts, r: [1.25, 1.05, 0.95, 0.9], mat, parte: 'perna' });\n    const fim = pts[pts.length - 1];\n    f.push({ t: 'elipse', c: p(fim.x + 0.5, fim.y), rx: 1.2, ry: 0.75, ang: 0, mat, parte: 'pata' });\n  };\n  perna(ps.pernas.tl, true);\n  perna(ps.pernas.fl, true);\n  f.push({ t: 'linha', pts: ps.rabo, r: [ps.raboGrosso ?? 1.05, (ps.raboGrosso ?? 1.05) * 0.85, 0.85, 0.75, 0.7], mat: Mat.Pelo, parte: 'rabo' });\n  for (const e of ps.extras ?? []) f.push({ t: 'elipse', c: e.c, rx: e.rx, ry: e.ry, ang: e.ang, mat: Mat.Pelo, parte: 'corpo' });\n  f.push({ t: 'elipse', ...ps.corpo, mat: Mat.Pelo, parte: 'corpo' });\n  // barriga (fica branca no frajola)\n  const cp = ps.corpo;\n  f.push({ t: 'elipse', c: p(cp.c.x + 2.4, cp.c.y + cp.ry * 0.55), rx: cp.rx * 0.6, ry: cp.ry * 0.45, ang: cp.ang, mat: Mat.Pelo, parte: 'barriga' });\n  for (const e of ps.extras ?? []) if (e.branco) f.push({ t: 'elipse', c: e.c, rx: e.rx * 0.6, ry: e.ry * 0.8, ang: e.ang, mat: Mat.Pelo, parte: 'barriga' });\n  perna(ps.pernas.tp, false);\n  perna(ps.pernas.fp, false);\n  f.push(...formasCabeca(ps.cabeca.c, ps.cabeca.ang, ps.olhos ?? 'aberto', ps.boca ?? 0, !!ps.lingua));\n  return f;\n}\n\n/** Aplica giro/subida (pulos) em todas as formas. */\nfunction transformar(f: Forma[], giro: number, sobe: number): Forma[] {\n  if (!giro && !sobe) return f;\n  const r = (giro * Math.PI) / 180, c = p(LARGURA / 2, ALTURA / 2);\n  const g = (q: P) => p(c.x + (q.x - c.x) * Math.cos(r) - (q.y - c.y) * Math.sin(r), c.y + (q.x - c.x) * Math.sin(r) + (q.y - c.y) * Math.cos(r) - sobe);\n  return f.map((x) =>\n    x.t === 'elipse' ? { ...x, c: g(x.c), ang: x.ang + giro }\n      : x.t === 'linha' ? { ...x, pts: x.pts.map(g) }\n        : { ...x, a: g(x.a), b: g(x.b), c: g(x.c) },\n  );\n}\n\nexport type Padrao = 'liso' | 'rajado' | 'frajola';\n\n/**\n * Desenha um quadro: devolve um array LARGURA × ALTURA com o material de\n * cada pixel (veja `Mat`). As listras e manchas brancas dependem do `padrao`.\n */\nexport function rasterizar(ps: Pose, padrao: Padrao): Uint8Array {\n  const formas = transformar(formasPose(ps), ps.giro ?? 0, ps.sobe ?? 0);\n  const g = new Uint8Array(LARGURA * ALTURA);\n  for (let y = 0; y < ALTURA; y++) {\n    for (let x = 0; x < LARGURA; x++) {\n      const q = p(x + 0.5, y + 0.5);\n      for (const f of formas) {\n        if (!dentro(f, q)) continue;\n        let m = f.mat;\n        if (m === Mat.Pelo || m === Mat.Longe) {\n          const longe = m === Mat.Longe;\n          if (padrao === 'frajola' && (f.parte === 'pata' || f.parte === 'barriga' || f.parte === 'focinho')) m = longe ? Mat.LongeBranco : Mat.Branco;\n          else if (padrao === 'rajado' && !longe) {\n            if (f.parte === 'corpo' && (x + (y >> 1)) % 4 === 0) m = Mat.Listra;\n            if (f.parte === 'rabo' && (x + y) % 3 === 0) m = Mat.Listra;\n            if (f.parte === 'cabeca' && y < ps.cabeca.c.y - 1.4 - (ps.sobe ?? 0) && x % 2 === 0) m = Mat.Listra;\n          }\n        }\n        g[y * LARGURA + x] = m; // formas seguintes ficam por cima\n      }\n    }\n  }\n  // Contorno de 1 pixel em volta de tudo\n  const out = g.slice();\n  for (let y = 0; y < ALTURA; y++) {\n    for (let x = 0; x < LARGURA; x++) {\n      if (g[y * LARGURA + x]) continue;\n      const viz = [[1, 0], [-1, 0], [0, 1], [0, -1]].some(([dx, dy]) => {\n        const nx = x + dx, ny = y + dy;\n        return nx >= 0 && ny >= 0 && nx < LARGURA && ny < ALTURA && g[ny * LARGURA + nx] && g[ny * LARGURA + nx] !== Mat.Contorno;\n      });\n      if (viz) out[y * LARGURA + x] = Mat.Contorno;\n    }\n  }\n  return out;\n}\n\n/** Número de quadros de cada ação (o ciclo é dividido igualmente). */\nexport const QUADROS: Record<AcaoMini, number> = {\n  andar: 8, trotar: 6, correr: 6, pular: 8, sentar: 8, 'abanar-rabo': 8, 'lamber-pata': 4,\n  'lavar-rosto': 6, bocejar: 6, miar: 8, deitar: 8, dormir: 6, amassar: 2, espreguicar: 2,\n  espreitar: 8, arrepiar: 2, rolar: 6, 'cocar-orelha': 4, parado: 10,\n};\n\nconst cache = new Map<string, Uint8Array[]>();\n\n/** Todos os quadros de uma ação (guardados em cache). */\nexport function quadros(acao: AcaoMini, padrao: Padrao): Uint8Array[] {\n  const chave = acao + padrao;\n  let q = cache.get(chave);\n  if (!q) {\n    const n = QUADROS[acao];\n    q = Array.from({ length: n }, (_, i) => rasterizar(pose(acao, i / n), padrao));\n    cache.set(chave, q);\n  }\n  return q;\n}\n",
    "parametros": []
  }
};
