import * as migration_20261210_212252_initial from './20261210_212252_initial';

export const migrations = [
  {
    up: migration_20261210_212252_initial.up,
    down: migration_20261210_212252_initial.down,
    name: '20261210_212252_initial'
  },
];
