import { describe, expect, it } from 'vitest';

import { zEmailReplyTo } from './zod';

describe('zEmailReplyTo', () => {
  it('accepts a valid email address', () => {
    expect(zEmailReplyTo().parse('reply@example.com')).toBe('reply@example.com');
  });

  it('parses an empty string as null so a stored reply to address can be cleared', () => {
    expect(zEmailReplyTo().parse('')).toBeNull();
  });

  it('keeps undefined untouched so the stored reply to address is not modified', () => {
    expect(zEmailReplyTo().parse(undefined)).toBeUndefined();
  });

  it('rejects an invalid email address', () => {
    expect(() => zEmailReplyTo().parse('not-an-email')).toThrow();
  });
});
