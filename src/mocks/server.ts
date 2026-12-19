import { setupServer } from 'msw/node';
import { handlers } from './handlers';

/** For Jest: the same handlers the app uses in development. */
export const server = setupServer(...handlers);
