# TeteShop (MVP ligado ao Supabase)
Base de dados: projeto Supabase "teteshop" (yrrcovygplprydwwhqkk).

## Publicar (Cloudflare Pages)
1. dash.cloudflare.com > Workers & Pages > Create > Pages > Upload assets.
2. Dê um nome ao projeto (ex.: teteshop), envie este .zip (ou a pasta extraída) e clique Deploy.
3. Abra o link no Chrome (não dentro de outra app) > menu > "Instalar app".

## Equipa e clientes
- Clientes: só veem a loja, o carrinho e os seus pedidos. Não veem o painel.
- Painel da equipa: abrir o endereço da loja seguido de /#painel (guardar nos favoritos) e entrar com email e palavra-passe.
- Administrador: pedidos, pagamentos, produtos, fotos, preços, stock e dados da loja.
- Atendente: só pedidos (estado, estafeta, cancelar) e confirmar pagamentos.
- Nova conta: Supabase > Authentication > Users > Add user, depois definir o papel na tabela "admins" (admin ou atendente).

## Pagamento manual (M-Pesa / e-Mola)
O cliente transfere para o número da loja e indica o nome e o número usados. A equipa confere no telemóvel e marca "Pagamento verificado" no pedido.

## Limites do MVP
- M-Pesa/e-Mola: a loja liga ao cliente; não há cobrança automática.
- Os clientes veem os seus pedidos só no telemóvel onde os fizeram.
- Entrega grátis, como no mockup: confirmar antes de lançar.
- Fotos e preços são de exemplo. Projetos Supabase gratuitos pausam após cerca de 1 semana sem uso.
