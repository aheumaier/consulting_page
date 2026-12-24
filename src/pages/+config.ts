import type { Config } from 'vike/types';
import vikeReact from 'vike-react/config';

export default {
  extends: vikeReact,
  title: 'Andreas Heumaier – Technology Executive | Software Strategy, Transformation & Value Creation',
  lang: 'de',
  prerender: true,
  clientRouting: false,
} satisfies Config;