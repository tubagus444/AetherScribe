import { describe, expect, it } from 'vitest';
import { guideSession, startGuide } from './guideSession';

describe('navigasi internal Panduan', () => {
  it('memulihkan daftar yang dicari dan posisi sebelum membuka jawaban', () => {
    const category = { kind: 'category', group: 'world' } as const;
    const browsing = guideSession(startGuide(), {
      type: 'open', location: category, position: { triggerId: 'dunia', scrollTop: 80 },
    });
    const searching = guideSession(browsing, { type: 'query', query: 'festival' });
    const opened = guideSession(searching, {
      type: 'open', location: { kind: 'article', id: 'annual-festival' }, position: { triggerId: 'festival', scrollTop: 240 },
    });
    const back = guideSession(opened, { type: 'back' });
    expect(back.current).toEqual({
      location: category, query: 'festival', position: { triggerId: 'festival', scrollTop: 240 },
    });
    expect(guideSession(back, { type: 'query', query: '' }).current.location).toEqual(category);
    expect(guideSession(back, { type: 'back' }).current.location).toEqual({ kind: 'home' });
  });

  it('dapat menelusuri Panduan lalu kembali ke artikel kontekstual yang sama', () => {
    const opened = guideSession(startGuide('promises'), {
      type: 'open', location: { kind: 'home' }, position: { triggerId: 'telusuri', scrollTop: 530 },
    });
    expect(guideSession(opened, { type: 'back' }).current).toEqual({
      location: { kind: 'article', id: 'promises' }, query: '', position: { triggerId: 'telusuri', scrollTop: 530 },
    });
  });
});
