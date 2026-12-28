import { laborCases } from './labor';
import { privateCases } from './private';
import { damagesCases } from './damages';

export const collections = [
  { id: 'damages', label: '사고와 손해배상', short: '손해배상', notes: damagesCases },
  { id: 'labor', label: '직장과 임금', short: '노동', notes: laborCases },
  { id: 'private', label: '소송·주거와 가족', short: '민사·가족', notes: privateCases },
];

export const casebook = collections.flatMap((group) => group.notes);
