import type { WhatsNewDictionary } from './types';

export const ko: WhatsNewDictionary = {
  meta: {
    title: '업데이트 내역 – Magic Notebook',
    desc: 'Magic Notebook의 업데이트 기록.',
  },

  page: {
    title: '업데이트 내역',
    versionLabel: '버전',
  },

  legend: [
    {
      tone: 'new',
      label: '새 기능',
      shortLabel: '신규',
    },
    {
      tone: 'improvement',
      label: '개선',
      shortLabel: '개선',
    },
    {
      tone: 'fix',
      label: '수정',
      shortLabel: '수정',
    },
  ],

  releases: [
    {
      date: '2026년 12월 15일',
      version: '1.4.0',
      items: [
        {
          tone: 'improvement',
          text: '새롭게 바뀐 미니 노트. 이제 시스템 트레이나 메뉴 막대에서 기본 앱을 여는 방식이 아니라, 빠른 메모에 최적화된 독립적인 창으로 제공됩니다. 사용 중인 앱을 벗어나지 않고 떠오른 생각을 기록하세요. 본격적으로 글을 다듬고 싶을 때는 기본 창에서 같은 메모를 이어서 편집할 수 있습니다.',
        },
        {
          tone: 'new',
          text: '빠른 접근 문서. 여러 프로젝트와 일상적인 작업에 공통으로 필요한 메모를 언제든 확인하세요. 선택한 작업 폴더와 관계없이 사이드바와 미니 노트에서 접근할 수 있습니다.',
        },
        {
          tone: 'new',
          text: '두 가지 인터페이스 크기. 설정에서 ‘보통’ 또는 ‘크게’를 선택해 인터페이스의 글자와 아이콘 크기를 조절할 수 있습니다. 문서 본문의 글자 크기는 그대로 유지됩니다.',
        },
        {
          tone: 'improvement',
          text: '열린 문서 목록의 새로운 위치. Magic Notebook은 가로 탭 대신 열린 문서의 드롭다운 목록을 사용합니다. 이제 하단 막대에서 전용 메뉴를 열어 이 목록을 확인할 수 있습니다.',
        },
        {
          tone: 'new',
          text: '플로팅 서식 도구 모음. 선택한 텍스트 옆에 표시할 수 있습니다. 설정에서 이 기능을 켜거나 하단 막대의 기존 서식 메뉴를 계속 사용하세요.',
        },
      ],
      images: [
        '2026-12-06-mini-notebook',
        '2026-12-06-files',
        '2026-12-06-floating-toolbar',
      ],
    },
    {
      date: '2026년 10월 1일',
      version: '1.3.1',
      items: [
        { tone: 'new', text: 'Mac App Store 버전을 추가했습니다.' },
        { tone: 'fix', text: '사소한 오류 수정 및 인터페이스 개선.' },
      ],
    },
    {
      date: '2026년 8월 19일',
      version: '1.3.0',
      items: [
        {
          tone: 'new',
          text: '컴팩트 모드 추가: 앱을 시계 옆 시스템 트레이로 최소화해 언제든 빠르게 열 수 있습니다.',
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
      date: '2026년 8월 4일',
      version: '1.2.0',
      items: [
        { tone: 'new', text: '긴 문서의 섹션을 소제목별로 접을 수 있습니다.' },
        { tone: 'new', text: '코드 편집기 스타일의 테마를 추가했습니다.' },
        { tone: 'improvement', text: '이제 접근 가능한 모든 폴더에서 문서를 열 수 있습니다.' },
        { tone: 'improvement', text: '읽는 동안 도구 모음이 숨겨지고 필요할 때 다시 나타납니다.' },
        { tone: 'improvement', text: '앱이 더 빠르고 반응성이 좋아졌습니다.' },
        { tone: 'improvement', text: 'Windows 통합을 개선했습니다.' },
      ],
    },
    {
      date: '2026년 6월 26일',
      version: '1.1.3',
      items: [
        { tone: 'new', text: '이제 Windows에서도 Magic Notebook을 사용할 수 있습니다.' },
        {
          tone: 'improvement',
          text: '사이드바에서 파일을 만드는 작업이 더 빠르고 안정적으로 개선되었습니다.',
        },
        { tone: 'fix', text: '몇 가지 작은 오류를 수정했습니다.' },
      ],
    },
    {
      date: '2026년 5월 15일',
      version: '1.1.1',

      items: [
        {
          tone: 'new',
          text: '편안한 비주얼 에디터로 노트를 작성할 수 있습니다.',
        },
        {
          tone: 'new',
          text: 'Word, Markdown, 일반 텍스트 파일을 지원합니다.',
        },
        {
          tone: 'new',
          text: '제목, 목록, 링크 등으로 문서를 서식 지정할 수 있습니다.',
        },
        {
          tone: 'new',
          text: '표, 이미지, 코드 블록을 문서에 추가할 수 있습니다.',
        },
        {
          tone: 'new',
          text: '웹페이지와 AI 채팅에서 표와 이미지를 유지한 채 붙여넣을 수 있습니다.',
        },
        {
          tone: 'new',
          text: '현재 문서 안에서 검색할 수 있습니다.',
        },
        {
          tone: 'new',
          text: '모든 변경 사항은 자동 저장됩니다.',
        },
        {
          tone: 'new',
          text: '컴퓨터의 폴더를 열고 앱 안에서 바로 파일을 관리할 수 있습니다.',
        },
        {
          tone: 'new',
          text: '노트와 폴더를 쉽게 생성, 이동, 이름 변경할 수 있습니다.',
        },
        {
          tone: 'new',
          text: '정렬과 검색으로 파일을 빠르게 찾을 수 있습니다.',
        },
        {
          tone: 'new',
          text: 'Finder에서 직접 파일을 열 수 있습니다.',
        },
        {
          tone: 'new',
          text: '언어, 라이트 / 다크 테마, 개발자 모드를 설정할 수 있습니다.',
        },
        {
          tone: 'new',
          text: '앱 안에서 빠른 도움말을 바로 확인할 수 있습니다.',
        },
        {
          tone: 'new',
          text: '개발자는 비주얼 보기와 Markdown 보기를 전환하며 작업할 수 있습니다.',
        },
      ],
    },
  ],
};
