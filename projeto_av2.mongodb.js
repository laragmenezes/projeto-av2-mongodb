// ============================================================
// PROJETO AV2 - BANCO DE DADOS NoSQL (MongoDB)
// Cenario: E-commerce de Tecnologia e Hardware
// Aluno(a): __________________________  Turma: __________
//
// Justificativa NoSQL:
// O MongoDB permite guardar especificacoes diferentes em cada produto
// (schema-less), alem de arrays e documentos incorporados. Isso facilita
// a inclusao de novos tipos de produtos sem exigir a mesma estrutura para
// todos. O modelo de documentos tambem permite escalar horizontalmente
// conforme a loja cresce.
//
// COMO EXECUTAR:
// 1. Conecte ao MongoDB pelo VS Code ou MongoDB Compass.
// 2. Execute este arquivo como MongoDB Playground (.mongodb.js).
// 3. Rode o script uma unica vez. Para testar novamente do zero,
//    apague somente o banco ProjetoAV2_TecnologiaDB antes de executar.
// ============================================================

use("ProjetoAV2_TecnologiaDB");

// ------------------------------------------------------------
// ETAPA 1 - CRIACAO DAS COLECOES E POVOAMENTO
// Colecoes principais: Produtos, Pedidos, Carrinhos e Avaliacoes.
// Temos insertOne, insertMany, arrays e documentos incorporados.
// ------------------------------------------------------------

db.createCollection("Produtos");
db.createCollection("Pedidos");
db.createCollection("Carrinhos");
db.createCollection("Avaliacoes");

// insertOne: cadastro de um produto individual.
db.Produtos.insertOne({
  _id: "P001",
  nome: "Notebook Lenovo IdeaPad",
  categoria: "Notebook",
  preco: 3500,
  estoque: 12,
  ativo: true,
  especificacoes: {
    processador: "Intel Core i5",
    memoriaRAM: "8 GB",
    armazenamento: "512 GB SSD"
  },
  tags: ["estudo", "trabalho", "notebook"]
});

// insertMany: outros produtos.
// Os campos de especificacoes variam entre os documentos (schema-less).
db.Produtos.insertMany([
  {
    _id: "P002",
    nome: "Mouse Gamer RGB",
    categoria: "Acessorios",
    preco: 120,
    estoque: 35,
    ativo: true,
    especificacoes: {
      conexao: "USB",
      dpi: 7200,
      iluminacao: "RGB"
    },
    tags: ["gamer", "mouse"]
  },
  {
    _id: "P003",
    nome: "Teclado Mecanico",
    categoria: "Acessorios",
    preco: 280,
    estoque: 18,
    ativo: true,
    especificacoes: {
      tipo: "Mecanico",
      layout: "ABNT2",
      iluminacao: "Branca"
    },
    tags: ["gamer", "teclado"]
  },
  {
    _id: "P004",
    nome: "Monitor 24 polegadas",
    categoria: "Monitor",
    preco: 950,
    estoque: 9,
    ativo: true,
    especificacoes: {
      tamanho: "24 polegadas",
      resolucao: "Full HD",
      taxaAtualizacao: "100 Hz"
    },
    tags: ["monitor", "escritorio"]
  },
  {
    _id: "P005",
    nome: "Webcam HD",
    categoria: "Acessorios",
    preco: 190,
    estoque: 0,
    ativo: true,
    especificacoes: {
      resolucao: "1080p",
      microfone: true
    },
    tags: ["video", "reuniao"]
  },
  {
    _id: "P006",
    nome: "Fone antigo",
    categoria: "Acessorios",
    preco: 70,
    estoque: 0,
    ativo: false,
    especificacoes: {
      conexao: "P2"
    },
    tags: ["descontinuado"]
  }
]);

// Pedidos possuem documentos incorporados em "cliente" e arrays em "itens".
db.Pedidos.insertMany([
  {
    _id: "V001",
    cliente: {
      nome: "Ana Souza",
      cidade: "Mogi Guacu"
    },
    itens: [
      { produto: "Notebook Lenovo IdeaPad", categoria: "Notebook", quantidade: 1, precoUnitario: 3500 },
      { produto: "Mouse Gamer RGB", categoria: "Acessorios", quantidade: 1, precoUnitario: 120 }
    ],
    totalPedido: 3620,
    formaPagamento: "Pix",
    status: "Concluido"
  },
  {
    _id: "V002",
    cliente: {
      nome: "Bruno Lima",
      cidade: "Campinas"
    },
    itens: [
      { produto: "Monitor 24 polegadas", categoria: "Monitor", quantidade: 2, precoUnitario: 950 }
    ],
    totalPedido: 1900,
    formaPagamento: "Cartao",
    status: "Concluido"
  },
  {
    _id: "V003",
    cliente: {
      nome: "Carla Mendes",
      cidade: "Mogi Guacu",
      tipoCliente: "Frequente"
    },
    itens: [
      { produto: "Teclado Mecanico", categoria: "Acessorios", quantidade: 1, precoUnitario: 280 },
      { produto: "Webcam HD", categoria: "Acessorios", quantidade: 1, precoUnitario: 190 }
    ],
    totalPedido: 470,
    formaPagamento: "Pix",
    status: "Cancelado"
  }
]);

// Carrinhos em andamento: itens e cliente ficam incorporados no documento.
db.Carrinhos.insertMany([
  {
    _id: "C001",
    cliente: {
      nome: "Ana Souza",
      email: "ana@example.com"
    },
    itens: [
      { produtoId: "P001", produto: "Notebook Lenovo IdeaPad", quantidade: 1, precoUnitario: 3500 },
      { produtoId: "P002", produto: "Mouse Gamer RGB", quantidade: 1, precoUnitario: 120 }
    ],
    status: "Aberto",
    atualizadoEm: new Date("2026-11-25T10:00:00Z")
  },
  {
    _id: "C002",
    cliente: {
      nome: "Diego Alves",
      email: "diego@example.com",
      tipoCliente: "Novo"
    },
    itens: [
      { produtoId: "P004", produto: "Monitor 24 polegadas", quantidade: 1, precoUnitario: 950 }
    ],
    status: "Abandonado",
    cupom: "BEMVINDO10",
    atualizadoEm: new Date("2026-11-26T14:30:00Z")
  }
]);

// Avaliacoes demonstram notas, comentarios e campos opcionais por cliente.
db.Avaliacoes.insertMany([
  {
    _id: "A001",
    produtoId: "P001",
    cliente: { nome: "Ana Souza" },
    nota: 5,
    comentario: "Atendeu muito bem para estudo e trabalho.",
    compraVerificada: true,
    criadaEm: new Date("2026-11-20T12:00:00Z")
  },
  {
    _id: "A002",
    produtoId: "P002",
    cliente: { nome: "Bruno Lima", cidade: "Campinas" },
    nota: 4,
    comentario: "Bom custo-beneficio e iluminacao.",
    compraVerificada: true,
    tags: ["gamer", "recomendado"],
    criadaEm: new Date("2026-11-22T09:15:00Z")
  },
  {
    _id: "A003",
    produtoId: "P004",
    cliente: { nome: "Carla Mendes" },
    nota: 3,
    comentario: "Boa imagem, mas poderia ter mais entradas.",
    compraVerificada: false,
    criadaEm: new Date("2026-11-24T16:45:00Z")
  }
]);

// Conferir os documentos cadastrados nas quatro colecoes.
print("ETAPA 1 - Produtos:");
printjson(db.Produtos.find().toArray());
print("ETAPA 1 - Pedidos:");
printjson(db.Pedidos.find().toArray());
print("ETAPA 1 - Carrinhos:");
printjson(db.Carrinhos.find().toArray());
print("ETAPA 1 - Avaliacoes:");
printjson(db.Avaliacoes.find().toArray());

// ------------------------------------------------------------
// ETAPA 2 - CONSULTAS DE LEITURA E FILTROS AVANCADOS
// ------------------------------------------------------------

// 1. Comparacao numerica: produtos com preco maior que R$ 200.
print("ETAPA 2.1 - Produtos com preco acima de R$ 200:");
printjson(db.Produtos.find({ preco: { $gt: 200 } }).toArray());

// 2. Comparacao numerica $lt: produtos com menos de 10 unidades em estoque.
print("ETAPA 2.2 - Produtos com estoque abaixo de 10:");
printjson(db.Produtos.find({ estoque: { $lt: 10 } }).toArray());

// 3. Operador $in: produtos das categorias Acessorios ou Monitor.
print("ETAPA 2.3 - Produtos das categorias Acessorios ou Monitor:");
printjson(
  db.Produtos.find({
    categoria: { $in: ["Acessorios", "Monitor"] }
  }).toArray()
);

// 4. Projecao: mostrar nome, categoria e preco, ocultando o _id.
print("ETAPA 2.4 - Lista resumida de produtos:");
printjson(
  db.Produtos.find(
    {},
    { _id: 0, nome: 1, categoria: 1, preco: 1 }
  ).toArray()
);

// ------------------------------------------------------------
// ETAPA 3 - MANIPULACAO E MANUTENCAO DE DADOS
// ------------------------------------------------------------

// 1. updateOne + $set: altera somente o preco do produto P002.
db.Produtos.updateOne(
  { _id: "P002" },
  { $set: { preco: 135 } }
);
print("ETAPA 3.1 - Produto P002 atualizado:");
printjson(db.Produtos.findOne({ _id: "P002" }));

// 2. updateMany + $set: marca como "estoque baixo" produtos com estoque menor que 10.
db.Produtos.updateMany(
  { estoque: { $lt: 10 }, ativo: true },
  { $set: { situacaoEstoque: "Estoque baixo" } }
);
print("ETAPA 3.2 - Produtos com estoque baixo:");
printjson(db.Produtos.find({ situacaoEstoque: "Estoque baixo" }).toArray());

// 3. updateOne + $push: adiciona uma tag sem apagar as tags anteriores.
db.Produtos.updateOne(
  { _id: "P001" },
  { $push: { tags: "promocao" } }
);
print("ETAPA 3.3 - Tags do produto P001:");
printjson(db.Produtos.findOne({ _id: "P001" }, { _id: 0, tags: 1 }));

// 4. deleteOne com filtro: remove somente o produto descontinuado P006.
db.Produtos.deleteOne({ _id: "P006", ativo: false });
print("ETAPA 3.4 - Conferencia: produto P006 removido.");
printjson(db.Produtos.find({ _id: "P006" }).toArray());

// ------------------------------------------------------------
// ETAPA 4 - INTELIGENCIA ANALITICA COM AGGREGATION PIPELINE
// ------------------------------------------------------------

// PIPELINE 1:
// Pergunta gerencial: quanto foi vendido e qual o preco medio por categoria?
// $match filtra pedidos concluidos; $unwind separa os itens;
// $group calcula faturamento e media; $sort ordena pelo faturamento.
print("ETAPA 4.1 - Faturamento e preco medio por categoria:");
printjson(
  db.Pedidos.aggregate([
    { $match: { status: "Concluido" } },
    { $unwind: "$itens" },
    {
      $group: {
        _id: "$itens.categoria",
        faturamento: {
          $sum: {
            $multiply: ["$itens.quantidade", "$itens.precoUnitario"]
          }
        },
        precoMedioUnitario: { $avg: "$itens.precoUnitario" }
      }
    },
    { $sort: { faturamento: -1 } }
  ]).toArray()
);

// PIPELINE 2:
// Relatorio amigavel: total de vendas concluidas por forma de pagamento.
// $project oculta o _id e apresenta nomes de campos mais claros.
print("ETAPA 4.2 - Relatorio por forma de pagamento:");
printjson(
  db.Pedidos.aggregate([
    { $match: { status: "Concluido" } },
    {
      $group: {
        _id: "$formaPagamento",
        totalVendido: { $sum: "$totalPedido" },
        quantidadePedidos: { $sum: 1 }
      }
    },
    {
      $project: {
        _id: 0,
        forma_de_pagamento: "$_id",
        total_vendido: "$totalVendido",
        quantidade_de_pedidos: "$quantidadePedidos"
      }
    },
    { $sort: { total_vendido: -1 } }
  ]).toArray()
);

print("PROJETO AV2 FINALIZADO!");
