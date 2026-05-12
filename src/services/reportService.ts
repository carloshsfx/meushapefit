/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export class ReportService {
  static generatePrintableReport(title: string, contentHtml: string) {
    const printWindow = window.open('', '_blank');
    if (!printWindow) {
      alert('Por favor, permita popups para gerar o relatório.');
      return;
    }

    const html = `
      <!DOCTYPE html>
      <html lang="pt-BR">
      <head>
        <meta charset="UTF-8">
        <title>${title}</title>
        <style>
          @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;700&display=swap');
          body {
            font-family: 'Inter', sans-serif;
            color: #1a1a1a;
            padding: 40px;
            line-height: 1.5;
          }
          .header {
            border-bottom: 2px solid #a3ff00;
            padding-bottom: 20px;
            margin-bottom: 30px;
            display: flex;
            justify-content: space-between;
            align-items: center;
          }
          .header h1 {
            margin: 0;
            font-size: 24px;
            text-transform: uppercase;
            font-style: italic;
          }
          .brand {
            color: #82cc00;
            font-weight: 900;
          }
          .date {
            font-size: 12px;
            color: #666;
          }
          .section {
            margin-bottom: 30px;
          }
          .section-title {
            font-size: 14px;
            font-weight: 900;
            text-transform: uppercase;
            color: #666;
            margin-bottom: 15px;
            letter-spacing: 1px;
          }
          table {
            width: 100%;
            border-collapse: collapse;
          }
          th {
            text-align: left;
            font-size: 10px;
            text-transform: uppercase;
            color: #999;
            padding: 8px 0;
            border-bottom: 1px solid #eee;
          }
          td {
            padding: 12px 0;
            border-bottom: 1px solid #f5f5f5;
            font-size: 14px;
          }
          .item-name { font-weight: 700; }
          .item-value { font-family: monospace; }
          @media print {
            .no-print { display: none; }
          }
          .footer {
            margin-top: 50px;
            font-size: 10px;
            color: #aaa;
            text-align: center;
          }
        </style>
      </head>
      <body>
        <div class="header">
          <h1>Meu Shape <span class="brand">IA</span></h1>
          <div class="date">${new Date().toLocaleDateString('pt-BR')}</div>
        </div>
        <div class="content">
          ${contentHtml}
        </div>
        <div class="footer">
          Relatório gerado automaticamente pelo aplicativo Meu Shape IA.
        </div>
        <script>
          window.onload = () => {
            setTimeout(() => {
              window.print();
              // window.close();
            }, 500);
          }
        </script>
      </body>
      </html>
    `;

    printWindow.document.write(html);
    printWindow.document.close();
  }

  static generateShoppingListReport(items: any[]) {
    const categories = [...new Set(items.map(i => i.category))];
    let content = `<h2>Lista de Compras</h2>`;
    
    categories.forEach(cat => {
      const catItems = items.filter(i => i.category === cat);
      content += `
        <div class="section">
          <div class="section-title">${cat}</div>
          <table>
            <thead>
              <tr>
                <th style="width: 70%">Item</th>
                <th style="width: 30%">Qtd</th>
              </tr>
            </thead>
            <tbody>
              ${catItems.map(i => `
                <tr>
                  <td class="item-name">${i.name}</td>
                  <td class="item-value">${i.amount}</td>
                </tr>
              `).join('')}
            </tbody>
          </table>
        </div>
      `;
    });

    this.generatePrintableReport('Lista de Compras - Meu Shape IA', content);
  }

  static generateEvolutionReport(user: any, measurements: any[]) {
    let content = `
      <div class="section">
        <div class="section-title">Resumo do Usuário</div>
        <table>
          <tr>
            <td><strong>Nome:</strong> ${user.name}</td>
            <td><strong>Último Peso:</strong> ${measurements[measurements.length - 1].weight} kg</td>
          </tr>
          <tr>
            <td><strong>Meta:</strong> ${user.goal}</td>
            <td><strong>Frequência:</strong> ${user.frequency}x / semana</td>
          </tr>
        </table>
      </div>
      
      <div class="section">
        <div class="section-title">Histórico de Medidas</div>
        <table>
          <thead>
            <tr>
              <th>Data</th>
              <th>Peso</th>
              <th>Cintura</th>
              <th>Braço</th>
              <th>Peito</th>
            </tr>
          </thead>
          <tbody>
            ${measurements.map(m => `
              <tr>
                <td>${new Date(m.date).toLocaleDateString('pt-BR')}</td>
                <td class="item-name">${m.weight}kg</td>
                <td>${m.waist}cm</td>
                <td>${m.arms}cm</td>
                <td>${m.chest}cm</td>
              </tr>
            `).reverse().join('')}
          </tbody>
        </table>
      </div>
    `;

    this.generatePrintableReport('Relatório de Evolução - Meu Shape IA', content);
  }
}
