# CLAUDE.md — Guia do Projetor

Aqui ficam só o site, o banco de projetores (`conhecimento/produtos/`) e a fila (`pauta/`). A máquina, as regras e a memória dos chats ficam em `../maquina-artigos` (GitHub `z1k4hcompanyllc1-dot/pixelsetup`).

**Antes de mexer, leia `../maquina-artigos/CLAUDE.md` e `../maquina-artigos/conhecimento/DIARIO.md`. As regras de lá valem aqui.** Ao terminar, registre no DIARIO de lá.

- Gerar o site: `npm run build`, depois `node scripts/checar-links.mjs`.
- O robô e o painel da VPS também fazem commits aqui: `git pull --rebase` antes de enviar.
- Ficha do blog: `../maquina-artigos/conhecimento/blogs/guiadoprojetor.json`. Fatos oficiais: `../maquina-artigos/conhecimento/fatos/guiadoprojetor/`.
