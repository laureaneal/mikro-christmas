# Mikro Christmas
Carta natalina interativa em React, Vite e Three.js. Sem backend.

## Estrutura
- `src/App.jsx`: interface e sequência da carta.
- `src/components/ChristmasScene.jsx`: árvore e cena 3D.
- `src/audio/christmasMusic.js`: trilha natalina gerada no navegador.
- `src/styles/main.css`: estilos da página.
- `src/main.jsx`: ponto de entrada do React.

## Executar
Instale Node.js 22 LTS ou superior. Extraia o ZIP, abra a pasta no VS Code e execute no terminal:

```sh
npm install
npm run dev
```
Abra o endereço exibido no terminal. Para publicar: `npm run build` gera `dist`. Na Vercel, selecione Vite.

A árvore é uma ilustração procedural em 3D e requer WebGL. A faixa usa o MP3 em `src/audio/` e toca apenas os primeiros 20 segundos. A mensagem fica em `src/App.jsx`; estilos e cores ficam em `src/styles/main.css`.
