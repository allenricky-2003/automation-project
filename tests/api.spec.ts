import { test, expect, request } from '@playwright/test';

test.describe('api', async () => {

  test('tc01', async ({ request }) => {
    const response = await request.get('https://restful-booker.herokuapp.com/booking');
    await expect(response.status()).toBe(200);
    const responseb = await response.json();
    await expect(Array.isArray(responseb)).toBeTruthy()
    console.log(responseb);
  })

  test('tc02', async ({ request }) => {
    const response = await request.get('https://restful-booker.herokuapp.com/booking/1');
    await expect(response.status()).toBe(200);
    const responseb = await response.json();
    await expect(typeof (responseb === 'object')).toBeTruthy();
    console.log(responseb);
  })
  test('tc03', async ({ request }) => {
    const body = {
      firstname: 'Allen',
      lastname: 'John',
      totalprice: 500,
      depositpaid: true,
      bookingdates: {
        checkin: '2026-12-20',
        checkout: '2026-12-25'
      },
      additionalneeds: 'Breakfast'
    };
    const response = await request.post('https://restful-booker.herokuapp.com/booking',
      {
        data: body
      }
    );
    expect(response.status()).toBe(200);
    const responseb = await response.json();
    await expect(typeof (responseb === 'object')).toBeTruthy();
    expect(responseb.bookingid).toBeTruthy();
    await expect(responseb.firstname = 'Allen');
    await expect(responseb.firstname = 'John');
  });
  test('tc04', async ({ request }) => {
    const body = {
      lastname: 'John',
      totalprice: 500,
      depositpaid: true,
      bookingdates: {
        checkin: '2026-12-20',
        checkout: '2026-12-25'
      },
      additionalneeds: 'Breakfast'
    };
    const response = await request.post('https://restful-booker.herokuapp.com/booking',
      {
        data: body
      }
    );

    console.log('status:', response.status());
    expect([400, 500]).toContain(response.status());
  })
  test('tc05', async ({ request }) => {
    const body = {
      firstname: 'Allen Updated',
      lastname: 'John',
      totalprice: 1000,
      depositpaid: true,
      bookingdates: {
        checkin: '2026-12-20',
        checkout: '2026-12-25'
      },
      additionalneeds: 'Lunch'
    };
    const authentication = await request.post('https://restful-booker.herokuapp.com/auth',
      {
        data: {
          username: 'admin',
          password: 'password123'
        }
      });
    const responseb = await authentication.json();
    const token = responseb.token;
    const response = await request.put('https://restful-booker.herokuapp.com/booking/1',
      {
        headers: {
          cookie: `token=${token}`
        },
        data: body
      }
    )
    expect(response.status()).toBe(200);
    await expect(responseb.firstname === 'Allen Updated');
  });
  test('tc06', async ({ request }) => {
    const authentication = await request.post('https://restful-booker.herokuapp.com/auth',
      {
        data: {
          username: 'admin',
          password: 'password123'
        }
      });
    const responseb = await authentication.json();
    const token = responseb.token;
    const response = await request.delete('https://restful-booker.herokuapp.com/booking/1',
      {
        headers: {
          cookie: `token=${token}`
        }
      }
    )
    await expect(response.status()).toBe(201);
    const getresponse = await request.get('https://restful-booker.herokuapp.com/booking/1'
    );
    expect(getresponse.status()).toBe(404);
  });
  test('tc07', async ({ request }) => {
    const body = {
      firstname: 'Allen',
      lastname: 'John',
      totalprice: 500,
      depositpaid: true,
      bookingdates: {
        checkin: '2026-12-20',
        checkout: '2026-12-25'
      },
      additionalneeds: 'Breakfast'
    };
    const response = await request.post('https://restful-booker.herokuapp.com/booking',
      {
        headers: {
          'content-type': 'application/json'
        },
        data: body
      }
    )
    await expect(response.status()).toBe(200);

  });
  test('tc08', async ({ request }) => {
    const authentication = await request.post('https://restful-booker.herokuapp.com/auth',
      {
        data: {
          username: 'wronguser',
          password: 'wrongpassword'

        }
      }
    )
    expect(authentication.status()).toBe(200);
    const responseb = await authentication.json();
    expect(responseb).toHaveProperty('reason');
    expect(responseb.reason).toBe('Bad credentials');
  })
});