import * as migration_20261202_152206_initial_schema from './20261202_152206_initial_schema.js';

export const migrations = [
  {
    up: migration_20261202_152206_initial_schema.up,
    down: migration_20261202_152206_initial_schema.down,
    name: '20261202_152206_initial_schema'
  },
];
