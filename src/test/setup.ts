import { expect, afterEach, vi } from 'vitest';
import { cleanup } from '@testing-library/react';
import '@testing-library/jest-dom';
import * as matchers from '@testing-library/jest-dom/matchers';

// Mock scrollIntoView para evitar erro do Radix UI
Element.prototype.scrollIntoView = vi.fn();

expect.extend(matchers);

afterEach(() => {
  cleanup();
});
