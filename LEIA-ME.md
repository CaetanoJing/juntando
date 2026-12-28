# Meta 2027 — versão 2.4

## Atualizar sem perder dados
1. Extraia o ZIP. Envie todos os arquivos para a mesma pasta e repositório publicados anteriormente, substituindo os antigos. Não crie uma subpasta. Confirme que `recuperar.html`, `index.html`, `sw.js` e o manifesto estão disponíveis.
2. Aguarde a conclusão da publicação no GitHub Pages. Feche todas as janelas do aplicativo e abra novamente o endereço original, com internet.
3. Se continuar travado, abra `recuperar.html` na mesma pasta publicada (por exemplo, `https://usuario.github.io/meta2027/recuperar.html`). Tente exportar os registros existentes e depois reparar o cache. Feche as outras janelas e reabra o aplicativo.
4. Não apague os dados do site, não desinstale e não troque o endereço publicado. Os registros são locais e dependem da origem e do navegador/perfil.

## Alterações
- Interface, estilos e lógica do aplicativo integrados ao HTML para impedir mistura de versões dos scripts no carregamento.
- Service Worker atualizado: instalação verifica os recursos, navegação procura a versão atual na rede, fallback offline usa o HTML completo.
- Limites de tempo nas operações de armazenamento e mensagem de erro com opção de recuperação, sem reiniciar ou sobrescrever registros inválidos na inicialização.
- O mesmo banco IndexedDB `Meta2027`, store `app` e chave `meta2027-state-v1` são usados. O backup de formato 1 continua compatível; a migração para formato 2 preserva o saldo.
- Todas as metas continuam com sequência contínua e complemento separado quando necessário. Para R$ 10 mil: 1 a 140 + R$ 130.

## Validação
Sintaxe JavaScript, 99.901 metas inteiras (R$ 100 a R$ 100.000), abertura e navegação em Chromium com armazenamento local simulado, registro do 11 e complemento e migração de exemplo validados. Teste real de IndexedDB, instalação e offline na publicação precisa ser realizado no aparelho; o ambiente bloqueia a navegação por HTTP local.
