// tests/unit/validators.test.ts
import { describe, expect, test } from 'vitest';
import { loginSchema, businessProfileSchema, uploadRequestSchema, chatMessageSchema, chatRequestSchema } from '@/lib/validators';

describe('Validator Schemas', () => {
  test('loginSchema validates correct data', () => {
    const result = loginSchema.safeParse({ email: 'test@example.com', password: 'password123' });
    expect(result.success).toBe(true);
  });

  test('loginSchema rejects invalid email', () => {
    const result = loginSchema.safeParse({ email: 'not-an-email', password: 'password123' });
    expect(result.success).toBe(false);
  });

  test('businessProfileSchema validates required fields', () => {
    const data = {
      businessName: 'Acme Corp',
      gstNumber: '27AABCM1234D1Z5',
      industry: 'Manufacturing',
      state: 'Maharashtra',
      annualTurnoverBracket: 'ABOVE_5CR' as const,
    };
    const result = businessProfileSchema.safeParse(data);
    expect(result.success).toBe(true);
  });

  test('uploadRequestSchema validates enum values', () => {
    const result = uploadRequestSchema.safeParse({ documentType: 'gst', userId: 'user-1' });
    expect(result.success).toBe(true);
    const invalid = uploadRequestSchema.safeParse({ documentType: 'unknown', userId: '' });
    expect(invalid.success).toBe(false);
  });

  test('chatMessageSchema enforces role options', () => {
    const valid = chatMessageSchema.safeParse({ role: 'assistant', content: 'Hello' });
    expect(valid.success).toBe(true);
    const invalid = chatMessageSchema.safeParse({ role: 'invalid', content: '' });
    expect(invalid.success).toBe(false);
  });

  test('chatRequestSchema requires at least one message', () => {
    const empty = chatRequestSchema.safeParse({ messages: [], userId: 'u1' });
    expect(empty.success).toBe(false);
    const valid = chatRequestSchema.safeParse({ messages: [{ role: 'user', content: 'Hi' }], userId: 'u1' });
    expect(valid.success).toBe(true);
  });
});
