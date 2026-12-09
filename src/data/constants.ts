import type { ColorTheme } from '../types/ColorTheme';

export const initialZoom = 30;
export const canvasWidth = 1600;
export const canvasHeight = 900;
export const zoomThreshold = 5;
export const STUCK_DELAY = 5000;
export const UI_FONT_FAMILY = `'Pretendard Variable', Pretendard, 'Noto Sans KR', 'Malgun Gothic', 'Apple SD Gothic Neo', system-ui, sans-serif`;
// 오락실 도트 테마의 캔버스용 색과 글꼴(패널 쪽 값은 assets/style.scss의 :root). 얼그레 판 색 12번(2026-12-08)
export const DOT_LINE = '#c9a27e';
export const DOT_INK = '#110c0c';
export const DOT_TEXT_SOFT = '#faf6f4';
export const DOT_ACCENT = '#f9f5e7'; // 2026-12-09 색 배열 2안 크림
export const DOT_RED = '#b03a4e'; // 당첨 글자 그림자
export const NAME_FONT_FAMILY = `'Noto Sans KR', sans-serif`;
export const DOT_FONT_FAMILY = `'Galmuri11', 'Noto Sans KR', sans-serif`;
export const NUMBER_FONT_FAMILY = `'Press Start 2P', 'Galmuri11', monospace`;
export const WINNER_NAME_FONT_FAMILY = `'Do Hyeon', 'Noto Sans KR', sans-serif`;

export enum Skills {
  None,
  Impact,
}

export const Themes: Record<string, ColorTheme> = {
  light: {
    background: '#eee',
    marbleLightness: 50,
    marbleWinningBorder: 'black',
    skillColor: '#69c',
    coolTimeIndicator: '#999',
    entity: {
      box: {
        fill: '#226f92',
        outline: 'black',
        bloom: 'cyan',
        bloomRadius: 0,
      },
      circle: {
        fill: 'yellow',
        outline: '#ed7e11',
        bloom: 'yellow',
        bloomRadius: 0,
      },
      polyline: {
        fill: 'white',
        outline: 'black',
        bloom: 'cyan',
        bloomRadius: 0,
      },
    },
    rankStroke: 'black',
    minimapBackground: '#fefefe',
    minimapViewport: '#6699cc',

    winnerBackground: 'rgba(255, 255, 255, 0.5)',
    winnerOutline: 'black',
    winnerText: '#cccccc',
  },
  dark: {
    background: '#1e1717', // 얼그레 판 12번 "얼그레 카페 밤"(2026-12-08): 코코아 밤색 경기장, 바·동그란 장애물은 밝은 베이지, 벽은 밀크티 갈색(2026-12-09 색 배열 2안)
    marbleLightness: 75,
    marbleWinningBorder: 'white',
    skillColor: 'white',
    coolTimeIndicator: 'red',
    entity: {
      box: {
        fill: '#e6be96',
        outline: '#e6be96',
        bloom: '#e6be96',
        bloomRadius: 15,
      },
      circle: {
        fill: '#e6be96',
        outline: '#e6be96',
        bloom: '#e6be96',
        bloomRadius: 15,
      },
      polyline: {
        fill: '#af8f74',
        outline: '#af8f74',
        bloom: '#af8f74',
        bloomRadius: 22,
      },
    },
    rankStroke: '',
    minimapBackground: '#1a1414',
    minimapViewport: 'white',
    winnerBackground: 'rgba(17, 12, 12, 0.9)',
    winnerOutline: '',
    winnerText: 'white',
  },
};
