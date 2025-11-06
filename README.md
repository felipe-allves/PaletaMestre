# PaletaMestre

Gerador de paletas de cores harmoniosas desenvolvido em React. Permite criar combinações de cores perfeitas em segundos, com diferentes tipos de harmonia cromática, exportação em múltiplos formatos e interface intuitiva.

## 🎨 Funcionalidades

* **Geração de Paletas**: Crie paletas de 5 cores com diferentes tipos de harmonia
* **Tipos de Harmonia**:
  - Aleatória
  - Monocromática
  - Análoga
  - Complementar
  - Tríade
  - Quadrada
* **Controles por Cor**:
  - Trancar/destrancar cores individuais
  - Copiar código HEX com um clique
  - Contraste automático de texto (claro/escuro)
* **Histórico**: Navegue entre paletas geradas (voltar/avançar)
* **Exportação**: Exporte suas paletas em múltiplos formatos:
  - CSS (variáveis)
  - Tailwind (config)
  - JSON
* **Interface Moderna**:
  - Tema claro/escuro
  - Design responsivo (mobile e desktop)
  - Atalho de teclado (barra de espaço para gerar)

## 🚀 Pré-requisitos

* Node.js 18.x ou superior
* npm ou yarn

## 📦 Instalação

1. Clone o repositório:

```bash
git clone https://github.com/felipe-allves/paletamestre.git
cd paletamestre
```

2. Instale as dependências:

```bash
npm install
```

## 💻 Como usar

### Desenvolvimento

Execute o servidor de desenvolvimento:

```bash
npm run dev
```

O projeto estará disponível em `http://localhost:5173`

### Build para produção

```bash
npm run build
```

### Preview da build

```bash
npm run preview
```

### Lint

```bash
npm run lint
```

## 📁 Estrutura do projeto

```
paletamestre/
│
├─ src/
│  ├─ components/        # Componentes reutilizáveis
│  │  ├─ Button.jsx
│  │  ├─ ExportModal.jsx
│  │  ├─ Footer.jsx
│  │  ├─ HarmonyDropdown.jsx
│  │  ├─ Header.jsx
│  │  ├─ Layout.jsx
│  │  └─ ToolsDropdown.jsx
│  ├─ contexts/          # Contextos React
│  │  └─ ThemeContext.jsx
│  ├─ pages/             # Páginas da aplicação
│  │  ├─ Home.jsx
│  │  └─ Generator.jsx
│  ├─ utils/             # Funções utilitárias
│  │  └─ colorHarmony.js
│  ├─ App.jsx            # Componente principal
│  ├─ main.jsx           # Ponto de entrada
│  └─ index.css          # Estilos globais
│
├─ public/                # Arquivos estáticos
├─ index.html
├─ package.json
├─ vite.config.js
├─ tailwind.config.js
└─ README.md
```

## 🎯 Como usar a aplicação

1. **Acesse a página inicial**: Visualize o preview e clique em "Gerar paletas agora"
2. **Escolha o tipo de harmonia**: Use o dropdown para selecionar o tipo desejado
3. **Gere paletas**: Pressione a barra de espaço ou clique em "Gerar"
4. **Tranque cores**: Clique no ícone de cadeado para manter cores que você gostou
5. **Copie cores**: Clique no ícone de copiar para copiar o código HEX
6. **Navegue no histórico**: Use as setas para voltar/avançar entre paletas geradas
7. **Exporte**: Clique em "Exportar" para copiar o código no formato desejado

## 🛠️ Tecnologias utilizadas

* **React 19** - Biblioteca JavaScript para interfaces
* **Vite** - Build tool e dev server
* **React Router DOM** - Roteamento
* **Tailwind CSS** - Framework CSS utilitário
* **React Hot Toast** - Notificações toast
* **React Icons** - Biblioteca de ícones

## 🎨 Tipos de Harmonia

### Aleatória
Cores totalmente aleatórias, sem relação entre si.

### Monocromática
Mesma matiz, variando saturação e luminosidade. Ideal para designs elegantes e minimalistas.

### Análoga
Cores adjacentes no círculo cromático (±30°). Criam harmonia suave e natural.

### Complementar
Cores opostas no círculo cromático (180°). Alto contraste e impacto visual.

### Tríade
Três cores espaçadas igualmente (120°). Equilibrio e vivacidade.

### Quadrada
Quatro cores formando retângulo (90°). Rico e variado, mantendo harmonia.

## 📝 Boas práticas aplicadas

* **Clean Code**: Código limpo, modular e bem organizado
* **Nomes descritivos**: Variáveis e funções com nomes claros
* **Separação de responsabilidades**: Componentes, páginas, utils e contexts bem separados
* **Reutilização**: Componentes reutilizáveis e funções utilitárias
* **Responsividade**: Design adaptável para mobile e desktop
* **Acessibilidade**: Uso de aria-labels e contraste adequado

## 🔮 Funcionalidades futuras

* Extração de cores de imagens
* Salvamento de paletas favoritas
* Compartilhamento de paletas
* Editor de cores individual
* Exportação em mais formatos (SCSS, LESS, etc.)

## 📄 Licença

[MIT License](LICENSE) – Projeto pessoal desenvolvido por **Felipe Alves** (GitHub: [felipe-allves](https://github.com/felipe-allves)).  
Uso livre para fins educacionais e comerciais.

## 👤 Autor

**Felipe Alves**

* GitHub: [@felipe-allves](https://github.com/felipe-allves)
* LinkedIn: [felipe-allves](https://www.linkedin.com/in/felipe-allves)
* E-mail: [Felipealves1484@gmail.com](mailto:felipealves1484@gmail.com)

---

⭐ Se este projeto foi útil para você, considere dar uma estrela no repositório!