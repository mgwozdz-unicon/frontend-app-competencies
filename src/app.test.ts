import { competenciesApp } from './index';

describe('competenciesApp', () => {
  it('declares the Competencies app id and no slot operations', () => {
    expect(competenciesApp.appId).toBe('org.openedx.frontend.app.competencies');
    expect(competenciesApp.slots).toEqual([]);
  });
});
