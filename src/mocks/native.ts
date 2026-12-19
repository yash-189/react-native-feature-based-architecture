// Polyfills msw needs on React Native; load before msw itself.
import 'fast-text-encoding';
import 'react-native-url-polyfill/auto';
import { setupServer } from 'msw/native';
import { handlers } from './handlers';

export function startMockServer(): void {
  setupServer(...handlers).listen({ onUnhandledRequest: 'bypass' });
}
