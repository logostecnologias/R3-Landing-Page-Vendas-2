// Configuração da landing 2 (entrada). Copiado da landing 1.
window.R3_CONFIG = {
  // Opcionais: ferramentas externas. Deixe vazio para não carregar.
  GA4_ID: "",             // ex.: "G-XXXXXXXXXX"
  META_PIXEL_ID: "1755248785773446",      // ex.: "123456789012345"
  CLARITY_ID: "",         // ex.: "abcd1234ef"

  // CRM Automotivo (antigo ZappZen): cada envio do formulário vira contato lá. É o destino principal dos leads. Formulários > chave do formulário.
  ZAPPZEN_DOMINIO: "https://crmauto.logostecnologias.com",
  ZAPPZEN_CHAVE: "zzf_3hOw64ciq3AE04Se539vGLb2",
  // true = envia também na etapa 1 (nome + WhatsApp), para recuperar quem desiste no meio.
  // O ZappZen junta a etapa 1 e o formulário completo da mesma pessoa numa resposta só.
  ZAPPZEN_PARCIAL: true
};
