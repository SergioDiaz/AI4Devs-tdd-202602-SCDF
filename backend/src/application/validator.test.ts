import { validateCandidateData } from './validator';

describe('validateCandidateData', () => {
  it('accepts a valid candidate payload', () => {
    expect(() =>
      validateCandidateData({
        firstName: 'Sergio',
        lastName: 'Garcia',
        email: 'sergio@example.com',
        phone: '612345678',
        address: 'Madrid',
      }),
    ).not.toThrow();
  });

  it('rejects an invalid email', () => {
    expect(() =>
      validateCandidateData({
        firstName: 'Sergio',
        lastName: 'Garcia',
        email: 'invalid-email',
      }),
    ).toThrow('Invalid email');
  });
});
