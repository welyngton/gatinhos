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
  "esqueleto-gato.ts": {
    "pasta": "src/app/compartilhado",
    "fonte": "/**\n * 🦴 ESQUELETO DO GATO DE PERFIL\n *\n * Funções puras (sem Angular) que calculam, a cada quadro, onde fica cada\n * articulação do gato desenhado em `gato-perfil.ts`.\n *\n * Como um gato de verdade se move (o que este arquivo imita):\n * - As PATAS FICAM PARADAS NO CHÃO enquanto apoiam o peso (fase de apoio)\n *   e o corpo passa por cima delas. Depois sobem num arco baixo (fase aérea).\n * - ANDAR: sequência lateral — traseira esq., dianteira esq., traseira dir.,\n *   dianteira dir., cada uma ¼ de ciclo depois da outra. Cada pata fica ~62%\n *   do tempo no chão; o gato nunca fica sem apoio.\n * - Quando uma pata apoia bem embaixo do corpo, ela EMPURRA aquele lado para\n *   cima: os ombros (com as escápulas aparecendo nas costas) e o quadril sobem\n *   e descem alternados. A CABEÇA fica quase parada, mirando em frente.\n * - TROTE: patas em pares diagonais, metade do tempo no chão.\n * - GALOPE (rotatório, como o de felinos): traseiras quase juntas, depois as\n *   dianteiras, e um momento no ar com o corpo encolhido. A COLUNA dobra e\n *   estica (encolhe quando as traseiras vão para a frente, estica quando as\n *   dianteiras se lançam).\n * - PULO: agacha (antecipação), empurra com as traseiras, voa esticado,\n *   aterrissa primeiro com as dianteiras e depois com as traseiras, e amortece.\n *\n * Unidades: as do viewBox do SVG (160 × 104). O chão fica em y = 100 e o gato\n * olha para a direita (+x).\n */\n\nexport interface Ponto {\n  x: number;\n  y: number;\n}\n\n/** O esqueleto é um \"dicionário\" de pontos, fácil de interpolar entre poses. */\nexport type Esqueleto = Record<string, Ponto>;\n\nexport type ModoGato = 'parado' | 'andar' | 'trote' | 'galope' | 'agachado' | 'espreguicando' | 'pulo';\n\nconst CHAO = 100;\n\n/** Medidas dos ossos (em unidades do SVG). */\nconst OSSOS = {\n  coxa: 22, // quadril → joelho\n  canela: 24, // joelho → jarrete (o \"calcanhar\", que fica alto no gato)\n  metatarso: 19, // jarrete → pata\n  braco: 20, // ombro → cotovelo\n  antebraco: 24, // cotovelo → punho\n  mao: 7.5, // punho → dedos\n};\n\n/** Posição de descanso das \"cinturas\": quadril e ombro. */\nconst QUADRIL = { x: 46, y: 50 };\nconst OMBRO = { x: 110, y: 54 };\n\n/**\n * Parâmetros de cada marcha.\n * - ciclo: segundos por ciclo completo (na velocidade 1)\n * - apoio: fração do ciclo em que cada pata fica no chão\n * - passada: quanto a pata anda para trás durante o apoio (unidades)\n * - altura: quanto a pata sobe na fase aérea\n * - sobe: quanto ombro/quadril sobem quando uma pata apoia embaixo deles\n * - fases: momento (0–1) em que cada pata toca o chão\n *   [traseira de cá, traseira de lá, dianteira de cá, dianteira de lá]\n */\nexport const MARCHAS = {\n  andar: { ciclo: 1.0, apoio: 0.62, passada: 40, altura: 7, sobe: 2.2, fases: [0, 0.5, 0.25, 0.75] },\n  trote: { ciclo: 0.6, apoio: 0.45, passada: 50, altura: 10, sobe: 2.6, fases: [0, 0.5, 0.5, 0] },\n  galope: { ciclo: 0.46, apoio: 0.2, passada: 52, altura: 16, sobe: 1.5, fases: [0, 0.07, 0.45, 0.52] },\n} as const;\nexport type NomeMarcha = keyof typeof MARCHAS;\n\n/**\n * Quantos px/s o gato anda por px de tamanho, na velocidade 1.\n * (passada / largura do desenho) / (tempo de apoio)\n */\nexport function passadaPorTamanho(marcha: NomeMarcha): number {\n  const m = MARCHAS[marcha];\n  return m.passada / 160 / (m.apoio * m.ciclo);\n}\n\n// ───────────────────────── utilidades de geometria ─────────────────────────\n\nconst lerp = (a: number, b: number, t: number) => a + (b - a) * t;\nconst suave = (t: number) => t * t * (3 - 2 * t); // smoothstep\nconst limitar = (v: number, min: number, max: number) => Math.max(min, Math.min(max, v));\nconst graus = (g: number) => (g * Math.PI) / 180;\nconst frac = (v: number) => v - Math.floor(v);\n\n/**\n * Cinemática inversa de 2 ossos: dado o início (raiz), o alvo e o tamanho\n * dos ossos, devolve onde fica a articulação do meio (joelho/cotovelo).\n * `dobra` = -1 dobra para a frente (joelho), +1 para trás (cotovelo).\n * Também devolve a ponta real (se o alvo estiver longe demais, a perna estica).\n */\nfunction cinematicaInversa(raiz: Ponto, alvo: Ponto, a: number, b: number, dobra: 1 | -1) {\n  const dx = alvo.x - raiz.x;\n  const dy = alvo.y - raiz.y;\n  const d = limitar(Math.hypot(dx, dy), Math.abs(a - b) + 0.01, a + b - 0.01);\n  const angulo = Math.atan2(dy, dx);\n  const abertura = Math.acos(limitar((a * a + d * d - b * b) / (2 * a * d), -1, 1));\n  const t = angulo + dobra * abertura;\n  const meio = { x: raiz.x + a * Math.cos(t), y: raiz.y + a * Math.sin(t) };\n  const dir = Math.atan2(alvo.y - meio.y, alvo.x - meio.x);\n  const ponta = { x: meio.x + b * Math.cos(dir), y: meio.y + b * Math.sin(dir) };\n  return { meio, ponta };\n}\n\n/** Gira o ponto `p` em torno de `centro` (graus, sentido horário na tela). */\nfunction girar(p: Ponto, centro: Ponto, g: number): Ponto {\n  const r = graus(g);\n  const dx = p.x - centro.x;\n  const dy = p.y - centro.y;\n  return { x: centro.x + dx * Math.cos(r) - dy * Math.sin(r), y: centro.y + dx * Math.sin(r) + dy * Math.cos(r) };\n}\n\n// ───────────────────────── trajetória de uma pata ─────────────────────────\n\n/**\n * Onde está uma pata na fase `u` (0–1) do ciclo, relativa ao ponto neutro `x0`.\n * - Apoio: anda para trás em linha reta, no chão (o corpo é que vai para a frente).\n * - Aérea: volta para a frente num arco baixo.\n * Devolve também `s` (progresso do apoio, 0–1) ou `w` (progresso da fase aérea).\n */\nfunction trajetoria(u: number, x0: number, apoio: number, passada: number, altura: number) {\n  if (u < apoio) {\n    const s = u / apoio;\n    return { x: x0 + passada * (0.5 - s), y: CHAO, noChao: true, s, w: 0 };\n  }\n  const w = (u - apoio) / (1 - apoio);\n  return { x: x0 + passada * (-0.5 + suave(w)), y: CHAO - altura * Math.sin(Math.PI * w), noChao: false, s: 1, w };\n}\n\n// ───────────────────────── montagem das pernas ─────────────────────────\n\n/**\n * Perna traseira: a pata é o alvo. O metatarso (jarrete → pata) se inclina:\n * quase em pé quando a pata pousa, com o \"calcanhar\" subindo no fim do apoio\n * e dobrando para trás na fase aérea. Depois, coxa + canela por cinemática inversa.\n */\nfunction pernaTraseira(quadril: Ponto, pata: Ponto, inclinacao: number) {\n  const r = graus(inclinacao);\n  const jarreteAlvo = { x: pata.x + OSSOS.metatarso * Math.sin(r), y: pata.y - OSSOS.metatarso * Math.cos(r) };\n  const { meio: joelho, ponta: jarrete } = cinematicaInversa(quadril, jarreteAlvo, OSSOS.coxa, OSSOS.canela, -1);\n  // Se a perna esticou ao máximo, a pata acompanha o jarrete\n  const pataReal = { x: jarrete.x - OSSOS.metatarso * Math.sin(r), y: jarrete.y + OSSOS.metatarso * Math.cos(r) };\n  return { quadril, joelho, jarrete, pata: pataReal };\n}\n\n/**\n * Perna dianteira: os dedos são o alvo. A \"mão\" (punho → dedos) muda de ângulo:\n * deitada no apoio, em pé no fim do apoio e dobrada para trás na fase aérea.\n */\nfunction pernaDianteira(ombro: Ponto, dedos: Ponto, anguloMao: number) {\n  const r = graus(anguloMao);\n  const punhoAlvo = { x: dedos.x - OSSOS.mao * Math.cos(r), y: dedos.y - OSSOS.mao * Math.sin(r) };\n  const { meio: cotovelo, ponta: punho } = cinematicaInversa(ombro, punhoAlvo, OSSOS.braco, OSSOS.antebraco, 1);\n  return { ombro, cotovelo, punho, dedos: { x: punho.x + OSSOS.mao * Math.cos(r), y: punho.y + OSSOS.mao * Math.sin(r) } };\n}\n\n/** Inclinação do metatarso (graus; + = jarrete para a frente) ao longo do passo. */\nfunction inclinacaoMetatarso(p: { noChao: boolean; s: number; w: number }): number {\n  if (p.noChao) return lerp(-8, 38, Math.pow(p.s, 1.6)); // calcanhar sobe no fim do apoio\n  return p.w < 0.3 ? lerp(38, 62, p.w / 0.3) : lerp(62, -10, suave((p.w - 0.3) / 0.7));\n}\n\n/** Ângulo da mão (graus; 0 = apontando para a frente, 90 = para baixo). */\nfunction anguloMao(p: { noChao: boolean; s: number; w: number }): number {\n  if (p.noChao) return lerp(40, 85, Math.pow(p.s, 2)); // o punho levanta no fim do apoio\n  return p.w < 0.4 ? lerp(85, 150, p.w / 0.4) : lerp(150, 40, suave((p.w - 0.4) / 0.6)); // dobra e depois estica\n}\n\n// ───────────────────────── rabo e cabeça ─────────────────────────\n\n/** Rabo como 3 segmentos; `base` e `curva` em graus, `ondula` balança com o tempo. */\nfunction rabo(raiz: Ponto, base: number, curva: number, ondula: number, tempo: number, e: Esqueleto) {\n  const comp = 15;\n  let ang = base + Math.sin(tempo * 2.2) * ondula;\n  let p = raiz;\n  e['cauda0'] = raiz;\n  for (let i = 1; i <= 3; i++) {\n    ang += curva + Math.sin(tempo * 2.2 - i * 0.9) * ondula * 0.8;\n    p = { x: p.x + comp * Math.cos(graus(ang)), y: p.y + comp * Math.sin(graus(ang)) };\n    e['cauda' + i] = p;\n  }\n}\n\n/** Valor escalar guardado como ponto (para entrar na interpolação). */\nconst escalar = (v: number): Ponto => ({ x: v, y: 0 });\n\n// ───────────────────────── esqueleto completo ─────────────────────────\n\nexport interface EntradaEsqueleto {\n  modo: ModoGato;\n  /** Fase do ciclo de passos (0–1). */\n  fase: number;\n  /** Tempo corrido em segundos (para o rabo e o espreguiçar). */\n  tempo: number;\n  /** Progresso do pulo (0–1), usado quando modo = 'pulo'. */\n  pulo: number;\n  /** Altura do pulo em unidades do SVG. */\n  alturaPulo: number;\n}\n\nexport function calcularEsqueleto(ent: EntradaEsqueleto): Esqueleto {\n  if (ent.modo === 'galope') return galopando(ent);\n  if (ent.modo === 'andar' || ent.modo === 'trote') return emMovimento(ent, ent.modo);\n  if (ent.modo === 'pulo') return pulando(ent);\n  return parado(ent);\n}\n\n/** Monta o esqueleto a partir das cinturas e dos alvos das 4 patas. */\nfunction montar(\n  quadril: Ponto,\n  ombro: Ponto,\n  alvos: { tp: Ponto; tl: Ponto; fp: Ponto; fl: Ponto },\n  angulos: { tp: number; tl: number; fp: number; fl: number },\n  extras: { cernelha: number; arco: number; cabeca: Ponto; giroCabeca: number; raboBase: number; raboCurva: number; raboOndula: number; tempo: number },\n): Esqueleto {\n  // o quadril/ombro \"de lá\" ficam um pouquinho deslocados, dando profundidade\n  const quadrilLonge = { x: quadril.x + 5, y: quadril.y - 1 };\n  const ombroLonge = { x: ombro.x + 5, y: ombro.y - 1 };\n  const e: Esqueleto = { quadril: quadril, ombro: ombro, cabeca: extras.cabeca };\n  const tp = pernaTraseira(quadril, alvos.tp, angulos.tp);\n  const tl = pernaTraseira(quadrilLonge, alvos.tl, angulos.tl);\n  const fp = pernaDianteira(ombro, alvos.fp, angulos.fp);\n  const fl = pernaDianteira(ombroLonge, alvos.fl, angulos.fl);\n  for (const [pre, perna] of [['tp', tp], ['tl', tl]] as const) {\n    e[pre + 'Quadril'] = perna.quadril;\n    e[pre + 'Joelho'] = perna.joelho;\n    e[pre + 'Jarrete'] = perna.jarrete;\n    e[pre + 'Pata'] = perna.pata;\n  }\n  for (const [pre, perna] of [['fp', fp], ['fl', fl]] as const) {\n    e[pre + 'Ombro'] = perna.ombro;\n    e[pre + 'Cotovelo'] = perna.cotovelo;\n    e[pre + 'Punho'] = perna.punho;\n    e[pre + 'Dedos'] = perna.dedos;\n  }\n  e['cernelha'] = escalar(extras.cernelha);\n  e['arco'] = escalar(extras.arco);\n  e['giroCabeca'] = escalar(extras.giroCabeca);\n  rabo({ x: quadril.x - 12, y: quadril.y - 8 }, extras.raboBase, extras.raboCurva, extras.raboOndula, extras.tempo, e);\n  return e;\n}\n\n/** Andar, trote e galope. */\nfunction emMovimento(ent: EntradaEsqueleto, nome: NomeMarcha): Esqueleto {\n  const m = MARCHAS[nome];\n  const t = frac(ent.fase);\n  const galope = nome === 'galope';\n\n  // Coluna: no galope encolhe (traseiras à frente) e estica (dianteiras se lançam)\n  const estica = galope ? Math.cos(2 * Math.PI * (t - 0.4)) : 0; // +1 esticado, -1 encolhido\n  const quadrilX = QUADRIL.x - 9 * estica;\n  const ombroX = OMBRO.x + 7 * estica;\n\n  // Fase de cada pata e posição no chão\n  const [ftp, ftl, ffp, ffl] = m.fases;\n  const P = {\n    tp: trajetoria(frac(t - ftp), quadrilX - 2, m.apoio, m.passada, m.altura),\n    tl: trajetoria(frac(t - ftl), quadrilX + 3, m.apoio, m.passada, m.altura),\n    fp: trajetoria(frac(t - ffp), ombroX + 6, m.apoio, m.passada, m.altura),\n    fl: trajetoria(frac(t - ffl), ombroX + 11, m.apoio, m.passada, m.altura),\n  };\n\n  // Ombro e quadril sobem quando a pata daquele lado apoia bem embaixo (meio do apoio)\n  const empurrao = (a: { noChao: boolean; s: number }, b: { noChao: boolean; s: number }) =>\n    Math.max(a.noChao ? Math.sin(Math.PI * a.s) : 0, b.noChao ? Math.sin(Math.PI * b.s) : 0);\n  const sobeQuadril = empurrao(P.tp, P.tl);\n  const sobeOmbro = empurrao(P.fp, P.fl);\n\n  // No galope o corpo todo sobe no momento \"no ar\"\n  const voo = galope ? 5 * Math.max(0, Math.cos(2 * Math.PI * (t - 0.9))) : 0;\n  const quadril = { x: quadrilX, y: QUADRIL.y + m.sobe * (0.5 - sobeQuadril) - voo + (galope ? 3 : 0) };\n  const ombro = { x: ombroX, y: OMBRO.y + m.sobe * (0.5 - sobeOmbro) - voo + (galope ? 3 : 0) };\n\n  // Cabeça estável: acompanha só um terço do sobe-e-desce dos ombros\n  const cabeca = { x: ombro.x + 24, y: 28 + (ombro.y - OMBRO.y) * 0.35 + (galope ? 6 : 0) };\n\n  return montar(\n    quadril,\n    ombro,\n    { tp: P.tp, tl: P.tl, fp: P.fp, fl: P.fl },\n    {\n      tp: inclinacaoMetatarso(P.tp),\n      tl: inclinacaoMetatarso(P.tl),\n      fp: anguloMao(P.fp),\n      fl: anguloMao(P.fl),\n    },\n    {\n      cernelha: 3 * sobeOmbro, // escápula da pata de apoio aparece nas costas\n      arco: galope ? (estica > 0 ? 3 * estica : 11 * estica) : 0, // costas arqueiam quando encolhe\n      cabeca,\n      giroCabeca: galope ? 6 : 0,\n      raboBase: galope ? -172 : -162,\n      raboCurva: galope ? 4 : 15,\n      raboOndula: galope ? 4 : 6,\n      tempo: ent.tempo,\n    },\n  );\n}\n\n// ───────────────────────── galope (quadros-chave) ─────────────────────────\n\n/**\n * Quadro-chave do galope: posição da pata relativa à cintura (quadril ou ombro).\n * `chao` = pata apoiada (y vira o chão). `ang` = ângulo do pé/mão.\n */\ninterface ChavePata { t: number; x: number; y: number; chao: boolean; ang: number }\n\n/**\n * Galope rotatório de felino, em quadros-chave (t = fração do ciclo):\n * 0,00 traseiras pousam à frente, sob a barriga\n * 0,20 traseiras empurram o chão para trás\n * 0,32 voo ESTICADO: dianteiras lá na frente, traseiras lá atrás\n * 0,45 dianteiras pousam\n * 0,65 dianteiras empurram para trás\n * 0,85 voo ENCOLHIDO: as quatro patas cruzadas sob o corpo, costas arqueadas\n */\nconst GALOPE_TRASEIRA: ChavePata[] = [\n  { t: 0, x: 22, y: 0, chao: true, ang: -6 },\n  { t: 0.2, x: -30, y: 0, chao: true, ang: 50 },\n  { t: 0.32, x: -44, y: 34, chao: false, ang: 75 },\n  { t: 0.5, x: -18, y: 26, chao: false, ang: 70 },\n  { t: 0.7, x: 12, y: 30, chao: false, ang: 20 },\n  { t: 0.85, x: 30, y: 34, chao: false, ang: -10 },\n  { t: 1, x: 22, y: 0, chao: true, ang: -6 },\n];\nconst GALOPE_DIANTEIRA: ChavePata[] = [\n  { t: 0, x: -26, y: 26, chao: false, ang: 150 },\n  { t: 0.2, x: 14, y: 22, chao: false, ang: 60 },\n  { t: 0.32, x: 44, y: 30, chao: false, ang: 15 },\n  { t: 0.45, x: 30, y: 0, chao: true, ang: 40 },\n  { t: 0.65, x: -18, y: 0, chao: true, ang: 88 },\n  { t: 0.85, x: -30, y: 24, chao: false, ang: 150 },\n  { t: 1, x: -26, y: 26, chao: false, ang: 150 },\n];\n/** Coluna: +1 esticada, -1 encolhida (mesmos tempos). */\nconst GALOPE_COLUNA = [\n  { t: 0, v: -0.5 }, { t: 0.2, v: 0.3 }, { t: 0.32, v: 1 }, { t: 0.45, v: 0.5 },\n  { t: 0.65, v: -0.3 }, { t: 0.85, v: -1 }, { t: 1, v: -0.5 },\n];\n\n/** Interpola uma pata entre os quadros-chave (no chão, em linha reta: a pata não escorrega). */\nfunction pataGalope(chaves: ChavePata[], t: number, cintura: Ponto) {\n  let i = 0;\n  while (i < chaves.length - 2 && t >= chaves[i + 1].t) i++;\n  const a = chaves[i];\n  const b = chaves[i + 1];\n  const k = (t - a.t) / (b.t - a.t);\n  const apoio = a.chao && b.chao;\n  const m = apoio ? k : suave(k);\n  const x = cintura.x + lerp(a.x, b.x, m);\n  const y = apoio ? CHAO : lerp(a.chao ? CHAO : cintura.y + a.y, b.chao ? CHAO : cintura.y + b.y, m);\n  return { ponto: { x, y }, ang: lerp(a.ang, b.ang, m) };\n}\n\nfunction galopando(ent: EntradaEsqueleto): Esqueleto {\n  const m = MARCHAS.galope;\n  const t = frac(ent.fase);\n  // coluna\n  let j = 0;\n  while (j < GALOPE_COLUNA.length - 2 && t >= GALOPE_COLUNA[j + 1].t) j++;\n  const c0 = GALOPE_COLUNA[j];\n  const c1 = GALOPE_COLUNA[j + 1];\n  const estica = lerp(c0.v, c1.v, suave((t - c0.t) / (c1.t - c0.t)));\n\n  // corpo sobe nos dois voos (esticado em 0,32 e encolhido em 0,85)\n  const voo = 5 * Math.exp(-Math.pow((t - 0.32) / 0.08, 2)) + 6 * Math.exp(-Math.pow((t - 0.85) / 0.09, 2));\n  const quadril = { x: QUADRIL.x - 9 * estica, y: QUADRIL.y + 4 - voo + 3 * Math.max(0, -estica) };\n  const ombro = { x: OMBRO.x + 7 * estica, y: OMBRO.y + 4 - voo };\n\n  const tp = pataGalope(GALOPE_TRASEIRA, t, quadril);\n  const tl = pataGalope(GALOPE_TRASEIRA, frac(t - (m.fases[1] - m.fases[0])), { x: quadril.x + 5, y: quadril.y });\n  const fp = pataGalope(GALOPE_DIANTEIRA, t, ombro);\n  const fl = pataGalope(GALOPE_DIANTEIRA, frac(t - (m.fases[3] - m.fases[2])), { x: ombro.x + 5, y: ombro.y });\n\n  return montar(\n    quadril,\n    ombro,\n    { tp: tp.ponto, tl: tl.ponto, fp: fp.ponto, fl: fl.ponto },\n    { tp: tp.ang, tl: tl.ang, fp: fp.ang, fl: fl.ang },\n    {\n      cernelha: 2,\n      arco: estica > 0 ? 3 * estica : 12 * estica, // arqueia (valor negativo) quando encolhe\n      cabeca: { x: ombro.x + 24, y: 34 + (ombro.y - OMBRO.y) * 0.3 },\n      giroCabeca: 8,\n      raboBase: -174 + 6 * estica,\n      raboCurva: 3,\n      raboOndula: 3,\n      tempo: ent.tempo,\n    },\n  );\n}\n\n/** Em pé parado, agachado (espreitando) ou espreguiçando. */\nfunction parado(ent: EntradaEsqueleto): Esqueleto {\n  let quadril = { ...QUADRIL };\n  let ombro = { ...OMBRO };\n  let cabeca = { x: OMBRO.x + 24, y: 28 };\n  const alvos = {\n    tp: { x: QUADRIL.x - 4, y: CHAO },\n    tl: { x: QUADRIL.x + 5, y: CHAO },\n    fp: { x: OMBRO.x + 4, y: CHAO },\n    fl: { x: OMBRO.x + 12, y: CHAO },\n  };\n  const angulos = { tp: -6, tl: -4, fp: 45, fl: 45 };\n  let raboBase = -158;\n  let raboCurva = 17;\n  let giroCabeca = 0;\n  let arco = 0;\n\n  if (ent.modo === 'agachado') {\n    // Barriga perto do chão, ombros acima das costas, cabeça baixa e rabo esticado\n    quadril = { x: QUADRIL.x + 4, y: QUADRIL.y + 14 };\n    ombro = { x: OMBRO.x, y: OMBRO.y + 16 };\n    cabeca = { x: OMBRO.x + 26, y: 46 };\n    alvos.tp.x += 8;\n    alvos.tl.x += 10;\n    alvos.fp.x += 10;\n    alvos.fl.x += 16;\n    angulos.tp = angulos.tl = 22;\n    angulos.fp = angulos.fl = 20;\n    raboBase = -176;\n    raboCurva = 6;\n    arco = 2;\n  }\n\n  if (ent.modo === 'espreguicando') {\n    // vai e volta a cada 3,2 s: frente desce, patas da frente esticam, bumbum para cima\n    const e = suave(0.5 - 0.5 * Math.cos((ent.tempo * 2 * Math.PI) / 3.2));\n    ombro = { x: OMBRO.x + 6 * e, y: OMBRO.y + 26 * e };\n    quadril = { x: QUADRIL.x + 2 * e, y: QUADRIL.y - 3 * e };\n    cabeca = { x: OMBRO.x + 30 * e + 24 * (1 - e), y: 28 + 30 * e };\n    alvos.fp.x += 30 * e;\n    alvos.fl.x += 34 * e;\n    angulos.fp = angulos.fl = 45 - 40 * e;\n    raboBase = -130 + 20 * e;\n    giroCabeca = 10 * e;\n    arco = 8 * e; // costas afundam no meio\n  }\n\n  return montar(quadril, ombro, alvos, angulos, {\n    cernelha: ent.modo === 'agachado' ? 6 : 1,\n    arco,\n    cabeca,\n    giroCabeca,\n    raboBase,\n    raboCurva,\n    raboOndula: 5,\n    tempo: ent.tempo,\n  });\n}\n\n/**\n * Pulo completo em 5 etapas, comandado por `pulo` (0–1):\n *  0,00–0,25 agacha | 0,25–0,42 impulso | 0,42–0,78 voo | 0,78–0,90 aterrissa | 0,90–1 amortece\n * O deslocamento para a frente é feito por quem usa o gato (só durante o voo).\n */\nfunction pulando(ent: EntradaEsqueleto): Esqueleto {\n  const p = limitar(ent.pulo, 0, 1);\n  const H = ent.alturaPulo;\n  let dy = 0; // deslocamento vertical do corpo\n  let incl = 0; // inclinação do corpo (graus; + = nariz para baixo)\n  let agacha = 0;\n  // posições das patas relativas às cinturas (antes de girar o corpo)\n  let tras = { x: -2, y: 50 };\n  let frente = { x: 6, y: 46 };\n  let noChaoTras = true;\n  let noChaoFrente = true;\n  let angTras = -6;\n  let angFrente = 45;\n\n  if (p < 0.25) {\n    agacha = suave(p / 0.25);\n    tras = { x: 4, y: 50 - 12 * agacha };\n    frente = { x: 4, y: 46 - 14 * agacha };\n    angTras = 20 * agacha;\n  } else if (p < 0.42) {\n    const k = suave((p - 0.25) / 0.17);\n    agacha = 1 - k;\n    dy = -10 * k;\n    incl = -16 * k; // nariz para cima\n    tras = { x: lerp(4, -14, k), y: 52 }; // traseiras esticam empurrando o chão\n    noChaoTras = true;\n    noChaoFrente = false;\n    frente = { x: lerp(4, 22, k), y: lerp(32, 22, k) }; // dianteiras sobem e vão à frente\n    angTras = lerp(20, 60, k);\n    angFrente = lerp(45, 10, k);\n  } else if (p < 0.78) {\n    const w = (p - 0.42) / 0.36;\n    dy = -10 * (1 - w) - H * Math.sin(Math.PI * w);\n    incl = lerp(-16, 14, w);\n    noChaoTras = noChaoFrente = false;\n    tras = { x: lerp(-30, 4, suave(w)), y: lerp(34, 30, w) }; // traseiras: esticadas atrás → recolhem\n    frente = { x: lerp(26, 18, w), y: lerp(22, 40, w) }; // dianteiras se preparam para pousar\n    angTras = lerp(70, 10, w);\n    angFrente = lerp(10, 70, w);\n  } else if (p < 0.9) {\n    const q = suave((p - 0.78) / 0.12);\n    incl = lerp(14, 4, q);\n    agacha = 0.6 * q;\n    frente = { x: 16, y: 46 - 8 * agacha };\n    tras = { x: lerp(4, 6, q), y: lerp(30, 50, q) - 8 * agacha };\n    noChaoTras = q > 0.95;\n    angFrente = 60;\n    angTras = 10;\n  } else {\n    const r = suave((p - 0.9) / 0.1);\n    agacha = 0.6 * (1 - r);\n    incl = 4 * (1 - r);\n    frente = { x: lerp(16, 6, r), y: 46 - 8 * agacha };\n    tras = { x: lerp(6, -2, r), y: 50 - 8 * agacha };\n    angFrente = lerp(60, 45, r);\n    angTras = lerp(10, -6, r);\n  }\n\n  const centro = { x: 80, y: 52 };\n  const quadril = girar({ x: QUADRIL.x, y: QUADRIL.y + 12 * agacha + dy }, { x: centro.x, y: centro.y + dy }, incl);\n  const ombro = girar({ x: OMBRO.x, y: OMBRO.y + 12 * agacha + dy }, { x: centro.x, y: centro.y + dy }, incl);\n  const alvo = (base: Ponto, rel: Ponto, chao: boolean, extra: number): Ponto =>\n    chao ? { x: base.x + rel.x + extra, y: CHAO } : { x: base.x + rel.x + extra, y: base.y + rel.y };\n\n  return montar(\n    quadril,\n    ombro,\n    {\n      tp: alvo(quadril, tras, noChaoTras, 0),\n      tl: alvo({ x: quadril.x + 5, y: quadril.y - 1 }, tras, noChaoTras, -3),\n      fp: alvo(ombro, frente, noChaoFrente || p >= 0.78, 0),\n      fl: alvo({ x: ombro.x + 5, y: ombro.y - 1 }, frente, noChaoFrente || p >= 0.78, 3),\n    },\n    { tp: angTras, tl: angTras + 6, fp: angFrente, fl: angFrente - 6 },\n    {\n      cernelha: 2,\n      arco: p > 0.42 && p < 0.78 ? -3 : 3 * agacha,\n      cabeca: girar({ x: OMBRO.x + 24, y: 28 + 10 * agacha + dy }, { x: centro.x, y: centro.y + dy }, incl * 0.5),\n      giroCabeca: incl * 0.4,\n      raboBase: p > 0.42 && p < 0.78 ? -175 : -150,\n      raboCurva: p > 0.42 && p < 0.78 ? -4 : 14,\n      raboOndula: 3,\n      tempo: ent.tempo,\n    },\n  );\n}\n\n/** Mistura dois esqueletos (para trocar de pose sem \"teletransporte\"). */\nexport function misturar(a: Esqueleto, b: Esqueleto, t: number): Esqueleto {\n  const r: Esqueleto = {};\n  for (const k of Object.keys(b)) {\n    const pa = a[k] ?? b[k];\n    r[k] = { x: lerp(pa.x, b[k].x, t), y: lerp(pa.y, b[k].y, t) };\n  }\n  return r;\n}\n",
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
    "fonte": "import { Component, computed, input, signal } from '@angular/core';\nimport { NomePelagem, ajustarCor, ehCorEscura, montarPelagem, novoIdSvg } from './cores';\nimport { criarLoop } from './animacao';\nimport { Esqueleto, MARCHAS, ModoGato, Ponto, calcularEsqueleto, misturar, passadaPorTamanho } from './esqueleto-gato';\n\n/** Tipo de passada: `andar`, `trote` (pares diagonais) ou `galope` (corrida, com a coluna dobrando). */\nexport type Marcha = 'andar' | 'trote' | 'galope';\n/** Postura quando não está andando. */\nexport type PosePerfil = 'em-pe' | 'agachado' | 'saltando' | 'espreguicando';\n\n/**\n * Converte uma velocidade em pixels/segundo no multiplicador de passadas\n * (input `velocidade`), para as patas ficarem paradas no chão enquanto\n * o corpo passa por cima delas — sem \"patinar\".\n */\nexport function ritmoDasPatas(pxPorSegundo: number, tamanho: number, marcha: Marcha = 'andar'): number {\n  return Math.max(pxPorSegundo / (passadaPorTamanho(marcha) * tamanho), 0.2);\n}\n\n/** Escolhe a marcha natural para uma velocidade (px/s) e um tamanho de gato. */\nexport function marchaPara(pxPorSegundo: number, tamanho: number): Marcha {\n  const corposPorSegundo = pxPorSegundo / tamanho;\n  return corposPorSegundo < 1.3 ? 'andar' : corposPorSegundo < 2.6 ? 'trote' : 'galope';\n}\n\nconst f = (n: number) => n.toFixed(1);\nconst ponto = (p: Ponto) => `${f(p.x)} ${f(p.y)}`;\nconst linha = (...pts: Ponto[]) => 'M' + pts.map(ponto).join('L');\n\n/**\n * 🐈 Gatinho de PERFIL (olhando para a direita), desenhado em SVG e\n * animado por um ESQUELETO de verdade (veja `esqueleto-gato.ts`).\n *\n * - Cada perna tem 3 partes (coxa, canela e pé / braço, antebraço e mão)\n *   calculadas por cinemática inversa: as patas ficam PARADAS NO CHÃO\n *   enquanto apoiam o peso, e o corpo passa por cima delas.\n * - Andar em sequência lateral, trote em diagonal e galope com a coluna\n *   encolhendo e esticando.\n * - Ombros e quadril sobem e descem, as escápulas aparecem nas costas,\n *   a cabeça fica estável e o rabo ondula.\n * - Pulo completo: agacha, impulsiona, voa, pousa com as dianteiras e amortece.\n *\n * Uso:\n * ```html\n * <app-gato-perfil pelagem=\"frajola\" [andando]=\"true\" />\n * <app-gato-perfil pelagem=\"laranja\" marcha=\"galope\" [andando]=\"true\" />\n * <app-gato-perfil pelagem=\"preto\" [pulo]=\"progresso\" [alturaPulo]=\"60\" />\n * ```\n */\n@Component({\n  selector: 'app-gato-perfil',\n  template: `\n    <svg viewBox=\"0 0 160 104\" [attr.width]=\"tamanho()\" [attr.height]=\"tamanho() * 0.65\" aria-hidden=\"true\">\n      <defs>\n        <!-- Contorno: \"engorda\" a silhueta inteira e pinta por baixo (sem linhas internas) -->\n        <filter [attr.id]=\"idContorno\" filterUnits=\"userSpaceOnUse\" x=\"-60\" y=\"-120\" width=\"300\" height=\"240\">\n          <feMorphology in=\"SourceAlpha\" operator=\"dilate\" radius=\"1.4\" result=\"grosso\" />\n          <feFlood [attr.flood-color]=\"p().contorno\" />\n          <feComposite in2=\"grosso\" operator=\"in\" result=\"borda\" />\n          <feMerge><feMergeNode in=\"borda\" /><feMergeNode in=\"SourceGraphic\" /></feMerge>\n        </filter>\n        <clipPath [attr.id]=\"idCorpo\"><path [attr.d]=\"d().tronco\" /></clipPath>\n      </defs>\n\n      <g [attr.filter]=\"'url(#' + idContorno + ')'\">\n        <!-- RABO -->\n        <path [attr.d]=\"d().rabo\" [attr.stroke]=\"p().cor\" stroke-width=\"6.5\" />\n        @if (p().padrao === 'rajado') {\n          <path [attr.d]=\"d().rabo\" [attr.stroke]=\"p().detalhe\" stroke-width=\"6.5\" stroke-dasharray=\"3 5\" stroke-linecap=\"butt\" />\n        }\n\n        <!-- PATAS DO LADO DE LÁ (tom diferente, atrás do corpo) -->\n        <g [attr.stroke]=\"corLonge()\">\n          <path [attr.d]=\"d().tl.coxa\" stroke-width=\"14\" />\n          <path [attr.d]=\"d().tl.canela\" stroke-width=\"7.5\" />\n          <path [attr.d]=\"d().tl.pe\" [attr.stroke]=\"peLonge()\" stroke-width=\"6\" />\n          <path [attr.d]=\"d().fl.braco\" stroke-width=\"12\" />\n          <path [attr.d]=\"d().fl.antebraco\" stroke-width=\"7.5\" />\n          <path [attr.d]=\"d().fl.mao\" [attr.stroke]=\"peLonge()\" stroke-width=\"7\" />\n        </g>\n\n        <!-- TRONCO (o formato muda com quadril, ombros, escápulas e coluna) -->\n        <path class=\"cheio\" [attr.d]=\"d().tronco\" [attr.fill]=\"p().cor\" />\n        <g [attr.clip-path]=\"'url(#' + idCorpo + ')'\">\n          @if (p().padrao === 'rajado') {\n            <path [attr.d]=\"d().listras\" [attr.stroke]=\"p().detalhe\" stroke-width=\"4\" />\n          }\n          @if (p().padrao === 'frajola') {\n            <path class=\"cheio\" [attr.d]=\"d().peito\" [attr.fill]=\"p().detalhe\" />\n          }\n        </g>\n\n        <!-- PESCOÇO E CABEÇA -->\n        <path [attr.d]=\"d().pescoco\" [attr.stroke]=\"p().cor\" stroke-width=\"18\" />\n        @if (p().padrao === 'frajola') {\n          <path [attr.d]=\"d().babador\" [attr.stroke]=\"p().detalhe\" stroke-width=\"7\" />\n        }\n        <g [attr.transform]=\"d().cabeca\">\n          <polygon points=\"133,16 140,3 144,18\" [attr.fill]=\"corLonge()\" />\n          <ellipse cx=\"134\" cy=\"26\" rx=\"13\" ry=\"11.5\" [attr.fill]=\"p().cor\" />\n          <ellipse cx=\"145\" cy=\"30\" rx=\"7.5\" ry=\"5.8\" [attr.fill]=\"p().cor\" />\n          <polygon points=\"122,19 125,4 134,15\" [attr.fill]=\"p().cor\" />\n          <polygon points=\"125.5,15 126.5,8.5 131,14\" [attr.fill]=\"p().nariz\" opacity=\".55\" />\n          @if (p().padrao === 'rajado') {\n            <path d=\"M128 16 L130 22 M133 14 L134 20 M138 15 L137 20 M124 27 L131 28\" [attr.stroke]=\"p().detalhe\" stroke-width=\"2\" />\n          }\n          @if (p().padrao === 'frajola') {\n            <ellipse cx=\"146\" cy=\"32.5\" rx=\"6.5\" ry=\"4.2\" [attr.fill]=\"p().detalhe\" />\n          }\n          <g class=\"olho\">\n            <ellipse cx=\"141\" cy=\"23.5\" rx=\"3\" ry=\"3.2\" [attr.fill]=\"p().olhos\" />\n            <ellipse cx=\"141.8\" cy=\"23.5\" rx=\"1\" ry=\"2.7\" fill=\"#111\" />\n            <circle cx=\"142.6\" cy=\"22.3\" r=\".8\" fill=\"#fff\" />\n          </g>\n          <path class=\"cheio\" d=\"M151 27.6 L154 27.2 L153.2 30 Z\" [attr.fill]=\"p().nariz\" />\n          <path d=\"M153 30.2 Q151 33.3 147.5 32.7\" [attr.stroke]=\"p().contorno\" stroke-width=\".8\" />\n          <path d=\"M146 30 L160 27 M146 31.5 L160 32.5 M146 33 L158 37\" [attr.stroke]=\"corBigode()\" stroke-width=\".6\" />\n        </g>\n\n        <!-- PATAS DO LADO DE CÁ -->\n        <g [attr.stroke]=\"p().cor\">\n          <path [attr.d]=\"d().tp.coxa\" stroke-width=\"15\" />\n          @if (p().padrao === 'rajado') {\n            <path [attr.d]=\"d().tp.coxa\" [attr.stroke]=\"p().detalhe\" stroke-width=\"15\" stroke-dasharray=\"2.5 6\" stroke-linecap=\"butt\" opacity=\".55\" />\n          }\n          <path [attr.d]=\"d().tp.canela\" stroke-width=\"8\" />\n          <path [attr.d]=\"d().tp.pe\" [attr.stroke]=\"pePerto()\" stroke-width=\"6.5\" />\n          <path [attr.d]=\"d().fp.braco\" stroke-width=\"12.5\" />\n          <path [attr.d]=\"d().fp.antebraco\" stroke-width=\"8\" />\n          @if (p().padrao === 'rajado') {\n            <path [attr.d]=\"d().fp.antebraco\" [attr.stroke]=\"p().detalhe\" stroke-width=\"8\" stroke-dasharray=\"2 7\" stroke-linecap=\"butt\" opacity=\".55\" />\n          }\n          <path [attr.d]=\"d().fp.mao\" [attr.stroke]=\"pePerto()\" stroke-width=\"7.5\" />\n        </g>\n      </g>\n    </svg>\n  `,\n  styles: `\n    :host { display: inline-block; line-height: 0; }\n    svg { overflow: visible; }\n    path { stroke-linecap: round; stroke-linejoin: round; }\n    path:not(.cheio) { fill: none; }\n    path.cheio { stroke: none; }\n    .olho { transform-box: fill-box; transform-origin: center; animation: piscar 5s infinite; }\n    @keyframes piscar { 0%, 94%, 100% { transform: scaleY(1); } 97% { transform: scaleY(.1); } }\n  `,\n})\nexport class GatoPerfil {\n  /** Pelagem pronta: `preto`, `branco`, `frajola`, `rajado` ou `laranja`. */\n  readonly pelagem = input<NomePelagem>('laranja');\n  /** Cor do pelo personalizada (vazio = cor da pelagem escolhida). */\n  readonly cor = input('');\n  /** Cor das listras/manchas personalizada (vazio = da pelagem). */\n  readonly corDetalhe = input('');\n  /** Cor dos olhos personalizada (vazio = da pelagem). */\n  readonly corOlhos = input('');\n  /** Largura do desenho em pixels. A altura é 65% da largura. */\n  readonly tamanho = input(110);\n  /** Se `true`, o gato faz o ciclo de passos da `marcha`. */\n  readonly andando = input(false);\n  /** Tipo de passada: `andar`, `trote` ou `galope`. */\n  readonly marcha = input<Marcha>('andar');\n  /** Multiplicador da velocidade das passadas (use `ritmoDasPatas()` para casar com o deslocamento). */\n  readonly velocidade = input(1);\n  /** Postura quando parado: `em-pe`, `agachado`, `saltando` ou `espreguicando`. */\n  readonly pose = input<PosePerfil>('em-pe');\n  /** Progresso de um pulo, de 0 a 1 (agacha → impulso → voo → pouso). Negativo = sem pulo. */\n  readonly pulo = input(-1);\n  /** Altura do pulo em pixels. */\n  readonly alturaPulo = input(50);\n\n  protected readonly idContorno = novoIdSvg('contorno');\n  protected readonly idCorpo = novoIdSvg('corpo');\n\n  protected readonly p = computed(() => montarPelagem(this.pelagem(), this.cor(), this.corDetalhe(), this.corOlhos()));\n  /** Patas do lado de lá num tom diferente, para dar profundidade. */\n  protected readonly corLonge = computed(() => ajustarCor(this.p().cor, ehCorEscura(this.p().cor) ? 1.5 : 0.84));\n  /** \"Meias\" brancas no frajola. */\n  protected readonly pePerto = computed(() => (this.p().padrao === 'frajola' ? this.p().detalhe : this.p().cor));\n  protected readonly peLonge = computed(() => (this.p().padrao === 'frajola' ? ajustarCor(this.p().detalhe, 0.85) : this.corLonge()));\n  protected readonly corBigode = computed(() => (ehCorEscura(this.p().cor) ? '#d9d4e0' : this.p().contorno));\n\n  /** Esqueleto do quadro atual. */\n  private readonly esqueleto = signal<Esqueleto>(calcularEsqueleto({ modo: 'parado', fase: 0, tempo: 0, pulo: 0, alturaPulo: 0 }));\n\n  /** Transforma o esqueleto nos caminhos SVG do desenho. */\n  protected readonly d = computed(() => desenhar(this.esqueleto()));\n\n  constructor() {\n    let fase = Math.random(); // cada gato começa num ponto diferente do passo\n    let tempo = Math.random() * 10;\n    let modoAnterior: ModoGato | null = null;\n    let inicioMistura: Esqueleto | null = null;\n    let mistura = 1;\n\n    criarLoop((dt) => {\n      const modo = this.modoAtual();\n      tempo += dt;\n      if (modo === 'andar' || modo === 'trote' || modo === 'galope') {\n        fase += (dt * this.velocidade()) / MARCHAS[modo].ciclo;\n      }\n\n      // Trocou de modo? Mistura a pose antiga com a nova por ~0,2 s\n      if (modoAnterior !== null && modo !== modoAnterior) {\n        inicioMistura = this.esqueleto();\n        mistura = 0;\n      }\n      modoAnterior = modo;\n\n      const pulo = this.pulo() >= 0 ? this.pulo() : 0.55; // pose \"saltando\" = meio do voo\n      let novo = calcularEsqueleto({ modo, fase, tempo, pulo, alturaPulo: (this.alturaPulo() * 160) / this.tamanho() });\n      if (mistura < 1 && inicioMistura) {\n        mistura = Math.min(1, mistura + dt / 0.2);\n        novo = misturar(inicioMistura, novo, mistura * mistura * (3 - 2 * mistura));\n      }\n      this.esqueleto.set(novo);\n    });\n  }\n\n  /** Decide o modo do esqueleto a partir dos inputs. */\n  private modoAtual(): ModoGato {\n    if (this.pulo() >= 0 || this.pose() === 'saltando') return 'pulo';\n    if (this.pose() === 'agachado') return 'agachado';\n    if (this.pose() === 'espreguicando') return 'espreguicando';\n    return this.andando() ? this.marcha() : 'parado';\n  }\n}\n\n/** Gera todos os caminhos SVG a partir dos pontos do esqueleto. */\nfunction desenhar(e: Esqueleto) {\n  const Q = e['quadril'];\n  const O = e['ombro'];\n  const b = e['cernelha'].x; // escápula aparecendo nas costas\n  const a = e['arco'].x; // coluna (+ = afunda, - = arqueia)\n  const meioX = (Q.x + O.x) / 2;\n  const costasY = (Q.y + O.y) / 2 - 15 + a;\n  const barrigaY = Math.max(Q.y, O.y) + 12 + a * 0.4;\n\n  // Tronco: anca arredondada atrás, costas, escápula, peito e barriga\n  const tronco =\n    `M${f(Q.x - 5)} ${f(Q.y + 11)}` +\n    `C${f(Q.x - 17)} ${f(Q.y + 8)} ${f(Q.x - 17)} ${f(Q.y - 12)} ${f(Q.x - 4)} ${f(Q.y - 13)}` +\n    `C${f(Q.x + 12)} ${f(Q.y - 15 + a)} ${f(meioX)} ${f(costasY)} ${f(O.x - 9)} ${f(O.y - 15 + a * 0.3)}` +\n    `C${f(O.x - 4)} ${f(O.y - 17 - b)} ${f(O.x + 3)} ${f(O.y - 18 - b)} ${f(O.x + 9)} ${f(O.y - 14)}` +\n    `C${f(O.x + 18)} ${f(O.y - 8)} ${f(O.x + 20)} ${f(O.y + 6)} ${f(O.x + 12)} ${f(O.y + 11)}` +\n    `C${f(O.x + 2)} ${f(O.y + 14)} ${f(meioX + 12)} ${f(barrigaY)} ${f(meioX - 4)} ${f(barrigaY - 1)}` +\n    `C${f(Q.x + 18)} ${f(Q.y + 13)} ${f(Q.x + 6)} ${f(Q.y + 13)} ${f(Q.x - 5)} ${f(Q.y + 11)}Z`;\n\n  // Listras (rajado): faixas curvas das costas até o meio do flanco\n  let listras = '';\n  for (let i = 0; i < 6; i++) {\n    const x = Q.x + 2 + ((O.x - 10 - Q.x) * i) / 5;\n    const y = Q.y + ((O.y - Q.y) * i) / 5 - 18 + a;\n    listras += `M${f(x)} ${f(y)}q-3 9 1 17`;\n  }\n\n  // Peito e barriga brancos (frajola)\n  const peito =\n    `M${f(O.x + 22)} ${f(O.y - 8)}C${f(O.x + 8)} ${f(O.y - 2)} ${f(O.x + 2)} ${f(O.y + 6)} ${f(O.x - 6)} ${f(O.y + 16)}` +\n    `L${f(O.x + 24)} ${f(O.y + 20)}Z`;\n\n  const C = e['cabeca'];\n  const pescoco = linha({ x: O.x + 4, y: O.y - 9 }, { x: C.x - 9, y: C.y + 4 });\n  const babador = linha({ x: O.x + 12, y: O.y - 3 }, { x: C.x - 3, y: C.y + 7 });\n  // A cabeça é desenhada com centro em (134, 26): só movemos e giramos o grupo\n  const cabeca = `translate(${f(C.x - 134)} ${f(C.y - 26)}) rotate(${f(e['giroCabeca'].x)} 128 30)`;\n\n  const [c0, c1, c2, c3] = [e['cauda0'], e['cauda1'], e['cauda2'], e['cauda3']];\n  const rabo = `M${ponto(c0)}C${ponto(c1)} ${ponto(c2)} ${ponto(c3)}`;\n\n  const traseira = (pre: string) => {\n    const pata = e[pre + 'Pata'];\n    return {\n      coxa: linha(e[pre + 'Quadril'], e[pre + 'Joelho']),\n      canela: linha(e[pre + 'Joelho'], e[pre + 'Jarrete']),\n      pe: linha(e[pre + 'Jarrete'], pata, { x: pata.x + 3, y: pata.y }), // pé + dedinhos\n    };\n  };\n  const dianteira = (pre: string) => {\n    const ombro = e[pre + 'Ombro'];\n    return {\n      // escápula (acima do ombro) + braço até o cotovelo\n      braco: linha({ x: ombro.x - 5, y: ombro.y - 13 }, ombro, e[pre + 'Cotovelo']),\n      antebraco: linha(e[pre + 'Cotovelo'], e[pre + 'Punho']),\n      mao: linha(e[pre + 'Punho'], e[pre + 'Dedos']),\n    };\n  };\n\n  return { tronco, listras, peito, pescoco, babador, cabeca, rabo, tp: traseira('tp'), tl: traseira('tl'), fp: dianteira('fp'), fl: dianteira('fl') };\n}\n",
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
        "padrao": "110",
        "descricao": "Largura do desenho em pixels. A altura é 65% da largura."
      },
      {
        "nome": "andando",
        "tipo": "boolean",
        "padrao": "false",
        "descricao": "Se `true`, o gato faz o ciclo de passos da `marcha`."
      },
      {
        "nome": "marcha",
        "tipo": "'andar' | 'trote' | 'galope'",
        "padrao": "'andar'",
        "descricao": "Tipo de passada: `andar`, `trote` ou `galope`."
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
  }
};
