# Landing de carros com entrada: pacote para publicar (24/11/2026)

> **Aprovado pelo Ítalo em 24/11/2026** ("ok, avance com todos os testes avançados e prepare tudo para o Markos"). Antes de publicar, confirme com ele onde a página fica (seção 1) e faça o envio de teste (seção 6).

Markos, esta é uma landing nova para donos e gestores de loja de carros. Quem abre o link responde primeiro **3 telas obrigatórias** (cargo; nome e WhatsApp; carros vendidos por mês) e só então vê a página, que é curta: confirmação, como a R3 trabalha e a prova. A entrada é uma tela fixa, no celular e no computador: só a promessa ("Mais compradores no seu pátio."), a pergunta e as respostas, no centro, sem rolar e sem foto (pedido do Ítalo em 24/11). É o mesmo servidor, o mesmo `config.js`, o mesmo Supabase e o mesmo ZappZen da página que está no ar hoje (a de 22/11 com o seu envio ao ZappZen). Eu copiei o seu envio do ZappZen da página no ar, sem mudar o endereço: só os campos mudaram.

## 1. Onde publicar (confirme com o Ítalo)
- **Sugestão:** como página nova, numa pasta própria (por exemplo `r3companny.com.br/entrada/`), com a pasta `assets/` e a `politica.html` deste pacote dentro dela. Assim a página no ar continua igual e dá para comparar as duas no tráfego.
- Se o Ítalo preferir trocar a página principal, o `index.html` deste pacote substitui o da raiz. A `politica.html` deste pacote lista os campos desta entrada; a da raiz lista os da página de 22/11.
- Os caminhos são todos relativos (`assets/...`, `politica.html`, `config.js`): o `config.js` precisa estar na mesma pasta do `index.html` (ou mude o `src` para `/config.js`).

## 2. O pacote
- `index.html`: a página inteira (estilo e script dentro do arquivo).
- `politica.html`: a política da página no ar, com a frase "O que você informa" trocada pelos campos desta entrada e a data de 24/11/2026. Se a política passou pelo advogado, vale mostrar a ele a frase nova.
- `assets/`: só o que as duas páginas usam (fontes `.woff`, logos, os 4 prints com nomes borrados, `og-r3.jpg`). A foto do Jonas e os rostos da equipe saíram da entrada e não vão no pacote.
- Nada de chave no pacote: tudo vem do `config.js` do servidor.

## 3. O que vai para o banco e para o ZappZen
O envio é o mesmo da página no ar: `rpc/salvar_lead` com `{ dados: {...} }` no Supabase e, se `ZAPPZEN_DOMINIO` e `ZAPPZEN_CHAVE` estiverem no `config.js`, o ZappZen.

| Chave no Supabase | Exemplo | No ZappZen | Novidade? |
|---|---|---|---|
| `cargo` | "Dono ou sócio", "Gerente", "Vendedor", "Marketing" ou "Outro" | `Cargo` | as opções mudaram |
| `nome` | "Carlos Almeida" | `nome` | |
| `whatsapp` | "(98) 99999-0000" | `whatsapp` | sempre com DDD; celular digitado sem o 9 chega com o 9 |
| `vendas_mes` | "Até 5", "6 a 15", "16 a 30" ou "Mais de 30" | `Carros vendidos por mês` | é a chave da v5 |
| `lead_id`, `status` ("parcial" ou "completo"), `etapa` (2 ou 3), `utm_*` | | `Id do lead`, `Status do formulário`, UTM | |
| `origem` | "landing-carros-entrada" | `Origem` | nova origem |
| | | `Versão da página`: "lp-carros-entrada", `Id do visitante` | |

- **Confira no banco** se `vendas_mes` é aceito pelo `salvar_lead` e se alguma coluna da página atual (`concessionaria`, `cidade`, `leads_mes`, `vendedores`) é obrigatória: esta entrada não pergunta essas quatro. Sem o nome da loja, o especialista pergunta na primeira conversa.
- **ZappZen:** `nome` e `whatsapp` ele reconhece sozinho (como na página no ar). A entrada não pede e-mail (o Ítalo tirou em 24/11).

### Envio parcial (mesmo desenho da página no ar)
- Tela 1 (cargo): nada é enviado.
- Tela 2 (nome e WhatsApp): sai um lead **parcial** (etapa 2).
- Tela 3 (carros por mês): o toque na faixa conclui e sai o **completo** (etapa 3), com o mesmo `lead_id`.
- Se a pessoa usar "Número errado? Corrigir" na página, sai de novo o completo com o mesmo `lead_id` e o número novo.
- Se o ZappZen criar um contato por envio, ponha `ZAPPZEN_PARCIAL: false` no `config.js`: só chega o completo (e quem parar na tela 3 deixa de chegar ao ZappZen, mas continua no Supabase). Combine com o Ítalo.

## 4. Medição
- Eventos em `eventos`: `page_view`, `form_open` (a entrada aparece), `form_error` (com o campo), `form_step_complete` (com a etapa), `form_submit` e `whatsapp_click`.
- No Pixel da Meta, `form_submit` vira `Lead` (uma vez por pessoa) e `whatsapp_click` vira `Contact`.
- Os botões de WhatsApp abrem `wa.me/5598983465750` com a mensagem "Olá! Quero conhecer a R3 para minha loja."

## 5. Comportamentos da página
- **A entrada não rola.** Enquanto a pessoa responde, a página trava na altura da tela (`html:not(.pronto)` com `overflow:hidden` e `100dvh`); o rodapé e as placas só aparecem na página de depois. Se um dia a tela for baixa demais (celular deitado, teclado aberto num app que encolhe a tela), some o título e, em último caso, rola só o cartão por dentro: a página continua parada.
- Para voltar, a seta no canto do cartão. Um toque numa opção já marcada também avança.
- Com o teclado do celular aberto (o Safari não encolhe a página), a classe `teclado` no `<html>` tira o título e sobe o cartão. Ela vem do `visualViewport`; o zoom de pinça não conta.
- **Toque duplo:** por 0,3 s depois de cada troca de tela, um toque numa opção é ignorado, e por 0,45 s depois que a página aparece nenhum toque vale. Assim, o segundo toque de um dedo nervoso não marca a resposta errada nem abre o WhatsApp sem querer.
- Se o banco, o ZappZen ou a internet falharem, a pessoa termina a entrada e vê a página do mesmo jeito; o envio falho só vai para o console.
- Quem já respondeu neste aparelho (marca `r3_lead_enviado`, a mesma da página no ar) vai direto para a página, sem responder de novo e sem novo `form_open`.
- `?refazer` mostra a entrada de novo (para testar). `?semmodal` mostra a página direto, sem a entrada (para prints e prévias).
- `DEMO_VIDEO_URL` (no fim do arquivo): se um dia houver vídeo, ponha o link e ele aparece na página. Vazio, nada aparece.
- `FORM_ENDPOINT`: webhook extra opcional, como na página no ar.

## 6. Travas antes de publicar
1. Onde a página fica: confirmar com o Ítalo (seção 1).
2. Banco: `vendas_mes` aceito; nenhuma coluna obrigatória faltando (seção 3).
3. **Envio de teste** num link de prévia da Vercel: parar na tela 3 e ver o parcial; ir até o fim e ver o completo sem duplicar; conferir no ZappZen, no Supabase e na tabela `eventos`.
4. Mandar o link num WhatsApp e ver se a prévia (`og-r3.jpg`) aparece.
5. Abrir o link de prévia num iPhone (Safari) e dentro do Instagram: responder as 3 telas, tocar no campo do nome e conferir que nada rola nem some atrás do teclado.

## 7. O que já foi testado (24/11/2026)
O zip passou por **172 conferências automáticas**. O script é `pecas/landing/Landing_R3_Entrada/test/tudo.mjs`, no projeto da R3, e roda direto no zip.
- A página roda num servidor HTTP de teste.
- Um `config.js` de teste aponta o Supabase e o ZappZen para um banco falso.
- Cada lead, cada evento e cada envio ao ZappZen é conferido.

1. **Código:**
   - nenhuma tag sem fechar e nenhum id repetido;
   - nenhum link quebrado e nenhum arquivo faltando;
   - fontes `.woff`;
   - rodapé com o CNPJ;
   - o envio ao ZappZen é o da página no ar;
   - nenhuma chave escrita na página.
2. **Textos e regras:**
   - "1 de 3" na tela e 3 telas de verdade, sem e-mail;
   - sem a pergunta do @ da loja;
   - nome e WhatsApp na mesma tela;
   - opções de cargo e faixas de vendas certas;
   - "+25 clientes atendidos" e "4 anos" em itens separados;
   - sem "diagnóstico gratuito", "R3auto", "pátio cheio" nem promessa de venda.
3. **Desempenho num celular com 4G lento simulado** (mediana de 3 cargas):
   - LCP de 0,62 s;
   - CLS de 0;
   - primeira carga de 160 KB.
4. **Telas de 320 a 1920 px, na entrada e na página:**
   - nenhuma rolagem lateral e nada cortado;
   - todo toque com 44 px ou mais;
   - **a entrada não rola** nas 3 telas, também com mensagem de erro, nos tamanhos de tela visível de verdade: Safari do iPhone (390 × 664), iPhone SE (375 × 548), Android (360 × 640, 412 × 780), tablet e notebook (1280 × 600, 1366 × 657, 1920 × 969).
5. **Entrada:**
   - erro em escolha vazia, nome vazio, WhatsApp curto ou sem o 9;
   - um toque na opção avança, até na que já estava marcada (quem volta não precisa trocar); pelo teclado, as setas só marcam e o Enter confirma;
   - máscara do WhatsApp com 10 ou 11 dígitos: o celular sem o 9 ("98 8346-5750") chega como "(98) 98346-5750"; +55 e 0 na frente saem; fixo fica igual; sem DDD é recusado;
   - lead parcial na tela 2 com cargo, nome, WhatsApp e UTM;
   - completo na tela 3 com os 4 campos e o mesmo `lead_id`;
   - ZappZen recebe o parcial e o completo com os nomes legíveis;
   - "Corrigir" reenvia o completo com o número novo e o mesmo `lead_id`, sem novo `Lead` no Pixel;
   - quem volta vai direto para a página, sem novo `form_open`;
   - `?refazer` mostra a entrada de novo.
6. **WhatsApp:** os botões abrem o número e a mensagem certos, e geram os eventos `whatsapp_click` e `Contact`.
7. **Acessibilidade:**
   - um h1 por estado e títulos em ordem;
   - rótulos e grupos de opções com legenda;
   - erro ligado ao campo;
   - contraste AA;
   - foco visível pelo Tab;
   - zoom liberado;
   - nada se mexe com "reduzir movimento".
8. **Política:** abre com as fontes e lista os 4 campos (sem e-mail).
9. **Régua de leitura da página depois da entrada:** índice 109 no celular e 84 no computador, 5 telas, 1,1 min de leitura.
10. **Zip:** só os arquivos que as duas páginas usam, sem `config.js`.
11. **Testes avançados** (falhas e casos de borda):
   - banco e ZappZen fora do ar: a pessoa termina e vê a página com o nome dela, sem erro de script;
   - sem o `config.js`: a entrada funciona e nada é enviado;
   - internet cai no último toque: a página abre mesmo assim;
   - dois toques seguidos no cargo, no Continuar e na última faixa: nada marcado sem querer, um lead completo, um `Lead` no Pixel e nenhum clique no WhatsApp sem querer;
   - recarregar no meio: a entrada volta para a tela 1 e nada é dado como concluído;
   - teclado do iPhone aberto (simulado com 330 px visíveis): o aviso, o nome e o WhatsApp ficam à vista;
   - celular deitado (844 × 390) e letra grande (zoom de 130%): a página não rola e o campo focado aparece.

O que **não** foi testado: o banco de verdade, o ZappZen de verdade, o Safari de um iPhone de verdade e o navegador do Instagram (o motor dos testes é o do Edge/Chrome). Por isso as travas 3 e 5 da seção 6 são obrigatórias.
