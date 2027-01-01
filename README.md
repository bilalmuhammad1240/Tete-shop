# TeteShop

Loja online de acessórios, roupa, calçado e telemóveis com entrega por mota em Tete (Moçambique).
App web instalável (PWA), pensada para telemóveis e para poupar dados móveis.

- **Loja:** catálogo, pesquisa, carrinho, compra em 4 passos (Carrinho, Entrega, Pagamento, Confirmar), acompanhamento do pedido e localização do estafeta.
- **Painel da equipa:** pedidos, pagamentos, produtos, categorias, stock, fotos e vídeo, dados da loja e avaliações.
- **Tecnologia:** HTML, CSS e JavaScript num único ficheiro (`index.html`), Supabase (base de dados, armazenamento e autenticação) e Cloudflare Pages (alojamento).

## Ficheiros
| Ficheiro | Para que serve |
|---|---|
| `index.html` | Toda a aplicação |
| `manifest.json` | Instalação no telemóvel (nome, ícones, cores) |
| `sw.js` | Funcionamento com ligação fraca e guarda as fotos no telemóvel |
| `img/` | Logótipo, ícones e fotos de exemplo |

## Publicar (Cloudflare Pages)
1. Em dash.cloudflare.com, abra **Workers & Pages > Create > Pages**.
2. Ligue este repositório do GitHub (sem comando de build; pasta de saída: raiz) ou envie a pasta com **Upload assets**.
3. Abra o link no Chrome (não dentro de outra app) e escolha **Instalar app**.

Cada vez que o repositório muda, o Cloudflare publica de novo. Depois de publicar, recarregue a loja duas vezes para ver a versão nova.

## Equipa
- **Administrador** (email e palavra-passe): tudo (pedidos, pagamentos, produtos, categorias, preços, stock, dados da loja, avaliações, atendentes). Entra pelo endereço da loja seguido de `/#equipa`, sem ligação visível para os clientes.
- **Atendentes** (número de conta): pedidos, estafeta, cancelar e confirmar pagamentos. O administrador adiciona o número em Painel > Atendentes; se a pessoa ainda não tem conta, recebe um PIN provisório de 6 números. O atendente entra como cliente (WhatsApp e PIN) e o painel aparece sozinho. Precisa de PIN de 6 números.
- **Como funciona por dentro:** a função `equipa` (Supabase Edge Function) confere o número da conta e dá uma sessão de atendente. Remover o atendente apaga o acesso.
- **Nova conta de administrador:** Supabase > Authentication > Users > Add user; depois definir o papel `admin` na tabela `admins`.

## O que o administrador configura (Painel > Dados da loja)
Telefone de apoio, números M-Pesa, e-Mola e mKesh, nome do titular, taxa de entrega, entrega grátis a partir de um valor, texto de entrega e prazo, faixa de promoção, texto de trocas e devoluções, e o interruptor das avaliações.

## Funcionalidades
- **Entrega:** taxa configurável, grátis a partir de um valor ou em produtos marcados. Link para o estafeta partilhar a localização, com mapa para o cliente (só com a página do estafeta aberta e o ecrã ligado). A posição é apagada quando a entrega termina.
- **Pagamento:** M-Pesa, e-Mola e mKesh por transferência (o cliente indica o nome e o número usados e a equipa confirma) ou na entrega. As carteiras só aparecem se tiverem número configurado.
- **Produtos:** até 5 fotos e 1 vídeo (30 s, 10 MB), opções (tamanho, cor, modelo) com stock por combinação, promoções com data de fim, entrega grátis por produto.
- **Descrições:** reconhecem texto colado de uma IA ou de outras páginas (títulos, negrito, listas), com pré-visualização.
- **Clientes:** compra sem conta. Conta opcional por WhatsApp e PIN (sem verificação) ou por email com confirmação. Alterar PIN e número em Perfil > Os meus dados. Favoritos guardados no telemóvel.
- **Avaliações:** desligadas por defeito; só quem recebeu o produto pode avaliar.
- **Alertas:** o painel avisa novos pedidos com som e notificação enquanto estiver aberto.
- **Stock:** os clientes nunca veem quantidades. Produtos esgotados saem da loja (só a equipa os vê, com uma etiqueta). Com 3 ou menos aparece "Últimas unidades". No carrinho, se um produto esgotar, há aviso e botão para o remover ou ajustar a quantidade, e a compra só avança sem problemas.
- **Perfil:** Os meus dados, Favoritos, Entrega/pagamento/trocas, Falar com a loja (WhatsApp), Partilhar e Sair.
- **Cartões de produto:** foto, descrição (até 3 linhas, no lugar do nome), preço e botão. O botão "Finalizar compra" é pequeno, fica à direita e esconde-se ao deslizar.
- **Antes de abrir a loja:** o painel mostra o que ainda falta preencher (telefone, carteiras, prazo, trocas, taxa de entrega, produtos) e desaparece quando estiver tudo pronto.

## Segurança
- Os dados ficam no Supabase com regras de acesso por linha (RLS): os clientes só veem os próprios pedidos e só a equipa vê os pedidos todos.
- O PIN dos clientes é guardado cifrado, com bloqueio de 30 minutos após 5 tentativas erradas.
- A chave pública do Supabase que está em `index.html` é pública por desenho; não é um segredo.

## Limites do MVP
- Não há cobrança automática: a equipa confirma as transferências.
- As contas por email exigem o envio de email configurado (secção acima). Quem entra por email não pode alterar o número de WhatsApp sozinho.
- Sem conta, o cliente só vê os pedidos no telemóvel onde os fez.
- Projetos Supabase gratuitos pausam após cerca de 1 semana sem uso.
- O mapa usa o OpenStreetMap (adequado para poucos pedidos).

## Configurar o envio de email (contas por email)
As contas por email só funcionam depois de o Supabase poder enviar emails aos clientes. O envio incluído no Supabase só entrega a membros do projeto, por isso é preciso um serviço de envio (SMTP), por exemplo Brevo ou Resend. Os nomes dos menus do Supabase podem variar um pouco.
1. Crie conta no serviço de email e confirme o endereço (ou domínio) de onde vai enviar. Guarde o servidor (host), a porta, o utilizador e a palavra-passe SMTP.
2. Supabase > Authentication > Emails > SMTP Settings: ligue o SMTP personalizado e preencha esses dados, o email e o nome do remetente (por exemplo, "TeteShop").
3. Supabase > Authentication > URL Configuration: em **Site URL** escreva o endereço da loja (por exemplo, https://teteshop.xxx.workers.dev) e acrescente o mesmo endereço em **Redirect URLs**.
4. Supabase > Authentication > Sign In / Providers > Email: mantenha o email ligado, **Confirm email ligado**, **Allow new users to sign up ligado** e o mínimo de 8 caracteres na palavra-passe.
5. Supabase > Authentication > Emails > Templates: edite "Confirm signup" e "Reset password" em português, com um botão ou ligação "Confirmar".
6. Teste: crie uma conta com o seu email, abra a mensagem, toque em Confirmar e entre na loja.
