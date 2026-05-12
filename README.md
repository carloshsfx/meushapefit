# Meu Shape IA 🚀

App fitness de alto nível para organizar sua rotina de treinos, dieta, evolução e hábitos com o auxílio de Inteligência Artificial.

![Meu Shape IA](https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=1200&auto=format&fit=crop&q=60)

## 📋 Visão Geral

O **Meu Shape IA** é um ecossistema completo para quem busca organizar a vida fitness de forma profissional. O aplicativo foca em praticidade, design premium e gestão de dados real (não-mockado), utilizando Inteligência Artificial para dar feedbacks sobre sua constância e desempenho.

## ✨ Funcionalidades

- **Dashboard Inteligente**: Resumo de calorias (macros), água, sono e hábitos.
- **Gestão de Treinos**: CRUD completo de treinos. Crie, edite e organize sua divisão semanal.
- **Treino Ativo**: Interface estilo "app de academia" com timer de descanso, registro de carga e controle de séries.
- **Dieta & Nutrição**: Banco de alimentos brasileiros, contador de macros por refeição e gestão de metas calóricas.
- **Evolução & Bioimpedância**: Gráficos de peso, registro de medidas corporais e galeria de fotos de evolução (antes/depois).
- **Lista de Compras Fitness**: Organize seus itens por categorias e exporte para o WhatsApp ou gere um relatório impresso.
- **Coach IA**: Chat exclusivo com um assistente treinado com seu perfil e histórico para tirar dúvidas e sugerir ajustes.
- **Relatórios**: Geração de relatórios imprimíveis de evolução e lista de compras.

## 🛠 Tecnologias Usadas

- **Frontend**: React 19 + TypeScript
- **Estilização**: Tailwind CSS 4
- **Animações**: Motion (Framer Motion)
- **Gráficos**: Recharts
- **Backend/Proxy**: Node.js + Express (para segurança de API)
- **IA**: Google Gemini API (modelos Flash)

## 🚀 Como Rodar Localmente

1. Clone o repositório:
```bash
git clone https://github.com/seu-usuario/meu-shape-ia.git
```

2. Instale as dependências:
```bash
npm install
```

3. Configure o arquivo `.env`:
Crie um arquivo `.env` baseado no `.env.example` e adicione sua chave de API do Gemini.
```env
GEMINI_API_KEY=sua_chave_aqui
```

4. Rode o projeto em modo desenvolvimento:
```bash
npm run dev
```

5. Acesse em: `http://localhost:3000`

## 📦 Scripts Disponíveis

- `npm run dev`: Inicia o servidor de desenvolvimento e o backend.
- `npm run build`: Gera a build de produção (frontend + backend bundled).
- `npm run lint`: Verifica erros de tipagem no projeto.
- `npm run start`: Inicia a versão de produção.

## 🔒 Segurança

A chave de API do Gemini **nunca** é exposta no frontend. Todas as chamadas para a IA passam por uma rota de API segura no backend Express (`/api/coach`), protegendo suas credenciais de uso mal-intencionado.

## ⚠️ Avisos de Saúde

Este aplicativo fornece estimativas baseadas em fórmulas matemáticas consagradas (Mifflin-St Jeor), mas **não substitui** o acompanhamento de profissionais da saúde (médicos, nutricionistas ou educadores físicos). Sempre consulte um profissional antes de iniciar dietas restritivas ou treinos intensos.

## 📄 Licença

Este projeto está sob a licença [MIT](LICENSE).

---
Desenvolvido com foco em alta performance e design premium.
