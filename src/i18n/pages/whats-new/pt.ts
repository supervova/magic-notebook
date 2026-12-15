import type { WhatsNewDictionary } from './types';

export const pt: WhatsNewDictionary = {
  meta: {
    title: 'Novidades – Magic Notebook',
    desc: 'Histórico de atualizações do Magic Notebook.',
  },

  page: {
    title: 'Novidades',
    versionLabel: 'Versão',
  },

  legend: [
    {
      tone: 'new',
      label: 'novo',
      shortLabel: 'N',
    },
    {
      tone: 'improvement',
      label: 'melhorado',
      shortLabel: 'M',
    },
    {
      tone: 'fix',
      label: 'corrigido',
      shortLabel: 'C',
    },
  ],

  releases: [
    {
      date: '15 de dezembro de 2026',
      version: '1.4.0',
      items: [
        {
          tone: 'improvement',
          text: 'Mini bloco de notas renovado. Não é mais apenas o aplicativo principal aberto pela área de notificação ou pela barra de menus. Agora ele tem uma janela própria, pensada para anotações rápidas sem sair do aplicativo que você está usando. Quando precisar trabalhar melhor no texto, basta continuar editando a mesma nota na janela principal.',
        },
        {
          tone: 'new',
          text: 'Documentos de acesso rápido. Tenha sempre à mão as anotações úteis para diferentes projetos e atividades do dia a dia. Elas estão disponíveis na barra lateral e no mini bloco de notas, independentemente da pasta de trabalho aberta.',
        },
        {
          tone: 'new',
          text: 'Dois tamanhos de interface. Escolha «Normal» ou «Grande» nas configurações para ajustar o tamanho do texto e dos ícones da interface. O tamanho do texto nos documentos permanece o mesmo.',
        },
        {
          tone: 'improvement',
          text: 'Novo local para os documentos abertos. Em vez de abas horizontais, o Magic Notebook utiliza uma lista suspensa de documentos abertos. Agora ela tem um menu próprio, acessível pela barra inferior.',
        },
        {
          tone: 'new',
          text: 'Barra de formatação flutuante. Ela pode aparecer ao lado do texto selecionado. Ative-a nas configurações ou continue usando os menus de formatação habituais na barra inferior.',
        },
      ],
      images: [
        '2026-12-06-mini-notebook',
        '2026-12-06-files',
        '2026-12-06-floating-toolbar',
      ],
    },
    {
      date: '1º de outubro de 2026',
      version: '1.3.1',
      items: [
        { tone: 'new', text: 'Adicionada uma versão para a Mac App Store.' },
        { tone: 'fix', text: 'Pequenas correções e melhorias na interface.' },
      ],
    },
    {
      date: '19 de agosto de 2026',
      version: '1.3.0',
      items: [
        {
          tone: 'new',
          text: 'Adicionado o modo compacto: o aplicativo pode ser minimizado para a área de notificação ao lado do relógio, ficando sempre à mão.',
        },
      ],
      images: [
        '2026-08-18-macos-settings',
        '2026-08-18-macos-doc',
        '2026-08-18-windows-settings',
        '2026-08-18-windows-doc',
      ],
    },
    {
      date: '4 de agosto de 2026',
      version: '1.2.0',
      items: [
        { tone: 'new', text: 'Recolha seções de documentos extensos por subtítulo.' },
        { tone: 'new', text: 'Adicionado um tema inspirado em um editor de código.' },
        { tone: 'improvement', text: 'Agora você pode abrir documentos de qualquer pasta acessível.' },
        {
          tone: 'improvement',
          text: 'A barra de ferramentas se oculta durante a leitura e retorna quando necessário.',
        },
        { tone: 'improvement', text: 'O aplicativo agora está mais rápido e responsivo.' },
        { tone: 'improvement', text: 'A integração com o Windows foi aprimorada.' },
      ],
    },
    {
      date: '26 de junho de 2026',
      version: '1.1.3',
      items: [
        { tone: 'new', text: 'Magic Notebook agora está disponível para Windows.' },
        {
          tone: 'improvement',
          text: 'Criar arquivos pela barra lateral ficou mais rápido e estável.',
        },
        { tone: 'fix', text: 'Corrigidos alguns pequenos erros.' },
      ],
    },
    {
      date: '15 de maio de 2026',
      version: '1.1.1',

      items: [
        {
          tone: 'new',
          text: 'Edite notas em um editor visual simples e confortável.',
        },
        {
          tone: 'new',
          text: 'Trabalhe com arquivos Word, Markdown ou texto simples.',
        },
        {
          tone: 'new',
          text: 'Formate seus textos com títulos, listas, links e outros elementos familiares.',
        },
        {
          tone: 'new',
          text: 'Insira tabelas, imagens e blocos de código nas suas notas.',
        },
        {
          tone: 'new',
          text: 'Cole conteúdo de outras fontes — páginas da web ou chats de IA — mantendo tabelas e imagens.',
        },
        {
          tone: 'new',
          text: 'Pesquise texto no documento atual.',
        },
        {
          tone: 'new',
          text: 'As alterações são salvas automaticamente.',
        },
        {
          tone: 'new',
          text: 'Abra pastas do seu computador e trabalhe diretamente com arquivos dentro do aplicativo.',
        },
        {
          tone: 'new',
          text: 'Crie novas notas e pastas, renomeie e mova tudo facilmente.',
        },
        {
          tone: 'new',
          text: 'Encontre arquivos mais rápido com ordenação e busca por nome.',
        },
        {
          tone: 'new',
          text: 'Abra arquivos diretamente no Finder.',
        },
        {
          tone: 'new',
          text: 'Personalize o aplicativo: idioma, tema claro ou escuro e modo desenvolvedor.',
        },
        {
          tone: 'new',
          text: 'Se algo não estiver claro, basta abrir a ajuda rápida integrada.',
        },
        {
          tone: 'new',
          text: 'Desenvolvedores podem alternar entre visualização visual e Markdown durante o trabalho.',
        },
      ],
    },
  ],
};
