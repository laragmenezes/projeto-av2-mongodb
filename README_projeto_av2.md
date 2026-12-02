# Projeto AV2 - MongoDB / NoSQL

**Cenário:** E-commerce de Tecnologia e Hardware

## Como executar
1. Instale o MongoDB Community Server e o MongoDB for VS Code, se ainda não estiverem instalados.
2. Abra o VS Code e instale a extensão **MongoDB for VS Code**.
3. Clique no ícone do MongoDB na barra lateral e conecte-se à sua instância local (`mongodb://localhost:27017`) ou ao seu cluster Atlas.
4. Abra `projeto_av2.mongodb.js`.
5. Use o botão **Play** / **Run** do MongoDB Playground para executar o script inteiro.

## O que o projeto demonstra
- Banco `ProjetoAV2_TecnologiaDB` e coleções `Produtos`, `Pedidos`, `Carrinhos` e `Avaliacoes`.
- `insertOne()` e `insertMany()`, com 14 documentos distribuídos entre as quatro coleções.
- Documentos incorporados, arrays e variação de campos entre produtos (schema-less).
- Carrinhos abertos/abandonados e avaliações de clientes com campos opcionais.
- Consultas `find()` com `$gt`, `$lt`, `$in` e projeção.
- `updateOne()` com `$set`, `updateMany()` com `$set`, `updateOne()` com `$push` e `deleteOne()` com filtro.
- Dois pipelines com `$match`, `$group`, `$sum`, `$avg`, `$sort` e `$project`.

## Por que MongoDB?
O catálogo possui produtos com especificações técnicas diferentes. Em um modelo relacional, essas diferenças poderiam exigir tabelas auxiliares ou alterações frequentes no esquema; no MongoDB, cada produto guarda apenas os campos que fazem sentido para ele. Arrays e documentos incorporados representam naturalmente os itens dos carrinhos e pedidos e os dados do cliente, facilitando a leitura dessas informações relacionadas em conjunto. Para esse cenário de catálogo variável e crescimento horizontal, o modelo documental oferece mais flexibilidade; um modelo relacional continua sendo uma boa opção quando relações rígidas e transações entre muitas entidades são prioridade.

**Atenção:** o script usa identificadores fixos e deve ser executado uma vez em um banco vazio. Para executar novamente, apague somente o banco `ProjetoAV2_TecnologiaDB` no Compass/Atlas e rode o arquivo outra vez.
