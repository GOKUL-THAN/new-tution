import { BoardInfo } from './types';
import { EDUCATION_BOARDS, getEducationBoard } from './boards';

export * from './types';
export * from './boards';

export function getAllEducationBoards(): BoardInfo[] {
  return EDUCATION_BOARDS;
}

export function getBoardBySlug(slug: string): BoardInfo | undefined {
  return getEducationBoard(slug);
}
