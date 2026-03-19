const express = require('express');
const app = express();

app.use(express.json());

// Simulação de um banco de dados (em memória) de produtos
let Produtos = [
    { id: 1, name: 'Gabinete', preco: 500, estoque: 10, categoria: 'Hardware', local: 'Prateleira A1'},
    { id: 2, name: 'Processador', preco: 1000, estoque: 5, categoria: 'Hardware', local: 'Prateleira A2' },
    { id: 3, name: 'Placa Mãe', preco: 800, estoque: 8, categoria: 'Hardware', local: 'Prateleira A3' },
    { id: 4, name: 'Cooler', preco: 200, estoque: 15, categoria: 'Hardware', local: 'Prateleira A4' },
    { id: 5, name: 'Teclado', preco: 150, estoque: 20, categoria: 'Periféricos', local: 'Prateleira B1' },
 ];

 // Rota GET para buscar todos os produtos
app.get('/produtos', (req, res) => {
    res.json(Produtos);  // Retorna os produtos em formato JSON
 });

 // Rota GET para buscar um determinando produto por ID
app.get('/produtos/:id', (req, res) => {
// const { id } = req.params; // Extrai o índice da URL
const Produto = Produtos.find(u => u.id === parseInt(req.params.id));// Busca o produto pelo ID
if (!Produto) return res.status(404).send('produto não encontrado');  // Retorna 404 se o produto não existir
     res.json(Produto);  // Retorna o produto encontrado em formato JSON
 })  

 // Rota POST para criar um novo usuário
app.post('/produtos', (req, res) => {
const newProduto = { id: Produtos.length + 1, name: req.body.name };  // Cria um novo produto
 Produtos.push(newProduto);  // Adiciona o novo produto à lista
 res.status(201).json(newProduto); });  // Retorna o novo produto criado em formato JSON