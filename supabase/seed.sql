-- RO Store — Seed Data (test products)
-- Run after 001_initial_schema.sql

INSERT INTO public.products (title, slug, description, price, category, emulator, compatibility, images, video_url, file_path, is_active) VALUES
(
  'Custom Warper NPC',
  'custom-warper-npc',
  'NPC Warper completo com menu dinâmico, suporte a cidades customizadas e sistema de favoritos. Configuração via SQL sem necessidade de recompilar. Inclui interface visual com mapas e ícones.\n\n## Instalação\n1. Copie o arquivo `.txt` para a pasta `npc/custom/`\n2. Adicione `npc: npc/custom/warper.txt` no `scripts_custom.conf`\n3. Recarregue com `@reloadscript`',
  4990,
  'script_npc',
  'rathena',
  '{"install_type": "Script NPC (.txt)", "requirements": "rAthena 2024+", "hexed_date": null, "client_version": "Qualquer"}',
  ARRAY['https://placehold.co/800x450/1a1f27/19b8ff?text=Warper+NPC'],
  NULL,
  'products/custom-warper-npc.zip',
  true
),
(
  'Battleground Manager',
  'battleground-manager',
  'Sistema completo de Battleground com filas automáticas, ranking ELO, recompensas customizáveis e painel de estatísticas. Suporta múltiplos modos: Team Deathmatch, Capture the Flag e Conquest.\n\n## Instalação\n1. Copie os scripts para `npc/custom/bg/`\n2. Execute o SQL de tabelas auxiliares\n3. Configure os mapas no `battleground.conf`',
  7990,
  'script_npc',
  'hercules',
  '{"install_type": "Script NPC (.txt) + SQL", "requirements": "Hercules 2023+", "hexed_date": null, "client_version": "2021-11-03+"}',
  ARRAY['https://placehold.co/800x450/1a1f27/12c9d6?text=BG+Manager', 'https://placehold.co/800x450/1a1f27/22c55e?text=BG+Ranking'],
  NULL,
  'products/battleground-manager.zip',
  true
),
(
  'Anti-Cheat Plugin',
  'anti-cheat-plugin',
  'Plugin C++ de detecção de cheats com verificação de pacotes, anti-speedhack, anti-teleport hack e logging detalhado. Baixo impacto no desempenho do servidor. Configurável via `conf/anti_cheat.conf`.\n\n## Instalação\n1. Compile o plugin com `make plugin`\n2. Copie o `.so` / `.dll` para a pasta `plugins/`\n3. Adicione ao `plugin_list.txt`\n4. Reinicie o map-server',
  9990,
  'plugin_cpp',
  'rathena',
  '{"install_type": "Plugin C++ (.dll/.so)", "requirements": "GCC 9+ ou MSVC 2019+, rAthena 2024+", "hexed_date": "2021-11-03", "client_version": "2021-11-03+"}',
  ARRAY['https://placehold.co/800x450/1a1f27/ef4444?text=Anti-Cheat', 'https://placehold.co/800x450/1a1f27/f59e0b?text=Detection+Log'],
  'https://www.youtube.com/watch?v=dQw4w9WgXcQ',
  'products/anti-cheat-plugin.zip',
  true
),
(
  'Custom Job System',
  'custom-job-system',
  'Plugin que adiciona classes customizadas ao servidor com skills únicas, sprites dedicados e árvore de evolução configurável. Suporta até 50 jobs customizados com balanceamento independente.\n\n## Instalação\n1. Compile com o source do rAthena\n2. Configure jobs em `db/custom_jobs.yml`\n3. Adicione sprites no client',
  5990,
  'plugin_cpp',
  'rathena',
  '{"install_type": "Plugin C++ (source patch)", "requirements": "GCC 9+, rAthena 2024+, source access", "hexed_date": "2021-11-03", "client_version": "2021-11-03+"}',
  ARRAY['https://placehold.co/800x450/1a1f27/a855f7?text=Custom+Jobs', 'https://placehold.co/800x450/1a1f27/19b8ff?text=Skill+Tree'],
  NULL,
  'products/custom-job-system.zip',
  true
),
(
  'HD Monster Sprites Pack',
  'hd-monster-sprites-pack',
  'Pack com 120+ sprites de monstros remasterizados em alta definição. Compatível com qualquer emulador. Inclui sprites de ataque, idle, morte e cast. Drop-in replacement dos sprites originais.\n\n## Instalação\n1. Extraia o conteúdo na pasta `data/` do client\n2. Substitua os sprites originais\n3. Reinicie o client',
  1990,
  'visual_mod',
  'both',
  '{"install_type": "Client-side (sprites)", "requirements": "Nenhum (client-side)", "hexed_date": null, "client_version": "Qualquer"}',
  ARRAY['https://placehold.co/800x450/1a1f27/22c55e?text=HD+Sprites', 'https://placehold.co/800x450/1a1f27/12c9d6?text=Monster+Pack', 'https://placehold.co/800x450/1a1f27/f59e0b?text=Before+After'],
  'https://www.youtube.com/watch?v=dQw4w9WgXcQ',
  'products/hd-monster-sprites.zip',
  true
);
