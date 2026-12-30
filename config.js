// ===== CONFIGURAÇÃO DO APP (só este arquivo precisa ser editado) =====
window.APP_CONFIG = {
  // Supabase › Project Settings › API  (cole aqui; deixe vazio para o modo demonstração)
  SUPABASE_URL: "https://tfbensjghcqcveputsju.supabase.co",
  SUPABASE_ANON_KEY: "sb_publishable_aLAnTpMw1okBJcRYb3Q7dQ_QQ9V_6A5",
  // Link do checkout da Hotmart (aparece só no site, nunca no app das lojas)
  CHECKOUT_URL: "https://pay.hotmart.com/C108788801X?off=rofn954s&checkoutMode=6",
  // Texto da oferta mostrado junto ao botão de assinar (troque quando a promoção acabar)
  OFERTA_TEXTO: "Preço de lançamento até 10/02: R$ 77,77 por 1 ano inteiro de acesso, em até 10x de R$ 7,78 sem juros. Quem assina agora mantém esse valor nas renovações.",
  // Planos mostrados para quem ainda não é assinante (o primeiro é o destaque)
  PLANOS: [
    { nome: "Anual no PIX · preço de lançamento", detalhe: "R$ 77,77 à vista no PIX por 1 ano inteiro de acesso (até 10/02). Pagou, liberou.", url: "https://pay.hotmart.com/C108788801X?off=yg9p5b8g&checkoutMode=6" },
        { nome: "Anual no cartão · preço de lançamento", detalhe: "R$ 77,77 por 1 ano inteiro de acesso, em até 10x de R$ 7,78 sem juros (até 10/02). Se o banco mostrar “até cancelar”, fique tranquilo: é só a renovação depois de 1 ano, e você pode cancelar quando quiser.", url: "https://pay.hotmart.com/C108788801X?off=rofn954s&checkoutMode=6" },
    { nome: "Vitalício", detalhe: "R$ 500,00 uma única vez (pode parcelar): acesso para sempre", url: "https://pay.hotmart.com/C108788801X?off=hx73eaig&checkoutMode=6" }
  ],
  // true = versão das lojas (Google Play / App Store): sem botão de compra
  MODO_LOJA: false,
  // Bônus: livros do Pr. Max para assinantes (PDFs na pasta "bonus" do Supabase Storage)
  BONUS: [
    { titulo: "Marcados pela Letra D", autor: "Pr. Max Douglas", capa: "bonus-marcados-d.jpg", arquivo: "marcados-pela-letra-d.pdf" },
    { titulo: "Antes da Mensagem", autor: "Pr. Max Douglas", capa: "bonus-antes.jpg", arquivo: "antes-da-mensagem.pdf" },
    { titulo: "Pregadores como Apolo, Igrejas como Éfeso", autor: "Pr. Max Douglas", capa: "bonus-apolo.jpg", arquivo: "pregadores-como-apolo.pdf" },
    { titulo: "Pregação Relevante", autor: "Pr. Neto Andrade", capa: "bonus-pregacao.jpg", arquivo: "pregacao-relevante.pdf" },
    { titulo: "Entenda a Bíblia – Manual de Interpretação Bíblica", autor: "Pr. Neto Andrade", capa: "bonus-entenda.jpg", arquivo: "entenda-a-biblia.pdf" }
  ],
  // Doações (PIX da igreja). Aparece na página do autor e na Conta; some no app das lojas (MODO_LOJA).
  // Para tirar, apague a chave. Quando mudar a finalidade (ex.: construção), troque só o texto.
  DOACAO: {
    rotulo: "Nos ajude",
    titulo: "Semeie na Família MISP",
    texto: "Sua oferta voluntária nos ajuda a manter o ALUGUEL da igreja e na assistência às famílias atendidas pelo Ministério Sustentando o Próximo. O Senhor lhe faça viver o que diz Fp 4.19.",
    favorecido: "Igreja Família Ministério Sustentando o Próximo",
    tipo: "CNPJ",
    chave: "61.969.613/0001-26",
    copiaecola: "00020126360014br.gov.bcb.pix0114619696130001265204000053039865802BR5925IGREJA FAMILIA MINISTERIO6008CAMPINAS6226052271vQkz7uZBdcoGJJKCcCTC63043D48",
    qr: "doacao-qr.png"
  },
    MENTORIA: {
    whatsapp: "5519983738463",
    como: [
      "Aulas particulares e ao vivo, por chamada de vídeo no WhatsApp.",
      "Cada aula dura 1 hora. O que passar desse tempo é contado como tempo excedente e gera cobrança.",
      "O tema pode ser proposto por você ou pelo professor: um esboço que esteja preparando, um texto que esteja estudando, um assunto ou o tema de uma de suas agendas.",
      "Durante a aula você pode fazer perguntas, tirar dúvidas e comentar o que achar necessário.",
      "Reserve um lugar onde se sinta à vontade e tenha em mãos sua Bíblia, um caderno, caneta ou lápis.",
      "O dia e o horário são combinados diretamente com o Pr. Max pelo WhatsApp.",
      "E, por fim, ore antes, para que sua mente e seu coração estejam preparados para receber a Palavra de Deus."
    ],
    valores: [
      { nome: "Hora/aula", detalhe: "Aula avulsa de 1 hora · pagamento no PIX", preco: "R$ 99,99" },
           { nome: "Pacote mensal", detalhe: "4 aulas por mês, uma por semana (aulas extras conforme disponibilidade) · PIX ou cartão parcelado", preco: "R$ 280,00" }
    ],
    mensagem: "Olá, Pr. Max! Vi a Mentoria no app Construindo & Compartilhando e quero saber como agendar minha aula."
  },SUPORTE_EMAIL: "kmpdcmax@gmail.com",
  // Chave pública das notificações (pode ficar pública)
  VAPID_PUBLIC: "BIxNXm-kZPtBgLpYRx0E1ZpuE284OO1NJt9G1xYy-icg0voACUwo8DLcSQ8OMYnuAgDphQ3QYdn2IYYxIJhNDWM"
};
