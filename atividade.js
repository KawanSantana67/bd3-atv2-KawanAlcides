use("BD3-NoSQL-Produtos");

db.getCollection("bd3-nosql-atv7").drop();

db.createCollection("bd3-nosql-atv7");

db.getCollection("bd3-nosql-atv7").insertMany([
  { cod_produto: 1, nome_produto: "Notebook", desc_produto: "Notebook para estudos", valor: 950.00 },
  { cod_produto: 2, nome_produto: "Mouse", desc_produto: "Mouse óptico USB", valor: 120.00 },
  { cod_produto: 3, nome_produto: "Teclado", desc_produto: "Teclado mecânico", valor: 200.00 },
  { cod_produto: 4, nome_produto: "Monitor", desc_produto: "Monitor 24 polegadas", valor: 800.00 },
  { cod_produto: 5, nome_produto: "Celular", desc_produto: "Smartphone Android", valor: 1000.00 },
  { cod_produto: 6, nome_produto: "Fone de ouvido", desc_produto: "Fone com cancelamento de ruído", valor: 300.00 },
  { cod_produto: 7, nome_produto: "Cadeira Gamer", desc_produto: "Cadeira ergonômica", valor: 700.00 },
  { cod_produto: 8, nome_produto: "Mesa", desc_produto: "Mesa para escritório", valor: 450.00 },
  { cod_produto: 9, nome_produto: "HD Externo", desc_produto: "Armazenamento 1TB", valor: 600.00 },
  { cod_produto: 10, nome_produto: "Pen Drive", desc_produto: "Pen drive 64GB", valor: 150.00 }
]);

db.getCollection("bd3-nosql-atv7").find({ valor: { $gt: 700 } });

db.getCollection("bd3-nosql-atv7").find({ valor: { $lt: 450 } });

db.getCollection("bd3-nosql-atv7").find({ valor: { $gte: 500, $lte: 950 } });