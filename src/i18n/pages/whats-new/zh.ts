import type { WhatsNewDictionary } from './types';

export const zh: WhatsNewDictionary = {
  meta: {
    title: '更新日志 – Magic Notebook',
    desc: 'Magic Notebook 的版本更新记录。',
  },

  page: {
    title: '更新日志',
    versionLabel: '版本',
  },

  legend: [
    {
      tone: 'new',
      label: '新功能',
      shortLabel: '新增',
    },
    {
      tone: 'improvement',
      label: '优化',
      shortLabel: '优化',
    },
    {
      tone: 'fix',
      label: '修复',
      shortLabel: '修复',
    },
  ],

  releases: [
    {
      date: '2026年12月15日',
      version: '1.4.0',
      items: [
        {
          tone: 'improvement',
          text: '全新设计的迷你记事本。 它不再只是通过系统托盘或菜单栏打开的主应用，而是一个专为快速记录设计的独立窗口。无需离开当前应用，即可随时记录灵感。需要进一步编辑时，可以在主窗口中继续处理同一份笔记。',
        },
        {
          tone: 'new',
          text: '快速访问文档。 随时查看不同项目和日常事务中共用的笔记。无论当前选择哪个工作文件夹，都可以通过侧边栏和迷你记事本访问这些文档。',
        },
        {
          tone: 'new',
          text: '两种界面尺寸。 在设置中选择“标准”或“大号”，即可调整界面文字和图标的大小。文档正文的文字大小保持不变。',
        },
        {
          tone: 'improvement',
          text: '已打开文档列表移至新位置。 Magic Notebook 使用下拉列表而非横向标签页来展示已打开的文档。现在，你可以通过底部栏中的独立菜单访问该列表。',
        },
        {
          tone: 'new',
          text: '浮动格式工具栏。 可显示在选中的文本旁边。你可以在设置中启用它，也可以继续使用底部栏中熟悉的格式菜单。',
        },
      ],
      images: [
        '2026-12-06-mini-notebook',
        '2026-12-06-files',
        '2026-12-06-floating-toolbar',
      ],
    },
    {
      date: '2026 年 10 月 1 日',
      version: '1.3.1',
      items: [
        { tone: 'new', text: '新增 Mac App Store 版本。' },
        { tone: 'fix', text: '小幅修复和界面改进。' },
      ],
    },
    {
      date: '2026 年 8 月 19 日',
      version: '1.3.0',
      items: [
        { tone: 'new', text: '新增紧凑模式：可将应用最小化到时钟旁的系统托盘，随时都能快速打开。' },
      ],
      images: [
        '2026-08-18-macos-settings',
        '2026-08-18-macos-doc',
        '2026-08-18-windows-settings',
        '2026-08-18-windows-doc',
      ],
    },
    {
      date: '2026 年 8 月 4 日',
      version: '1.2.0',
      items: [
        { tone: 'new', text: '现在可以按小标题折叠长文档的各个部分。' },
        { tone: 'new', text: '新增代码编辑器风格的主题。' },
        { tone: 'improvement', text: '现在可以从任何可访问的文件夹打开文档。' },
        { tone: 'improvement', text: '阅读时工具栏会自动隐藏，需要时会再次出现。' },
        { tone: 'improvement', text: '应用现在运行更快、响应更灵敏。' },
        { tone: 'improvement', text: '改进了 Windows 集成。' },
      ],
    },
    {
      date: '2026 年 6 月 26 日',
      version: '1.1.3',
      items: [
        { tone: 'new', text: 'Magic Notebook 现在已支持 Windows。' },
        { tone: 'improvement', text: '通过侧边栏创建文件现在更快、更稳定。' },
        { tone: 'fix', text: '修复了一些小问题。' },
      ],
    },
    {
      date: '2026 年 5 月 15 日',
      version: '1.1.1',

      items: [
        {
          tone: 'new',
          text: '现在可以使用舒适的可视化编辑器编写笔记。',
        },
        {
          tone: 'new',
          text: '支持 Word、Markdown 和纯文本文件。',
        },
        {
          tone: 'new',
          text: '支持标题、列表、链接等文本格式。',
        },
        {
          tone: 'new',
          text: '可以在文档中插入表格、图片和代码块。',
        },
        {
          tone: 'new',
          text: '支持从网页和 AI 聊天中粘贴内容，并保留表格和图片。',
        },
        {
          tone: 'new',
          text: '支持当前文档内搜索。',
        },
        {
          tone: 'new',
          text: '所有修改都会自动保存。',
        },
        {
          tone: 'new',
          text: '可以直接打开电脑中的文件夹，并在应用内管理文件。',
        },
        {
          tone: 'new',
          text: '支持创建、移动和重命名笔记与文件夹。',
        },
        {
          tone: 'new',
          text: '支持排序与搜索，快速查找文件。',
        },
        {
          tone: 'new',
          text: '可以直接从 Finder 打开文件。',
        },
        {
          tone: 'new',
          text: '支持设置语言、浅色 / 深色主题以及开发者模式。',
        },
        {
          tone: 'new',
          text: '应用内提供快速帮助。',
        },
        {
          tone: 'new',
          text: '开发者可在可视化模式与 Markdown 模式之间切换。',
        },
      ],
    },
  ],
};
