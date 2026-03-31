import * as migration_20260331_150925 from './20260331_150925';

export const migrations = [
  {
    up: migration_20260331_150925.up,
    down: migration_20260331_150925.down,
    name: '20260331_150925'
  },
];
