import { competenciesRole } from './constants';

const routes = [
  {
    id: 'org.openedx.frontend.route.competencies.main',
    path: 'competencies',
    handle: {
      roles: [competenciesRole],
    },
    async lazy() {
      const module = await import(/* webpackChunkName: "competencies-main" */ './Main');
      return { Component: module.default };
    },
  },
];

export default routes;
