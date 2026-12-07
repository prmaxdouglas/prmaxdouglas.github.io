// ===== CONFIGURAÇÃO DO APP (só este arquivo precisa ser editado) =====
window.APP_CONFIG = {
  // Supabase › Project Settings › API  (cole aqui; deixe vazio para o modo demonstração)
  SUPABASE_URL: "https://tfbensjghcqcveputsju.supabase.co",
  SUPABASE_ANON_KEY: "sb_publishable_aLAnTpMw1okBJcRYb3Q7dQ_QQ9V_6A5",
  // Link do checkout da Hotmart (aparece só no site, nunca no app das lojas)
  CHECKOUT_URL: "https://pay.hotmart.com/C108788801X?off=rofn954s&checkoutMode=6",
  // Texto da oferta mostrado junto ao botão de assinar (troque quando a promoção acabar)
  OFERTA_TEXTO: "Preço de lançamento até 10/02: R$ 77,77 por ano, em até 10x de R$ 7,78 sem juros. Quem assina agora mantém esse valor nas renovações.",
  // Planos mostrados para quem ainda não é assinante (o primeiro é o destaque)
  PLANOS: [
    { nome: "Anual · preço de lançamento", detalhe: "R$ 77,77 por ano, em até 10x de R$ 7,78 sem juros (até 10/02)", url: "https://pay.hotmart.com/C108788801X?off=rofn954s&checkoutMode=6" },
    { nome: "Vitalício", detalhe: "R$ 500,00 uma única vez (pode parcelar): acesso para sempre", url: "https://pay.hotmart.com/C108788801X?off=hx73eaig&checkoutMode=6" }
  ],
  // true = versão das lojas (Google Play / App Store): sem botão de compra
  MODO_LOJA: false,
  SUPORTE_EMAIL: "kmpdcmax@gmail.com",
  // Chave pública das notificações (pode ficar pública)
  VAPID_PUBLIC: "BIxNXm-kZPtBgLpYRx0E1ZpuE284OO1NJt9G1xYy-icg0voACUwo8DLcSQ8OMYnuAgDphQ3QYdn2IYYxIJhNDWM"
};
