# Blá Blá Blá Tradutor — versão 3.0


**Usar online:** https://brunochavante.github.io/blabla-tradutor/  
**Usar offline:** baixe `blabla-tradutor-v3.html` e abra no navegador, sem internet.

Aplicativo de Bruno Eugênio Teixeira dos Santos Chavante para se comunicar com consumidores estrangeiros no atendimento: português, inglês e espanhol, falando, escrevendo ou tocando numa frase pronta.

Arquivo único: `blabla-tradutor-v3.html`. Sem custo, sem chave de API e sem biblioteca externa: basta abrir o HTML no navegador.

## O problema e o diferencial

Tradutor genérico traduz qualquer coisa, mas não conhece o atendimento: na hora de pedir o documento, explicar a fatura ou registrar falta de energia, o atendente digita tudo do zero, depende de internet e vira o celular para o cliente ler uma letrinha. Este aplicativo foi desenhado para esse momento:

- **Frases prontas do atendimento** — 24 frases de chegada, documentos e conta, fatura e pagamento, falta de energia, conversa e encerramento, já traduzidas para inglês e espanhol dentro do aplicativo. Um toque traduz e fala. **Funcionam sem internet**, porque não dependem de serviço nenhum.
- **Conversa frente a frente** — a tela se divide: a metade de cima gira 180° para o cliente ler e falar no idioma dele; a de baixo fica com o atendente em português. Cada lado tem microfone próprio e a tradução aparece e é falada para o outro lado.
- **Tela grande** — a tradução gigante, em tela cheia, para mostrar valores, datas e orientações sem entregar o aparelho, com ouvir e repetir devagar.
- **Voz escolhida a dedo** — o aplicativo pontua as vozes do aparelho (idioma exato, vozes naturais/neurais primeiro), marca a recomendada, lembra a escolha por idioma e tem velocidade ajustável e **repetir devagar** (0,65×).
- **Histórico da conversa no aparelho** — retoma o que já foi dito se a tela fechar; pode desligar a gravação ou apagar tudo ao fim do atendimento.

Nenhuma frase pronta promete prazo, valor ou regra interna: são frases de comunicação, não de procedimento. Confira traduções importantes antes de usar — qualidade de tradução automática não é garantida.

## Como usar

1. Escolha **Inglês** ou **Espanhol** e a direção com o botão ⇄.
2. **Frase pronta:** toque na categoria e na frase; ela é traduzida e falada na hora, mesmo offline.
3. **Texto livre:** escreva ou toque em **Falar**; **Traduzir** mostra, fala (se a opção estiver ligada) e guarda no histórico. Ctrl+Enter traduz.
4. **Frente a frente:** toque no botão, vire o aparelho sobre a mesa; o cliente fala no lado dele, você fala ou escreve no seu.
5. **Tela grande:** depois de traduzir, toque em **Mostrar em tela grande** e vire a tela para o cliente.
6. **Voz:** em “Voz da tradução”, troque a voz se quiser, ajuste velocidade/tom; a escolha fica salva por idioma.

## O que mudou na 3.0

- Frases prontas do atendimento (24, 6 categorias) com tradução embutida e uso offline.
- Modo conversa frente a frente com metade invertida para o cliente e microfone dos dois lados.
- Tela grande em tela cheia para mostrar a tradução ao cliente.
- Escolha automática da melhor voz do aparelho, com recomendada marcada e preferência salva por idioma; repetir devagar mais lento (0,65×).
- Histórico local da conversa (até 30 itens), com restaurar, apagar e opção de não guardar.
- Aviso de sem internet sem travar: texto livre pausa com explicação, frases prontas seguem funcionando; erro de limite da API também orienta para as frases.
- Preferências (idioma, velocidade, tom, falar automaticamente) salvas no aparelho.
- Ícones de emoji trocados por texto/SVG; acessibilidade mantida (foco visível, `aria-live`, alvos de 48px, movimento reduzido).
- Preservado da 2.0: inglês/espanhol ↔ português, microfone com reconhecimento do navegador, tradução livre gratuita MyMemory sem chave, divisão de texto longo, copiar, diagnóstico e painel do autor.

## Privacidade e limites do serviço gratuito

- **Texto livre é enviado ao MyMemory** (`api.mymemory.translated.net`), serviço gratuito de tradução sem chave. Não envie dados sigilosos do cliente. O plano gratuito tem limite diário de uso por rede/IP; ao atingir, o aplicativo avisa e as frases prontas continuam funcionando.
- **Frases prontas não saem do aparelho** e não consomem limite nenhum.
- **Microfone:** o reconhecimento de voz é do navegador e pode enviar áudio a serviços dele; em arquivo local (`file://`) costuma ser bloqueado — abra por link HTTPS para falar. Escrever e frases prontas funcionam em qualquer abertura.
- **Voz:** depende das vozes instaladas no aparelho; sem voz do idioma, o aplicativo avisa em vez de falar com sotaque errado em silêncio.
- **Histórico e preferências** ficam no `localStorage` deste aparelho/navegador, sem conta e sem envio a servidor. Apague o histórico ao terminar se o aparelho for compartilhado.
- Tradução automática pode errar contexto, número e negação: para valor, data e compromisso, mostre na tela grande e confirme com o cliente.

## Critérios de aceitação

- CA-01: frase pronta traduz e fala com um toque, sem internet e sem consumir a API.
- CA-02: frente a frente mostra a metade do cliente invertida, com microfone e tradução nos dois sentidos.
- CA-03: tela grande exibe a tradução gigante com ouvir/devagar/fechar (Esc fecha).
- CA-04: a melhor voz do idioma é pré-selecionada e marcada como recomendada; escolha manual é lembrada por idioma.
- CA-05: repetir devagar fala mais lento que o normal; velocidade é ajustável.
- CA-06: histórico guarda, restaura e apaga; desligar a gravação impede novos itens.
- CA-07: sem internet ou com limite da API, a mensagem explica e orienta para as frases prontas, sem travar a tela.
- CA-08: texto livre longo é dividido dentro do limite da API; copiar continua funcionando.

## Testes executados

```bash
node testes/blabla.test.js
```

- Núcleo puro extraído do HTML: 24 frases completas nos três idiomas, sem duplicata e sem promessa de prazo/custo inventada; categorias do atendimento presentes.
- Divisão para a API respeita 480 bytes por bloco com texto longo e acentos; vazio não gera bloco.
- Pontuação de voz: voz natural do idioma exato vence, idioma errado é excluído, idioma exato pontua mais que variante regional.
- Segmentação de fala em frases e trechos curtos.
- Interface estática: versão/autoria, sem CDN, MyMemory preservada, frase pronta sem chamada de rede, elementos dos modos novos, metade invertida, histórico local, privacidade declarada, sem promessa de qualidade, sintaxe de todos os scripts.
- **Resultado: passou.** Arquivo original conferido por hash e não alterado.

Não executado: teste em navegador real com microfone, vozes instaladas e chamada real ao MyMemory (ambiente sem navegador/microfone). A qualidade das vozes e do reconhecimento depende do aparelho de Bruno e da equipe; validar com um atendimento simulado em inglês e espanhol antes de confiar no fluxo frente a frente.

## Arquivos

- `blabla-tradutor-v3.html` — aplicativo completo em arquivo único.
- `README.md` — este guia.
- `testes/blabla.test.js` — testes automatizados locais (Node, sem rede).
