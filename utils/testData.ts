import { env } from './env';

export const practiceUser = {
  get username() {
    return env.practiceUser.username;
  },
  get password() {
    return env.practiceUser.password;
  },
};

// Intentionally invalid credentials used for negative tests.
export const invalidPracticeUser = {
  username: 'invalid-user',
  password: 'invalid-password',
};

export const clientUser = {
  get email() {
    return env.clientUser.email;
  },
  get password() {
    return env.clientUser.password;
  },
};

export const products = {
  clientApp: 'ADIDAS ORIGINAL',
  clientAppPrice: '$ 11500',
  angularPractice: 'Blackberry',
};
