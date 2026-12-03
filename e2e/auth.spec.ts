import { expect, test } from '@playwright/test';
import { randomUUID } from 'node:crypto';

test.skip(
  process.env.RUN_AUTH_E2E !== '1',
  'Requires the loopback fake-mail API fixture and a _test database.',
);

test('guest upgrades via email OTP, can sign in again, confirm guest switch modal, and reset the password', async ({
  page,
  request,
}) => {
  await page.setViewportSize({ width: 1440, height: 960 });
  const email = randomUUID() + '@example.test';
  const initialPassword = 'A fresh browser test passphrase!';
  const newPassword = 'A different browser test passphrase!';
  const code = async () => {
    const message = await request.get('http://127.0.0.1:4000/__test/mail', { params: { email } });
    expect(message.ok()).toBe(true);
    return ((await message.json()) as { code: string }).code;
  };
  await page.goto('/play');
  await page.getByLabel('Biệt danh').fill('Guest OTP');
  await page.getByRole('button', { name: 'Vào sân chơi →' }).click();
  await expect(page.getByText('● Đã kết nối máy chủ', { exact: false })).toBeVisible();
  const guest = (await page.evaluate(() =>
    fetch('http://127.0.0.1:4000/api/auth/me', { credentials: 'include' }).then((response) =>
      response.json(),
    ),
  )) as { playerId: string };

  const typoEmail = 'typo-' + email;
  const authDialog = page.locator('[data-deck-state][role="dialog"]');
  await page.getByRole('button', { name: 'Tạo tài khoản để giữ tiến trình', exact: true }).click();
  await expect(authDialog).toBeVisible();
  await expect(authDialog.getByLabel('Mật khẩu', { exact: true })).toHaveCount(0);
  await authDialog.getByLabel('Email', { exact: true }).fill(typoEmail);
  await authDialog.getByRole('button', { name: 'Gửi mã xác minh →', exact: true }).click();
  await expect(authDialog.getByLabel('Mã xác minh 6 số')).toBeVisible();

  // Test Đổi email then start again
  await authDialog.getByRole('button', { name: 'Đổi email', exact: true }).click();
  await expect(authDialog.getByLabel('Email', { exact: true })).toHaveValue(typoEmail);
  await authDialog.getByLabel('Email', { exact: true }).fill(email);
  await authDialog.getByRole('button', { name: 'Gửi mã xác minh →', exact: true }).click();
  await expect(authDialog.getByLabel('Mã xác minh 6 số')).toBeVisible();

  // Reload at OTP step: reopening the register deck modal restores active challenge via GET /api/auth/flow
  await page.reload();
  await page.getByRole('button', { name: 'Tạo tài khoản để giữ tiến trình', exact: true }).click();
  await expect(authDialog.getByLabel('Mã xác minh 6 số')).toBeVisible();
  await authDialog.getByLabel('Mã xác minh 6 số').fill(await code());
  await authDialog.getByRole('button', { name: 'Lật sang bước cuối →', exact: true }).click();
  await expect(authDialog.getByLabel('Nickname')).toHaveValue('Guest OTP');

  // Toggle password visibility
  const passwordInput = authDialog.getByLabel('Mật khẩu', { exact: true });
  await passwordInput.fill(initialPassword);
  await expect(passwordInput).toHaveAttribute('type', 'password');
  await authDialog.getByRole('button', { name: 'Hiện hoặc ẩn mật khẩu', exact: true }).click();
  await expect(passwordInput).toHaveAttribute('type', 'text');

  await authDialog.getByLabel('Xác nhận mật khẩu', { exact: true }).fill(initialPassword);
  await authDialog.getByRole('button', { name: 'Tạo tài khoản & vào chơi →', exact: true }).click();
  await expect(authDialog).toBeHidden();
  await expect(page).toHaveURL(/\/play$/);
  await expect(page.getByText('● Đã kết nối máy chủ', { exact: false })).toBeVisible();

  const account = (await page.evaluate(() =>
    fetch('http://127.0.0.1:4000/api/auth/me', { credentials: 'include' }).then((response) =>
      response.json(),
    ),
  )) as { kind: string; playerId: string };
  expect(account).toMatchObject({ kind: 'account', playerId: guest.playerId });
  await page.goto('/profile');
  await page.getByRole('button', { name: 'Đăng xuất', exact: true }).click();
  await expect(
    page.getByRole('heading', { name: 'Hôm nay, bạn muốn chơi gì?', exact: true }),
  ).toBeVisible();

  // Create a second guest on /play to test IdentitySwitchDialog inside the AuthDeckModal
  await page.goto('/play');
  await page.getByLabel('Biệt danh').fill('Temp Guest');
  await page.getByRole('button', { name: 'Vào sân chơi →' }).click();
  await expect(page.getByText('● Đã kết nối máy chủ', { exact: false })).toBeVisible();

  // Test mobile viewport (390px) on forgot-password and login inside the modal
  await page.setViewportSize({ width: 390, height: 844 });
  await page.locator('header').getByRole('button', { name: 'Đăng nhập', exact: true }).click();
  await expect(authDialog).toBeVisible();
  await authDialog.getByRole('button', { name: 'Quên mật khẩu?', exact: true }).click();
  await authDialog.getByLabel('Email', { exact: true }).fill(email);
  await authDialog.getByRole('button', { name: 'Gửi mã xác minh →', exact: true }).click();
  await expect(authDialog.getByLabel('Mã xác minh 6 số')).toBeVisible();
  await authDialog.getByLabel('Mã xác minh 6 số').fill(await code());
  await authDialog.getByRole('button', { name: 'Lật sang bước cuối →', exact: true }).click();
  await authDialog.getByLabel('Mật khẩu', { exact: true }).fill(newPassword);
  await authDialog.getByLabel('Xác nhận mật khẩu', { exact: true }).fill(newPassword);
  await authDialog.getByRole('button', { name: 'Lưu mật khẩu', exact: true }).click();
  await authDialog.getByRole('button', { name: 'Đăng nhập', exact: true }).click();

  await authDialog.getByLabel('Email', { exact: true }).fill(email);
  await authDialog.getByLabel('Mật khẩu', { exact: true }).fill(newPassword);
  await authDialog.getByRole('button', { name: 'Đăng nhập →', exact: true }).click();

  // IdentitySwitchDialog should appear because current session is a guest
  const switchDialog = page.getByRole('dialog', { name: 'Tách biệt túi đồ' });
  await expect(switchDialog).toBeVisible();
  await expect(switchDialog).toContainText(
    'Coins, XP và vật phẩm của hồ sơ khách không tự cộng vào tài khoản này.',
  );
  await switchDialog.getByRole('button', { name: 'Ở lại', exact: true }).click();
  await expect(switchDialog).toHaveCount(0);

  // Submit again and confirm switch -> stays on /play with Quiz Battle lobby ready
  await authDialog.getByRole('button', { name: 'Đăng nhập →', exact: true }).click();
  await expect(switchDialog).toBeVisible();
  await switchDialog.getByRole('button', { name: 'Tiếp tục đăng nhập', exact: true }).click();
  await expect(authDialog).toBeHidden();
  await expect(page).toHaveURL(/\/play$/);
  await expect(page.getByText('● Đã kết nối máy chủ', { exact: false })).toBeVisible();
});
