import '@testing-library/jest-dom/vitest';
import { cleanup } from '@testing-library/react';
import { afterEach } from 'vitest';

// Automatic cleanup needs global test APIs, which this project does not enable.
afterEach(() => {
  cleanup();
});
