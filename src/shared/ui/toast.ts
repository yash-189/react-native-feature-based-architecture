import { toast as sonner } from 'sonner-native';

// The only file that calls the toast library: duration and wording rules
// live here, and swapping libraries means editing this file alone.
const DURATION_MS = 3000;

export const toast = {
  success: (message: string) =>
    sonner.success(message, { duration: DURATION_MS }),
  error: (message: string) => sonner.error(message, { duration: DURATION_MS }),
};
