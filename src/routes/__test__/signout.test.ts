import request from 'supertest';
import { app } from '../../app';

it('clears cookie after sign out', async () => {
  await request(app)
    .post('/api/v1/users/signup')
    .send({
      email: 'test@test.com',
      password: 'password'
    })
    .expect(201);

  const response = await request(app)
    .post('/api/v1/users/signout')
    .send({})
    .expect(200);

  expect(response.get('Set-Cookie')[0]).toEqual(
    'auth:sess=; path=/; expires=Thu, 01 Jan 1970 00:00:00 GMT; samesite=lax; httponly'
  );
});
