# Botafogo Glorioso — Next.js + Motion

Projeto da aula prática de Programação Web com Next.js (App Router), Tailwind CSS v4 e Motion.

## Como executar

1. Extraia o arquivo ZIP e abra a pasta `botafogo` no VS Code.
2. Instale as dependências:
   ```bash
   npm install
   ```
3. Inicie o servidor de desenvolvimento:
   ```bash
   npm run dev
   ```
4. Abra `http://localhost:3000` no navegador.
5. Para verificar os tipos de renderização (Static, SSG e SSR):
   ```bash
   npm run build
   ```

## Como trocar as imagens genéricas

Todas as 7 imagens estão na pasta `public/img/`. Basta substituir os arquivos mantendo **exatamente os mesmos nomes**:

- `public/img/alex-telles.jpg` — Imagem principal da abertura (Hero)
- `public/img/estadio.jpg` — Galeria (foto 1)
- `public/img/torcida.jpg` — Galeria (foto 2)
- `public/img/estadio-fachada.jpg` — Galeria (foto 3)
- `public/img/libertadores-2024.jpg` — Card e página da Libertadores 2024
- `public/img/brasileirao-2024.jpg` — Card e página do Brasileirão 2024
- `public/img/brasileirao-1995.jpg` — Card e página do Brasileirão 1995
