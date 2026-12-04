// Endereços das aplicações. Edita aqui sempre que um endereço mudar
// (por exemplo quando a app das Cozinhas for migrada para o servidor novo).
window.PORTAL_CONFIG = {
  grupos: [
    {
      cliente: "Somelos Acabamentos",
      apps: [
        {
          nome: "Gestão de Cozinhas",
          descricao: "Pesagens e receitas — Preparação, Acabamento, Tingimento, Tinturaria de Fio",
          // Servidor novo da Somelos (128.0.0.82)
          url: "http://128.0.0.82:5000",
          icone: "🍳"
        },
        {
          nome: "Portal Somelos",
          descricao: "Ferramentas e dashboards de laboratório, produção e logística",
          url: "http://128.0.0.82:3000",
          icone: "🧪"
        },
        {
          nome: "Gantt",
          descricao: "Programação de lotes em tempo real — Tinturaria de Fio e Tingimento",
          url: "http://128.0.0.82:5051",
          icone: "📊"
        },
        {
          nome: "Somelos Planning",
          descricao: "Planeamento da produção",
          // Temporário: ainda não migrado para o servidor novo (128.0.0.82). Reverter quando migrar.
          url: "http://128.0.132.205:8000",
          icone: "📅"
        },
        {
          nome: "Quadros Kaizen Diário",
          descricao: "Quadro de Supervisão — faturação, qualidade, paragens, remontas, set-ups, EBITDA e reprocessados",
          // Fica no Lab Data; o login é pedido pelo próprio Lab Data (contas dos quadros)
          url: "http://128.0.0.82:3000/quadros.html",
          icone: "📈",
          login: true
        },
        {
          nome: "App Cornélia",
          descricao: "Gestão de transportes de cavaletes — Operadora, Armazém, Chefes de Secção",
          url: "http://128.0.0.82:4000"
        }
      ]
    }
  ]
};
