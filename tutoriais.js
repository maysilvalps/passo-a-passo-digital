/* ============================================================
   TUTORIAIS – todo o conteúdo do site fica neste arquivo.
   Aqui você edita textos, passos, links e dúvidas de cada tutorial.

   Tutoriais: email, govbr, video, busca, app, golpes
   Cada passo tem: título (t), explicação (d) e a tela desenhada (tela).
   Fotos reais (opcional): coloque na pasta "images" com o nome
   assunto-numero.jpg (ex.: email-1.jpg, govbr-3.png, video-2.jpg).
   Sem foto, aparece o desenho.
   ============================================================ */

/* ---------- Conteúdo dos tutoriais ----------
   Cada passo tem: título (t), explicação (d) e uma tela ilustrada (tela).
   Tipos de item da tela:
     {tipo:"texto", l:"..."}  {tipo:"campo", l:"..."}  {tipo:"botao", l:"..."}
     {tipo:"icones", l:["🎤","📷"], quente:[0], vermelho:1}
   quente:true  = destaque amarelo ("é aqui que você toca")
   Quer usar um print de verdade? Troque "tela" por: img:"images/passo1.png"
-------------------------------------------------- */
const TUTORIAIS = {
  email: {
    titulo: "Como criar um e-mail",
    intro: "Vamos criar um endereço de e-mail gratuito no Gmail. Tenha à mão um celular ou computador com internet.",
    dica: "Cuidado: nunca clique em links de e-mails de desconhecidos que pedem senha, dados do banco ou dinheiro.",
    passos: [
      { t: "Abra o navegador e entre no Gmail",
        d: "No celular ou no computador, abra o navegador (Chrome, Safari, Edge…). Na barra de cima, digite gmail.com e aperte Enter.",
        tela: { url: "gmail.com", urlQuente: true, itens: [{tipo:"texto", l:"Gmail"}, {tipo:"botao", l:"Fazer login"}, {tipo:"botao", l:"Criar conta"}] } },
      { t: "Toque em “Criar conta”",
        d: "Escolha a opção “Para uso pessoal”. É a certa para quem vai usar o e-mail no dia a dia.",
        tela: { url: "gmail.com", itens: [{tipo:"texto", l:"Gmail"}, {tipo:"botao", l:"Fazer login"}, {tipo:"botao", l:"Criar conta", quente:true}] } },
      { t: "Escreva seu nome",
        d: "Preencha “Nome” e “Sobrenome”. Depois toque em “Próxima”.",
        tela: { url: "Criar conta", itens: [{tipo:"campo", l:"Nome", quente:true}, {tipo:"campo", l:"Sobrenome", quente:true}, {tipo:"botao", l:"Próxima"}] } },
      { t: "Data de nascimento e gênero",
        d: "Preencha os campos com seus dados verdadeiros. A data ajuda a recuperar a conta caso você esqueça a senha.",
        tela: { url: "Criar conta", itens: [{tipo:"campo", l:"Dia / Mês / Ano", quente:true}, {tipo:"campo", l:"Gênero"}, {tipo:"botao", l:"Próxima"}] } },
      { t: "Escolha seu endereço de e-mail",
        d: "É o seu “endereço” na internet, como maria.silva@gmail.com. Use letras e números, sem espaços. Se o nome já existir, o Google sugere outros.",
        tela: { url: "Criar conta", itens: [{tipo:"texto", l:"Escolha seu endereço"}, {tipo:"campo", l:"seunome@gmail.com", quente:true}, {tipo:"botao", l:"Próxima"}] } },
      { t: "Crie uma senha forte",
        d: "Use pelo menos 8 caracteres, misturando letras e números. Anote a senha num caderno guardado em casa e não conte a ninguém.",
        tela: { url: "Criar conta", itens: [{tipo:"campo", l:"Senha", quente:true}, {tipo:"campo", l:"Confirmar senha", quente:true}, {tipo:"botao", l:"Próxima"}] } },
      { t: "Termine o cadastro",
        d: "O Google pode pedir um número de telefone para a sua segurança. Leia os termos e toque em “Concordo”.",
        tela: { url: "Criar conta", itens: [{tipo:"texto", l:"Privacidade e Termos"}, {tipo:"botao", l:"Concordo", quente:true}] } },
      { t: "Envie seu primeiro e-mail",
        d: "Toque em “Escrever”. Em “Para”, digite o e-mail de um amigo ou familiar. Escreva o assunto e a mensagem e toque em “Enviar”.",
        tela: { url: "Escrever", itens: [{tipo:"campo", l:"Para", quente:true}, {tipo:"campo", l:"Assunto"}, {tipo:"botao", l:"Enviar", quente:true}] } }
    ]
  },

  govbr: {
    titulo: "Como usar o gov.br",
    intro: "O gov.br é a porta de entrada para muitos serviços do governo, como Carteira de Trabalho Digital e INSS. Tenha seu CPF por perto.",
    dica: "Desconfie de mensagens que pedem sua senha ou códigos. Para entrar, digite gov.br você mesmo no navegador, sem usar links recebidos.",
    passos: [
      { t: "Entre no site gov.br",
        d: "No navegador, digite gov.br e aperte Enter. Depois toque em “Entrar com gov.br”.",
        tela: { url: "gov.br", urlQuente: true, itens: [{tipo:"texto", l:"Portal gov.br"}, {tipo:"botao", l:"Entrar com gov.br", quente:true}] } },
      { t: "Digite seu CPF",
        d: "Escreva apenas os números do CPF e toque em “Continuar”.",
        tela: { url: "sso.acesso.gov.br", itens: [{tipo:"texto", l:"Identifique-se"}, {tipo:"campo", l:"CPF", quente:true}, {tipo:"botao", l:"Continuar"}] } },
      { t: "Crie sua conta",
        d: "Se ainda não tem conta, escolha criar uma. O site mostra formas de confirmar que é você, como o reconhecimento do rosto pelo aplicativo gov.br ou pelo internet banking. As opções podem mudar: siga o que aparecer na tela.",
        tela: { url: "sso.acesso.gov.br", itens: [{tipo:"texto", l:"Como confirmar?"}, {tipo:"botao", l:"Reconhecimento facial", quente:true}, {tipo:"botao", l:"Internet banking"}] } },
      { t: "Crie uma senha",
        d: "Escolha uma senha que só você conheça, com letras e números. Anote num lugar seguro e não compartilhe.",
        tela: { url: "sso.acesso.gov.br", itens: [{tipo:"campo", l:"Senha", quente:true}, {tipo:"campo", l:"Confirmar senha", quente:true}, {tipo:"botao", l:"Continuar"}] } },
      { t: "Entenda os níveis da conta",
        d: "A conta tem níveis: bronze, prata e ouro. Quanto mais alto o nível, mais serviços você consegue usar. Você pode subir de nível depois, sem pressa.",
        tela: { url: "gov.br", itens: [{tipo:"texto", l:"Nível da conta"}, {tipo:"icones", l:["🥉","🥈","🥇"], quente:[0]}] } },
      { t: "Procure um serviço",
        d: "No campo de busca, escreva o que você precisa, por exemplo “carteira de trabalho” ou “INSS”. Toque no resultado e siga as instruções.",
        tela: { url: "gov.br", itens: [{tipo:"texto", l:"O que você procura?"}, {tipo:"campo", l:"Buscar serviços", quente:true}, {tipo:"botao", l:"Buscar"}] } }
    ]
  },

  video: {
    titulo: "Como fazer uma videochamada",
    intro: "Vamos fazer uma videochamada pelo WhatsApp, que muita gente já tem no celular. Prefira estar conectado ao Wi-Fi.",
    dica: "A videochamada gasta bastante internet. Usando o Wi-Fi, você não gasta o pacote de dados do celular.",
    passos: [
      { t: "Abra a conversa com a pessoa",
        d: "Abra o WhatsApp e toque no nome de quem você quer ver.",
        tela: { url: "WhatsApp", itens: [{tipo:"texto", l:"Conversas"}, {tipo:"campo", l:"Maria (conversa)", quente:true}, {tipo:"campo", l:"João (conversa)"}] } },
      { t: "Toque no ícone de câmera",
        d: "No alto da tela, toque no desenho de uma câmera de vídeo. O telefone ao lado serve só para ligação de voz.",
        tela: { url: "WhatsApp – Maria", itens: [{tipo:"texto", l:"Maria"}, {tipo:"icones", l:["📹","📞"], quente:[0]}] } },
      { t: "Permita câmera e microfone",
        d: "Na primeira vez, o celular pergunta se o WhatsApp pode usar a câmera e o microfone. Toque em “Permitir”. Sem isso, a pessoa não vê nem ouve você.",
        tela: { url: "Permissões", itens: [{tipo:"texto", l:"Permitir acesso à câmera?"}, {tipo:"botao", l:"Permitir", quente:true}, {tipo:"botao", l:"Negar"}] } },
      { t: "Espere a pessoa atender",
        d: "Segure o celular com firmeza, num lugar com boa luz. Se a imagem travar, chegue mais perto do roteador de Wi-Fi.",
        tela: { url: "WhatsApp – chamando", itens: [{tipo:"texto", l:"Chamando Maria…", quente:true}, {tipo:"texto", l:"Aguarde"}] } },
      { t: "Conheça os botões da chamada",
        d: "🎤 liga e desliga o som. 📷 liga e desliga a imagem. 🔄 troca entre a câmera da frente e a de trás. 📞 vermelho encerra a chamada.",
        tela: { url: "Durante a chamada", itens: [{tipo:"texto", l:"Botões da chamada"}, {tipo:"icones", l:["🎤","📷","🔄","📞"], quente:[0,1,2], vermelho:3}] } },
      { t: "Encerre a chamada",
        d: "Quando terminar a conversa, toque no botão vermelho para desligar. Pronto, você fez uma videochamada!",
        tela: { url: "Durante a chamada", itens: [{tipo:"texto", l:"Fim da conversa"}, {tipo:"icones", l:["🎤","📷","🔄","📞"], quente:[3], vermelho:3}] } }
    ]
  }
};

/* ---------- Links oficiais, botões por passo e dúvidas comuns ----------
   Fotos reais: coloque na pasta "images" com o nome  assunto-numero.jpg
   (ex.: email-1.jpg, govbr-3.png, video-2.jpg). Sem foto, aparece o desenho. */
TUTORIAIS.email.links = [
  { t: "Criar conta Google (Gmail)", d: "accounts.google.com/signup", url: "https://accounts.google.com/signup" },
  { t: "Abrir o Gmail", d: "mail.google.com", url: "https://mail.google.com" }
];
TUTORIAIS.email.passos[0].link = { t: "Abrir o Gmail", url: "https://mail.google.com" };
TUTORIAIS.email.passos[1].link = { t: "Ir para criar conta", url: "https://accounts.google.com/signup" };
TUTORIAIS.email.problemas = [
  { p: "O endereço que escolhi já existe", r: "Isso é comum. Tente acrescentar números ou seu sobrenome, por exemplo maria.silva.1960. O Google também mostra sugestões logo abaixo do campo." },
  { p: "Pediu um número de telefone e o código não chegou", r: "Confira se o número está certo, com DDD. Espere um minuto e peça o código de novo. Se continuar sem chegar, tente em outro momento." },
  { p: "Esqueci a senha", r: "Na tela de entrada, toque em “Esqueceu a senha?” e siga as instruções. Por isso é bom anotar a senha num caderno guardado em casa." }
];

TUTORIAIS.govbr.links = [
  { t: "Portal gov.br", d: "gov.br", url: "https://www.gov.br" },
  { t: "Entrar na conta gov.br", d: "sso.acesso.gov.br", url: "https://sso.acesso.gov.br" }
];
TUTORIAIS.govbr.passos[0].link = { t: "Abrir o gov.br", url: "https://www.gov.br" };
TUTORIAIS.govbr.problemas = [
  { p: "Não consegui confirmar meu rosto", r: "Procure um lugar com boa luz, tire óculos e boné e deixe o rosto centralizado. Se não funcionar, o site mostra outras formas de confirmar sua identidade." },
  { p: "Esqueci minha senha do gov.br", r: "Na tela de entrada, use a opção “Esqueci minha senha” e siga as instruções do site." },
  { p: "Recebi uma mensagem pedindo meus dados do gov.br", r: "Não responda e não clique em nada. O gov.br não pede senha nem códigos por mensagem. Entre sempre digitando o endereço gov.br no navegador." }
];

TUTORIAIS.video.links = [
  { t: "WhatsApp: ajuda oficial", d: "faq.whatsapp.com", url: "https://faq.whatsapp.com" },
  { t: "Google Meet (pelo computador)", d: "meet.google.com", url: "https://meet.google.com" }
];
TUTORIAIS.video.problemas = [
  { p: "A pessoa não me vê", r: "Veja se o ícone da câmera não está riscado. Se estiver, toque nele para ligar. Confira também se você deu permissão para o WhatsApp usar a câmera, nas configurações do celular." },
  { p: "Não consigo ouvir", r: "Aumente o volume do celular com o botão lateral e veja se o ícone do microfone da outra pessoa não está riscado." },
  { p: "A imagem trava", r: "Chegue mais perto do roteador de Wi-Fi ou feche outros aplicativos. Se estiver usando os dados do celular, tente conectar ao Wi-Fi." }
];

/* ---------- Pesquisar, instalar aplicativo e evitar golpes ---------- */

TUTORIAIS.busca = {
  titulo: "Como pesquisar na internet",
  intro: "Com a pesquisa do Google você encontra quase qualquer informação: receitas, notícias, endereços, horários. Basta escrever o que quer saber.",
  dica: "Os primeiros resultados com a palavra “Anúncio” são propaganda, não são a resposta. Antes de clicar, olhe o endereço do site. Nunca digite senha ou dados do banco em um site que você abriu por uma pesquisa.",
  passos: [
    { t: "Abra o navegador",
      d: "No celular ou no computador, toque no ícone do navegador (Chrome, Safari, Edge…). É o programa que leva você à internet.",
      tela: { url: "Navegador", itens: [{tipo:"texto", l:"Seu navegador"}, {tipo:"icones", l:["🌐","🧭","🦊"], quente:[0]}] } },
    { t: "Toque na barra de pesquisa",
      d: "É a caixa grande, no meio da tela do Google ou no alto do navegador. Ao tocar, o teclado aparece.",
      tela: { url: "google.com.br", urlQuente: true, itens: [{tipo:"texto", l:"Google"}, {tipo:"campo", l:"Pesquisar", quente:true}, {tipo:"botao", l:"Pesquisa Google"}] } },
    { t: "Escreva o que você quer saber",
      d: "Escreva do jeito que você falaria. Por exemplo: “receita de bolo de fubá” ou “horário da farmácia perto de mim”. Não precisa se preocupar com maiúsculas ou acentos.",
      tela: { url: "google.com.br", itens: [{tipo:"texto", l:"Google"}, {tipo:"campo", l:"receita de bolo de fubá", quente:true}, {tipo:"botao", l:"Pesquisar"}] } },
    { t: "Toque na lupa ou aperte Enter",
      d: "No celular, toque na lupa 🔍 no teclado. No computador, aperte a tecla Enter. A lista de resultados aparece.",
      tela: { url: "google.com.br", itens: [{tipo:"campo", l:"receita de bolo de fubá"}, {tipo:"icones", l:["🔍","⌨️"], quente:[0]}] } },
    { t: "Veja a lista de resultados",
      d: "Cada resultado tem um título azul, o endereço do site e um resumo. Se o resultado vier com a palavra “Anúncio”, é propaganda. Pule para o próximo.",
      tela: { url: "google.com.br – resultados", itens: [{tipo:"texto", l:"Anúncio"}, {tipo:"campo", l:"Receita de bolo de fubá fofinho", quente:true}, {tipo:"campo", l:"Bolo de fubá – passo a passo"}] } },
    { t: "Abra um resultado e volte quando quiser",
      d: "Toque no título azul para abrir o site. Para voltar à lista, toque na seta ← do navegador ou do celular. Pode voltar quantas vezes precisar.",
      tela: { url: "site aberto", itens: [{tipo:"texto", l:"Bolo de fubá"}, {tipo:"icones", l:["←","⌂"], quente:[0]}] } }
  ]
};
TUTORIAIS.busca.links = [{ t: "Abrir o Google", d: "google.com.br", url: "https://www.google.com.br" }];
TUTORIAIS.busca.passos[1].link = { t: "Abrir o Google", url: "https://www.google.com.br" };
TUTORIAIS.busca.problemas = [
  { p: "Escrevi uma palavra errada", r: "Sem problema. O Google costuma mostrar “Você quis dizer…”. Toque nessa sugestão que ele corrige para você." },
  { p: "A página que abriu parece estranha ou cheia de propaganda", r: "Feche a página e volte à lista de resultados. Escolha outro. Não clique em botões como “Você ganhou” ou “Baixar agora”." },
  { p: "Não achei o que procurava", r: "Tente escrever de outro jeito, com palavras diferentes. Acrescentar o nome da sua cidade ajuda a achar coisas perto de você." }
];

TUTORIAIS.app = {
  titulo: "Como instalar um aplicativo no celular",
  intro: "Aplicativos são programas do celular, como WhatsApp, banco ou mapa. Eles se instalam na loja do aparelho. No Android a loja se chama Play Store. No iPhone, App Store.",
  dica: "Instale aplicativos só pela loja oficial do seu celular. Nunca instale por um link recebido em mensagem. Desconfie de aplicativo que pede acesso a coisas demais, como contatos ou fotos, sem motivo.",
  passos: [
    { t: "Abra a loja do seu celular",
      d: "Procure na tela o ícone da Play Store (Android) ou da App Store (iPhone) e toque nele.",
      tela: { url: "Tela inicial", itens: [{tipo:"texto", l:"Loja de aplicativos"}, {tipo:"icones", l:["▶️","🅰️"], quente:[0,1]}] } },
    { t: "Toque em buscar",
      d: "Na Play Store, toque na barra de pesquisa no alto da tela. Na App Store, toque na lupa “Buscar” no rodapé.",
      tela: { url: "Loja", itens: [{tipo:"campo", l:"Pesquisar apps e jogos", quente:true}, {tipo:"texto", l:"Sugestões para você"}] } },
    { t: "Escreva o nome do aplicativo",
      d: "Por exemplo: “WhatsApp”. Quando aparecer a lista, toque no aplicativo certo.",
      tela: { url: "Loja", itens: [{tipo:"campo", l:"WhatsApp", quente:true}, {tipo:"campo", l:"WhatsApp Messenger"}, {tipo:"botao", l:"Pesquisar"}] } },
    { t: "Confira se é o aplicativo oficial",
      d: "Olhe o nome do criador, logo abaixo do nome do aplicativo, e o número de downloads. O oficial tem muitos downloads e vem da empresa certa. Existem cópias falsas com nome parecido.",
      tela: { url: "Loja – WhatsApp", itens: [{tipo:"texto", l:"WhatsApp Messenger"}, {tipo:"campo", l:"WhatsApp LLC · +5 bilhões", quente:true}, {tipo:"botao", l:"Instalar"}] } },
    { t: "Toque em Instalar (ou Obter)",
      d: "No Android o botão é “Instalar”. No iPhone é “Obter”. O iPhone pode pedir sua senha, a digital ou o rosto para confirmar. É normal.",
      tela: { url: "Loja – WhatsApp", itens: [{tipo:"texto", l:"WhatsApp Messenger"}, {tipo:"botao", l:"Instalar", quente:true}] } },
    { t: "Abra o aplicativo",
      d: "Quando terminar, o botão muda para “Abrir”. Toque nele. O ícone também aparece na tela do celular, e você pode tocar nele sempre que quiser usar.",
      tela: { url: "Loja – WhatsApp", itens: [{tipo:"texto", l:"Instalado"}, {tipo:"botao", l:"Abrir", quente:true}] } }
  ]
};
TUTORIAIS.app.links = [
  { t: "Play Store (Android)", d: "play.google.com", url: "https://play.google.com/store" },
  { t: "App Store (iPhone)", d: "apple.com/br/app-store", url: "https://www.apple.com/br/app-store/" }
];
TUTORIAIS.app.problemas = [
  { p: "Não tenho espaço no celular", r: "Apague fotos, vídeos ou aplicativos que você não usa mais. Peça ajuda a alguém de confiança para fazer isso, para não apagar nada importante." },
  { p: "A instalação não começa", r: "Veja se o celular está conectado ao Wi-Fi e se tem internet. Espere um pouco e tente de novo." },
  { p: "Pediu uma conta Google ou Apple", r: "A loja precisa dessa conta para instalar. Se não tiver uma, crie pelo tutorial de e-mail deste site (para Android) ou peça ajuda a alguém de confiança." }
];

TUTORIAIS.golpes = {
  titulo: "Como se proteger de golpes na internet",
  intro: "Golpistas usam mensagens, ligações e sites falsos para roubar dinheiro e dados. Conhecer os sinais é a melhor proteção. Aqui estão os mais comuns.",
  dica: "Na dúvida, pare. Golpistas sempre têm pressa. Quem é de verdade espera você conferir. Pergunte a alguém de confiança antes de clicar, pagar ou passar qualquer dado.",
  passos: [
    { t: "Desconfie de pressa e de prêmios",
      d: "Mensagens como “Você ganhou!” ou “Sua conta será bloqueada hoje!” querem que você aja sem pensar. Respire e não responda na hora.",
      tela: { url: "Mensagem", itens: [{tipo:"texto", l:"URGENTE! Você ganhou!"}, {tipo:"campo", l:"Prêmio de R$ 5.000"}, {tipo:"botao", l:"Resgatar agora"}] } },
    { t: "Ninguém sério pede senha ou código",
      d: "Banco, gov.br, WhatsApp e lojas nunca pedem sua senha, o código que chega por SMS ou a senha do cartão por mensagem ou ligação. Se pedirem, é golpe.",
      tela: { url: "Mensagem", itens: [{tipo:"texto", l:"Informe seu código"}, {tipo:"campo", l:"Código de 6 números"}, {tipo:"botao", l:"Enviar"}] } },
    { t: "Não clique em links recebidos",
      d: "Um link na mensagem pode levar a um site falso, igual ao verdadeiro. Para entrar no seu banco ou no gov.br, digite você mesmo o endereço no navegador ou use o aplicativo que já está instalado.",
      tela: { url: "Mensagem", itens: [{tipo:"texto", l:"Clique no link abaixo"}, {tipo:"campo", l:"bit.ly/xxxxxx"}] } },
    { t: "Cuidado com “parente com número novo”",
      d: "Uma mensagem “Oi, mãe, mudei de número, me faz um Pix?” é um golpe comum. Antes de mandar dinheiro, ligue para o número antigo ou chame uma pessoa da família para confirmar.",
      tela: { url: "WhatsApp", itens: [{tipo:"texto", l:"Oi, mudei de número!"}, {tipo:"campo", l:"Preciso de um Pix urgente"}, {tipo:"icones", l:["📞"], quente:[0]}] } },
    { t: "Confira o endereço do site",
      d: "Leia o endereço com calma. Sites falsos têm letras trocadas ou a mais, como “gov-br.com” no lugar de “gov.br”. Para sites do governo, o final correto é “.gov.br”.",
      tela: { url: "gov.br", urlQuente: true, itens: [{tipo:"texto", l:"Portal gov.br"}, {tipo:"texto", l:"Termina em .gov.br"}] } },
    { t: "Na dúvida, pare e peça ajuda",
      d: "Se algo parecer estranho, não faça nada. Converse com alguém de confiança. Se achar que caiu em um golpe, ligue já para o seu banco, pelo número que está no cartão, e peça para bloquear a conta.",
      tela: { url: "Ajuda", itens: [{tipo:"texto", l:"Banco: número do cartão"}, {tipo:"icones", l:["📞","👨‍👩‍👧"], quente:[0,1]}] } }
  ]
};
TUTORIAIS.golpes.problemas = [
  { p: "Acho que caí em um golpe. O que faço agora?", r: "Fique calma e aja rápido. Ligue para o seu banco, pelo número do cartão, e peça para bloquear a conta e o cartão. Troque as senhas. Depois registre um boletim de ocorrência pela internet no site da Polícia Civil do seu estado e conte a alguém de confiança." },
  { p: "Recebi um link suspeito. E agora?", r: "Não clique. Apague a mensagem. Se o contato for conhecido, avise a pessoa de que a conta dela pode ter sido invadida." },
  { p: "Cliquei em um link por engano", r: "Não digite nada no site que abriu. Feche a página. Se você digitou senha ou dados, troque a senha na hora, pelo aplicativo oficial, e avise seu banco." }
];