# 🚀 Projeto React Router - Website Multi-Páginas

## 📌 Sobre o Projeto

Este projeto foi desenvolvido com o objetivo de praticar e demonstrar o uso de **roteamento em aplicações React** utilizando a biblioteca **React Router DOM**.

A aplicação simula um website com múltiplas páginas, incluindo navegação entre rotas, layout compartilhado, carregamento otimizado e tratamento de rotas inválidas.

---

## 🎯 Objetivos da Atividade

* Configurar e utilizar o **React Router**
* Criar múltiplas páginas em React
* Implementar navegação entre rotas
* Trabalhar com **componentes de layout reutilizáveis**
* Melhorar performance com **Lazy Loading e Suspense**
* Tratar rotas inválidas (Página 404)
* Utilizar **parâmetros de URL dinâmicos**

---

## 🛠️ Tecnologias Utilizadas

* React
* Vite
* React Router DOM
* JavaScript
* CSS

---

## 📂 Estrutura do Projeto

```
src/
│
├── components/
│   ├── Header.jsx
│   ├── Footer.jsx
│   ├── Sidebar.jsx
│   └── Layout.jsx
│
├── pages/
│   ├── Home.jsx
│   ├── About.jsx
│   ├── Contact.jsx
│   ├── UserProfile.jsx
│   └── NotFound.jsx
│
├── App.jsx
├── main.jsx
└── index.css
```

---

## ⚙️ Funcionalidades

### 🔹 Navegação entre páginas

* Home
* About
* Contact

### 🔹 Layout compartilhado

* Header com menu de navegação
* Sidebar lateral
* Footer

### 🔹 Rotas dinâmicas

* Página de usuário com parâmetro:

```
/user/:id
```

### 🔹 Tratamento de erros

* Página 404 para rotas inexistentes

### 🔹 Performance

* Implementação de **Lazy Loading**
* Uso de **React.Suspense**

---

## ▶️ Como Executar o Projeto

### 1. Clone o repositório

```
git clone https://github.com/SEU-USUARIO/SEU-REPOSITORIO.git
```

### 2. Acesse a pasta

```
cd SEU-REPOSITORIO
```

### 3. Instale as dependências

```
npm install
```

### 4. Execute o projeto

```
npm run dev
```

### 5. Acesse no navegador

```
http://localhost:5173
```

---

## 🌐 Exemplos de Rotas

| Rota             | Descrição         |
| ---------------- | ----------------- |
| `/`              | Página inicial    |
| `/about`         | Sobre             |
| `/contact`       | Contato           |
| `/user/1`        | Perfil do usuário |
| `/qualquer-rota` | Página 404        |

---

## 📸 Demonstração

*(Adicione aqui prints do seu projeto)*

---

## 📚 Aprendizados

Durante o desenvolvimento deste projeto, foram adquiridos conhecimentos sobre:

* Estruturação de aplicações React
* Gerenciamento de rotas
* Organização de componentes
* Otimização de performance
* Boas práticas de desenvolvimento frontend

---

## 👨‍💻 Autor

**Matheus Chimendes**
Desenvolvedor Front-End | React | Next.js | TypeScript

---

## 📌 Observações

Este projeto foi desenvolvido como atividade acadêmica com foco em aprendizado prático sobre roteamento em aplicações React.

---
