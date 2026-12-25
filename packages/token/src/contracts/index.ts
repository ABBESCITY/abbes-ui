import { colorContract } from './color.ts';
import { stateContract } from './state.ts';
import { shapeContract } from './shape.ts';
import { motionContract } from './motion.ts';
import { typescaleContract } from './typescale.ts';
import { elevationContract } from './elevation.ts';
import { measurementContract } from './measurement.ts';

export const mdSysContracts = {
  color: colorContract,
  state: stateContract,
  shape: shapeContract,
  motion: motionContract,
  elevation: elevationContract,
  typescale: typescaleContract,
  measurement: measurementContract,
} as const;
