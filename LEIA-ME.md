# TeteShop (MVP ligado ao Supabase)
Base de dados: projeto Supabase "teteshop" (yrrcovygplprydwwhqkk).

## Publicar (Cloudflare Pages)
1. dash.cloudflare.com > Workers & Pages > Create > Pages > Upload assets.
2. Dê um nome ao projeto (ex.: teteshop), envie este .zip (ou a pasta extraída) e clique Deploy.
3. Abra o link no Chrome (não dentro de outra app) > menu > "Instalar app".

## Equipa e clientes
- Clientes: só veem a loja, o carrinho e os seus pedidos. Não veem o painel.
- Painel da equipa: Perfil > Área da equipa > entrar com email e palavra-passe. Depois aparece o separador "Painel".
- Administrador: pedidos, pagamentos, produtos, fotos, preços, stock e dados da loja.
- Atendente: só pedidos (estado, estafeta, cancelar) e confirmar pagamentos.
- Nova conta: Supabase > Authentication > Users > Add user, depois definir o papel na tabela "admins" (admin ou atendente).

## Localização da entrega
- Painel > pedido > "Gerar link do estafeta": envia-se o link ao estafeta (WhatsApp). Sem conta nem instalação.
- O estafeta abre o link, toca "Iniciar entrega" (o pedido passa a "A caminho") e a posição é partilhada com o cliente num mapa. "Marcar como entregue" termina e apaga a posição.
- O cliente pode partilhar a localização de entrega no checkout; é apagada quando o pedido termina.
- Só funciona com a página do estafeta aberta e o ecrã ligado (limite dos navegadores). Mapa: OpenStreetMap + Leaflet (cdnjs).

## Opções de produto (tamanho, cor, modelo)
Painel > Produtos > lápis: até 3 opções por produto (ex.: Tamanho, Cor), com "Modelo pronto" para Roupa, Calçado e Capa de telemóvel. Cada combinação tem stock próprio e, se quiser, preço próprio. Fotos por opção (ex.: uma por cor). Produtos sem opções funcionam como antes. Fotos novas ficam no armazenamento do Supabase (bucket "fotos").

## Pagamento manual (M-Pesa / e-Mola)
O cliente transfere para o número da loja e indica o nome e o número usados. A equipa confere no telemóvel e marca "Pagamento verificado" no pedido.

## Entrega
Painel > Dados da loja: taxa de entrega e "entrega grátis a partir de". Cada produto pode ter "Entrega grátis"; um pedido com um produto assim fica sem taxa.

## Contas de clientes
Número de WhatsApp + PIN de 4 a 6 números, sem email. Sem conta também se compra. O número é o contacto da loja (WhatsApp, chamada ou SMS), com preferência de canal e consentimento para promoções. Alterar o número exige confirmação com o PIN. Bloqueio de 30 minutos após 5 PINs errados; a equipa repõe o PIN em Painel > Clientes. A equipa vê "Contactos para promoções" no Painel.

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
