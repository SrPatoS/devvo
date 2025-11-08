export class PasswordResetModuleHelper {
  static getCodeHtml(code: string): string {
    return `
<!doctype html>
<html lang="pt-BR">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width,initial-scale=1" />
  <title>Redefinir senha</title>
  <style>
    body {
      background: #f5f7fb;
      font-family: Inter, system-ui, -apple-system, "Segoe UI", Roboto, "Helvetica Neue", Arial;
      margin: 0;
      padding: 24px;
      color: #0f172a;
    }
    .container {
      max-width: 600px;
      margin: 24px auto;
      background: #ffffff;
      border-radius: 12px;
      box-shadow: 0 8px 30px rgba(12,18,30,0.06);
      overflow: hidden;
    }
    .header {
      padding: 20px;
      text-align: center;
      background: linear-gradient(90deg,#53e81d,#12b60d);
      color: #fff;
    }
    .brand {
      font-weight: 700;
      font-size: 18px;
      letter-spacing: 0.4px;
    }
    .content {
      padding: 32px;
    }
    h1 {
      margin: 0 0 12px 0;
      font-size: 20px;
      color: #0f172a;
      text-align: center;
    }
    p {
      margin: 0 0 16px 0;
      color: #475569;
      line-height: 1.5;
    }
    .code-container {
      text-align: center;
      margin: 20px 0;
    }
    .code {
      display: inline-block;
      padding: 14px 22px;
      font-size: 26px;
      font-weight: 700;
      letter-spacing: 8px;
      background: #f1f5f9;
      border-radius: 10px;
      border: 1px dashed #e2e8f0;
      color: #0f172a;
    }
    .footer {
      padding: 18px 24px;
      text-align: center;
      font-size: 13px;
      color: #94a3b8;
      background: #fbfdff;
    }
    .small {
      font-size: 13px;
      color: #64748b;
    }

    @media (max-width: 420px) {
      .content { padding: 20px; }
      .code { font-size: 22px; padding: 10px 16px; letter-spacing: 4px; }
    }
  </style>
</head>
<body>
  <div class="container">
    <div class="header">
      <div class="brand">Rocket Code</div>
    </div>

    <div class="content">
      <h1>Redefinição de senha</h1>
      <p>Recebemos uma solicitação para redefinir a senha da sua conta. Use o código abaixo para confirmar sua identidade. Ele expira em <strong>5 minutos</strong>.</p>

      <div class="code-container">
        <div class="code">${code}</div>
      </div>

      <p style="text-align:center;">Se você não solicitou a redefinição, ignore este e-mail.<br/>Não compartilhe este código com ninguém.</p>
    </div>

    <div class="footer">
      <div class="small">Se precisar de ajuda, responda a este e-mail ou contate <strong>rocketcodesuporte@gmail.com</strong></div>
    </div>
  </div>
</body>
</html>
`;
  }
}
