import type { GroupId } from './guideContent';

export type GuideReference = 'small' | 'tips' | 'shortcuts';

export type GuideLocation =
  | { kind: 'home' | 'index' }
  | { kind: 'category'; group: GroupId }
  | { kind: 'reference'; reference: GuideReference }
  | { kind: 'article'; id: string };

interface ReadingPosition {
  triggerId: string;
  scrollTop: number;
}

interface GuideFrame {
  location: GuideLocation;
  query: string;
  position?: ReadingPosition;
}

export interface GuideSession {
  current: GuideFrame;
  trail: GuideFrame[];
}

type GuideAction =
  | { type: 'open'; location: GuideLocation; position: ReadingPosition }
  | { type: 'query'; query: string }
  | { type: 'back' };

const home: GuideLocation = { kind: 'home' };

export function startGuide(articleId?: string): GuideSession {
  return { current: { location: articleId ? { kind: 'article', id: articleId } : home, query: '' }, trail: [] };
}

export function guideSession(session: GuideSession, action: GuideAction): GuideSession {
  switch (action.type) {
    case 'open':
      return {
        current: { location: action.location, query: '' },
        trail: [...session.trail, { ...session.current, position: action.position }],
      };
    case 'query':
      return { ...session, current: { ...session.current, query: action.query } };
    case 'back': {
      const previous = session.trail.at(-1);
      return previous ? { current: previous, trail: session.trail.slice(0, -1) } : startGuide();
    }
  }
}
