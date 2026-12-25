import { generateAccessToken, paypal } from '../lib/paypal';

const hasSandboxCredentials =
  Boolean(process.env.PAYPAL_CLIENT_ID) &&
  Boolean(process.env.PAYPAL_APP_SECRET);

const liveTest = hasSandboxCredentials ? test : test.skip;

liveTest('generates a PayPal access token', async () => {
  const token = await generateAccessToken();
  expect(typeof token).toBe('string');
  expect(token.length).toBeGreaterThan(0);
});

liveTest('creates a PayPal order', async () => {
  const orderResponse = await paypal.createOrder(10);
  expect(orderResponse).toHaveProperty('id');
  expect(orderResponse).toHaveProperty('status');
  expect(orderResponse.status).toBe('CREATED');
});

test('simulates capturing a PayPal order', async () => {
  const mockCapturePayment = jest
    .spyOn(paypal, 'capturePayment')
    .mockResolvedValue({
      status: 'COMPLETED',
    });

  const captureResponse = await paypal.capturePayment('100');
  expect(captureResponse).toHaveProperty('status', 'COMPLETED');
  mockCapturePayment.mockRestore();
});
