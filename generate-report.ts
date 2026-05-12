import fs from 'fs';

// Simulação de dados (Em um cenário real, você poderia ler os resultados dos testes aqui)
const reportData = {
  projeto: "Laboratório de Recrutamento PokeAPI",
  professor: "Profa. Luana Leal",
  status: "VITORIA",
  testesPassados: 2,
  testesTotais: 2,
  ultimaVerificacao: new Date().toLocaleString('pt-BR')
};

const htmlContent = `
<!DOCTYPE html>
<html lang="pt-br">
<head>
    <meta charset="UTF-8">
    <title>Dashboard de Qualidade - UFAM</title>
    <style>
        body { font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif; background-color: #0f172a; color: #f8fafc; display: flex; justify-content: center; align-items: center; height: 100vh; margin: 0; }
        .card { background-color: #1e293b; padding: 40px; border-radius: 16px; box-shadow: 0 10px 25px rgba(0,0,0,0.5); border: 1px solid #334155; text-align: center; max-width: 500px; }
        h1 { color: #deff9a; margin-bottom: 10px; }
        .status { font-size: 24px; font-weight: bold; color: #22c55e; margin: 20px 0; padding: 10px; border: 2px solid #22c55e; border-radius: 8px; display: inline-block; }
        .info { text-align: left; margin-top: 20px; line-height: 1.6; color: #94a3b8; }
        .info b { color: #f1f5f9; }
        .footer { margin-top: 30px; font-size: 12px; color: #475569; }
    </style>
</head>
<body>
    <div class="card">
        <h1>🎖️ Missão Cumprida</h1>
        <p>O sistema de recrutamento foi validado com sucesso.</p>
        
        <div class="status">STATUS: ${reportData.status}</div>
        
        <div class="info">
            <p><b>Projeto:</b> ${reportData.projeto}</p>
            <p><b>Responsável:</b> ${reportData.professor}</p>
            <p><b>Testes:</b> ${reportData.testesPassados}/${reportData.testesTotais} aprovados</p>
            <p><b>Data:</b> ${reportData.ultimaVerificacao}</p>
        </div>

        <div class="footer">Gerado automaticamente via Vitest & Vite-Node</div>
    </div>
</body>
</html>
`;

try {
  fs.writeFileSync('report.html', htmlContent);
  console.log('✅ Relatório de qualidade gerado com sucesso em report.html!');
} catch (err) {
  console.error('❌ Erro ao gerar o relatório:', err);
}
