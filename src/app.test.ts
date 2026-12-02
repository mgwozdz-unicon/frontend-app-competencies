import { competenciesApp, competenciesRoutes } from './index';
import { competenciesRole } from './constants';
import Main from './Main';

const [main] = competenciesApp.routes ?? [];

describe('competenciesApp', () => {
  it('declares the Competencies app id and no slot operations', () => {
    expect(competenciesApp.appId).toBe('org.openedx.frontend.app.competencies');
    expect(competenciesApp.slots).toEqual([]);
  });

  it('declares the competencies role on the root route', () => {
    expect(competenciesApp.routes).toBe(competenciesRoutes);
    expect(main.path).toBe('competencies');
    expect(main.handle?.roles).toEqual([competenciesRole]);
  });

  it('lazy-loads Main as the root route component', async () => {
    const module = await main.lazy?.();
    expect(module?.Component).toBe(Main);
  });
});
