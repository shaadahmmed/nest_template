export type PayloadType = {
  sub: string;
  email: string;
  type: 'access' | 'refresh' | 'verify' | 'reset';
};
