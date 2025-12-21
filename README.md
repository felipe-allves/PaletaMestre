<div align="center">

# PaletaMestre

### Gerador de paletas de cores harmoniosas para designers e desenvolvedores

[![Netlify Status](https://api.netlify.com/api/v1/badges/63ef4931-424f-4a4b-80f3-0b2b58985118/deploy-status)](https://app.netlify.com/projects/paletamestre/deploys)
[![React](https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=white)](https://react.dev/)
[![Vite](https://img.shields.io/badge/Vite-5-646CFF?logo=vite&logoColor=white)](https://vitejs.dev/)
[![Tailwind](https://img.shields.io/badge/Tailwind-3-06B6D4?logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)
[![License](https://img.shields.io/badge/License-MIT-green.svg)](LICENSE)

[Ver Demo](https://paletamestre.netlify.app) • [Design no Behance](https://www.behance.net/gallery/238072243/Design-PaletaMestre/modules/1369821289) • [Figma](https://www.figma.com/design/apIbybqmkLtJ2EfzuMVIGL/PaletaMestre?node-id=0-1&t=9rYFREKc5B7Vv3BV-1)

</div>

---

## Demonstração

![Demo PaletaMestre](./public/demonstracao.gif)

---

## Por que criei isso?

Trabalhando com projetos front-end, percebi que escolher paletas de cores harmoniosas era mais demorado do que deveria. Ferramentas como Coolors são ótimas, mas faltava algo específico:

**O problema:**
- Perdia 15-20min por projeto só escolhendo cores
- Quando achava uma cor boa, tinha que gerar tudo de novo
- Precisava copiar código HEX um por um
- Exportar pra Tailwind era manual e sujeito a erros

**A solução:** <br>
PaletaMestre resolve tudo isso com uma interface intuitiva que transforma a escolha de cores em um processo de **segundos**, não minutos.

---

## Diferenciais

### Lock Individual de Cores
Encontrou uma cor perfeita? Trava ela e gera o resto da paleta ao redor. Simples assim.

### Export Direto para Código
Copia e cola direto no seu projeto:
- **CSS Variables** → `--color-primary: #FF6B6B`
- **Tailwind Config** → Pronto pra usar no `tailwind.config.js`
- **JSON** → Pra usar onde quiser

### 6 Tipos de Harmonia Cromática
Não precisa ser designer pra entender. Cada tipo vem com explicação visual:
- **Aleatória** → Combinações inesperadas e criativas
- **Monocromática** → Mesma matiz, variando luminosidade
- **Análoga** → Cores vizinhas no círculo cromático (±30°)
- **Complementar** → Cores opostas, máximo contraste
- **Tríade** → 3 cores espaçadas em 120°
- **Quadrada** → 4 cores formando retângulo perfeito

### Atalhos de Teclado
Aperta **ESPAÇO** pra gerar nova paleta. Rapidez no workflow.

### 100% Responsivo
Funciona perfeitamente no celular, tablet ou desktop.

---

## Tecnologias

- **React 19** → Última versão com novos hooks
- **Vite** → Build ultrarrápido
- **Tailwind CSS** → Estilização utilitária
- **React Router DOM** → Navegação entre páginas
- **React Hot Toast** → Notificações elegantes
- **React Icons** → Ícones consistentes
- **Context API** → Gerenciamento de estado global (tema, paletas)

---

## Como rodar localmente
```bash
# Clone o repositório
git clone https://github.com/felipe-allves/paletamestre.git

# Entre na pasta
cd paletamestre

# Instale as dependências
npm install

# Rode o projeto
npm run dev

# Acesse http://localhost:5173
```

---

# Estrutura do Projeto
```
paletamestre/
├── src/
│   ├── components/          # Componentes reutilizáveis
│   │   ├── Button.jsx       # Botões padronizados
│   │   ├── ExportModal.jsx  # Modal de exportação
│   │   ├── Header.jsx       # Cabeçalho com navegação
│   │   └── ...
│   ├── contexts/            # Gerenciamento de estado
│   │   └── ThemeContext.jsx # Dark/Light mode
│   ├── pages/               # Páginas da aplicação
│   │   ├── Home.jsx         # Landing page
│   │   └── Generator.jsx    # Gerador de paletas
│   ├── utils/               # Funções auxiliares
│   │   └── colorHarmony.js  # Algoritmos de harmonia
│   ├── App.jsx
│   └── main.jsx
├── public/
└── package.json
```

---

## Desafios Técnicos

### 1. Algoritmos de Harmonia Cromática
Implementar os 6 tipos de harmonia exigiu conversões precisas entre espaços de cor (RGB ↔ HSL) e aplicação de fórmulas matemáticas baseadas no círculo cromático.

**Exemplo - Harmonia Análoga:**
```javascript
// Cores adjacentes: ±30° no círculo cromático
const analogousColors = [
  baseHue,
  (baseHue + 30) % 360,
  (baseHue - 30 + 360) % 360
];
```

### 2. Contraste Automático de Texto
Para garantir legibilidade, implementei cálculo de contraste baseado em luminância relativa. Cores claras recebem texto escuro e vice-versa.

### 3. Bug de Estado no Histórico
Enfrentei um bug onde após 4 mudanças de harmonia, a paleta parava de atualizar. A solução foi refatorar o sistema de histórico usando `useReducer` ao invés de múltiplos `useState`, garantindo imutabilidade correta.

### 4. Performance na Geração
Com locks individuais + histórico + 6 tipos de harmonia, precisei otimizar os re-renders usando `useMemo` e `useCallback` nas funções de geração.

---

## Design

O design foi criado no Figma com foco em:
- **Minimalismo** → Interface limpa sem distrações
- **Acessibilidade** → Contraste WCAG 2.1 AA
- **Responsividade** → Mobile-first approach

🔗 [Ver projeto no Behance](https://www.behance.net/gallery/238072243/Design-PaletaMestre/modules/1369821289)  
🔗 [Abrir no Figma](https://www.figma.com/design/apIbybqmkLtJ2EfzuMVIGL/PaletaMestre?node-id=0-1&t=9rYFREKc5B7Vv3BV-1)

---

## Roadmap

Funcionalidades planejadas para as próximas versões:

- [ ] **Extração de cores de imagem** (upload de foto)
- [ ] **Salvar paletas favoritas** (localStorage)
- [ ] **Compartilhamento de paletas** (URL única)
- [ ] **Editor de cores individuais** (ajuste fino)
- [ ] **Análise de acessibilidade** (WCAG score)
- [ ] **Exportação SCSS/LESS** (pré-processadores)
- [ ] **Sugestões baseadas em branding** (upload de logo)

---

## Contribuindo

Contribuições são bem-vindas! Sinta-se à vontade para:

1. Fazer fork do projeto
2. Criar uma branch (`git checkout -b feature/NovaFuncionalidade`)
3. Commit suas mudanças (`git commit -m 'Adiciona nova funcionalidade'`)
4. Push pra branch (`git push origin feature/NovaFuncionalidade`)
5. Abrir um Pull Request

---

## Estatísticas

**Desenvolvimento:** 2 semanas de trabalho focado  
**Paletas geradas:** +1000 (e contando)  
**Linhas de código:** ~2.5k  
**Compatibilidade:** Chrome, Firefox, Safari, Edge

---

## Licença

Este projeto está sob a licença MIT. Veja o arquivo [LICENSE](LICENSE) para mais detalhes.

---

## Autor

**Felipe Alves**

Desenvolvedor Front-End apaixonado por criar ferramentas que resolvem problemas reais.

[![LinkedIn](https://img.shields.io/badge/-LinkedIn-0077B5?logo=linkedin&logoColor=white)](https://linkedin.com/in/felipe-allves)
[![GitHub](https://img.shields.io/badge/-GitHub-181717?logo=github&logoColor=white)](https://github.com/felipe-allves)
[![Portfolio](https://img.shields.io/badge/-Portfolio-FF6B6B?logo=google-chrome&logoColor=white)](https://felipe-allves.netlify.app/)
[![Email](https://img.shields.io/badge/-Email-D14836?logo=gmail&logoColor=white)](mailto:felipealves1484@gmail.com)

---

<div align="center">

### ⭐ Se este projeto foi útil, considere dar uma estrela!

**Feito com 💙 e muito ☕**

</div>