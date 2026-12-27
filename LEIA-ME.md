# TeteShop (MVP ligado ao Supabase)
Base de dados: projeto Supabase "teteshop" (yrrcovygplprydwwhqkk).

## Publicar (Cloudflare Pages)
1. dash.cloudflare.com > Workers & Pages > Create > Pages > Upload assets.
2. Dê um nome ao projeto (ex.: teteshop), envie este .zip (ou a pasta extraída) e clique Deploy.
3. Abra o link no Chrome (não dentro de outra app) > menu > "Instalar app".

## Equipa e clientes
- Clientes: só veem a loja, o carrinho e os seus pedidos. Não veem o painel.
- Painel da equipa: abrir o endereço da loja seguido de /#equipa (guardar nos favoritos) e entrar com email e palavra-passe. Não há ligação visível para os clientes. Depois de entrar, aparece o separador "Painel".
- Administrador: pedidos, pagamentos, produtos, fotos, preços, stock e dados da loja.
- Atendente: só pedidos (estado, estafeta, cancelar) e confirmar pagamentos.
- Nova conta: Supabase > Authentication > Users > Add user, depois definir o papel na tabela "admins" (admin ou atendente).

## Localização da entrega
- Painel > pedido > "Gerar link do estafeta": envia-se o link ao estafeta (WhatsApp). Sem conta nem instalação.
- O estafeta abre o link, toca "Iniciar entrega" (o pedido passa a "A caminho") e a posição é partilhada com o cliente num mapa. "Marcar como entregue" termina e apaga a posição.
- O cliente pode partilhar a localização de entrega no checkout; é apagada quando o pedido termina.
- Só funciona com a página do estafeta aberta e o ecrã ligado (limite dos navegadores). Mapa: OpenStreetMap + Leaflet (cdnjs).

## Desenho e contexto de Moçambique
- Cores da marca: verde #08733B e laranja #F47B13, fundo branco.
- Página inicial: pesquisa, cartão de entrega ("Saiba mais"), categorias com contagem e destaques. Cada cartão tem foto grande, nome, descrição curta, preço, etiqueta "Entrega grátis", coração de favoritos e botão "Adicionar".
- Pagamento por M-Pesa, e-Mola, mKesh ou na entrega. As carteiras só aparecem se o administrador preencheu o número em Painel > Dados da loja.
- "Entrega, pagamento e trocas" (página Saiba mais): taxa, entrega grátis a partir de X, carteiras, texto de trocas e botão de WhatsApp. Os textos de prazo e de trocas são escritos pelo administrador.
- Para poupar dados móveis: imagens carregadas só quando aparecem, vídeo só ao tocar em reproduzir, e as fotos ficam guardadas no telemóvel depois da primeira vez.

## Descrições de produtos (colar de uma IA)
A descrição reconhece o texto colado: títulos (# ou ##), **negrito**, *itálico*, listas com "-", "*" ou "•", listas numeradas, linhas "---" e parágrafos. Ao colar texto copiado de uma página ou de um documento (por exemplo, da IA, do Word ou do Google Docs), a negrito, as listas e os títulos são convertidos automaticamente. Em Painel > produto > lápis aparece a pré-visualização ("Como o cliente vai ver") e o botão "Copiar pedido para a IA", que copia um pedido pronto para colar na IA. HTML escrito na descrição é mostrado como texto (não é executado).

## Avaliações (desligadas por defeito)
Painel > Dados da loja > lápis > "Mostrar estrelas e avaliações na loja". Desligado, nada aparece e ninguém pode avaliar. Ligado: estrelas e média nos cartões, avaliações na página do produto e, depois da entrega, o cliente avalia cada produto do pedido (1 a 5 estrelas e comentário opcional). Só quem recebeu o produto pode avaliar, uma vez por produto e por pedido; a loja mostra o primeiro nome e a inicial. O administrador esconde ou apaga avaliações em Painel > Avaliações.

## Fotos, vídeo, pesquisa e sugestões
- Cada produto aceita até 5 fotos (a primeira é a principal) e 1 vídeo (máx. 30 s e 10 MB). As fotos são reduzidas para 800 px (JPEG) ao enviar; o vídeo só descarrega quando o cliente toca em reproduzir. Ficam no Supabase (buckets "fotos" e "videos").
- Painel > Produtos > lápis > "Fotos e vídeo".
- A página inicial tem a pesquisa no topo e mostra produtos sugeridos por baixo de cada produto e no carrinho (mesma categoria primeiro, depois os destaques; nunca os esgotados nem os que já estão no carrinho).

## Opções de produto (tamanho, cor, modelo)
Painel > Produtos > lápis: até 3 opções por produto (ex.: Tamanho, Cor), com "Modelo pronto" para Roupa, Calçado e Capa de telemóvel. Cada combinação tem stock próprio e, se quiser, preço próprio. Fotos por opção (ex.: uma por cor). Produtos sem opções funcionam como antes. Fotos novas ficam no armazenamento do Supabase (bucket "fotos").

## Pagamento manual (M-Pesa / e-Mola)
O cliente transfere para o número da loja e indica o nome e o número usados. A equipa confere no telemóvel e marca "Pagamento verificado" no pedido.

## Entrega
Painel > Dados da loja: taxa de entrega e "entrega grátis a partir de". Cada produto pode ter "Entrega grátis"; um pedido com um produto assim fica sem taxa.

## Contas de clientes
Opcionais e discretas: o Perfil de quem não tem conta só mostra "Criar conta" e "Já tenho conta. Entrar". Criar conta pede nome, WhatsApp e PIN (4 a 6 números), sem email. Com conta, o Perfil tem 4 linhas: Meus pedidos, Os meus dados, Partilhar a loja e Sair da conta. "Os meus dados" mostra tudo só para ver, com Editar e "Alterar número de WhatsApp" (pede o PIN). Bloqueio de 30 minutos após 5 PINs errados; a equipa repõe o PIN no Painel > Clientes.

## Pagamento manual (M-Pesa / e-Mola)
O cliente transfere para o número da loja e indica o nome e o número usados. A equipa confere no telemóvel e marca "Pagamento verificado" no pedido.

## Entrega
Painel > Dados da loja: taxa de entrega e "entrega grátis a partir de". Cada produto pode ter "Entrega grátis"; um pedido com um produto assim fica sem taxa.

## Contas de clientes (opcionais)
Telefone + PIN de 4 a 6 números, sem email. Sem conta também se compra. Bloqueio de 30 minutos após 5 PINs errados; a equipa repõe o PIN no Painel > Clientes.

## Limites do MVP
- M-Pesa/e-Mola: a loja liga ao cliente; não há cobrança automática.
- Sem conta, o cliente vê os pedidos só no telemóvel onde os fez.
- Fotos e preços são de exemplo. Projetos Supabase gratuitos pausam após cerca de 1 semana sem uso.
