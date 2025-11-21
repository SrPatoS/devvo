import { PrivacyTermsModel } from "../modules/privacy-terms/privacy-terms.schema.ts";

export async function privacyTermsSeed() {
  console.log("🔒 Seeding privacy terms...");

  const existingTerms = await PrivacyTermsModel.findOne({ isActive: true });

  if (existingTerms) {
    console.log("✅ Privacy terms already exist, skipping seed");
    return;
  }

  const content = `# Política de Privacidade

**Última atualização:** ${new Date().toLocaleDateString('pt-BR')}

## 1. Coleta de Informações

Coletamos informações que você nos fornece diretamente, como nome, e-mail e progresso de aprendizado. Essas informações são utilizadas para personalizar sua experiência e melhorar nossos serviços.

## 2. Uso das Informações

Utilizamos suas informações para:
• Fornecer e melhorar nossos serviços
• Personalizar sua experiência de aprendizado
• Enviar notificações importantes
• Analisar o uso do aplicativo

## 3. Compartilhamento de Dados

Não vendemos, alugamos ou compartilhamos suas informações pessoais com terceiros para fins de marketing. Podemos compartilhar dados agregados e anônimos para fins de análise.

## 4. Segurança

Implementamos medidas de segurança para proteger suas informações pessoais contra acesso não autorizado, alteração, divulgação ou destruição.

## 5. Seus Direitos

Você tem o direito de:
• Acessar suas informações pessoais
• Corrigir dados incorretos
• Solicitar a exclusão de sua conta
• Optar por não receber comunicações

## 6. Cookies e Tecnologias Similares

Utilizamos cookies e tecnologias similares para melhorar a funcionalidade do aplicativo e analisar o uso.

## 7. Alterações nesta Política

Podemos atualizar esta política periodicamente. Notificaremos você sobre mudanças significativas através do aplicativo.

## 8. Contato

Se você tiver dúvidas sobre esta política de privacidade, entre em contato conosco através do e-mail: privacidade@codequest.com`;

  await PrivacyTermsModel.create({
    version: "1.0",
    content,
    effectiveDate: new Date(),
    isActive: true,
  });

  console.log("✅ Privacy terms seeded successfully");
}
