import { afterEach, describe, expect, test, vi } from 'vitest';
import { API_URL } from './api.js';
import { menuService } from './menuService.js';

afterEach(() => {
  vi.unstubAllGlobals();
});

describe('API URL configuration', () => {
  test('uses the backend origin as its base and includes the API prefix for menu requests', async () => {
    const fetchMock = vi.fn().mockResolvedValue({
      ok: true,
      json: async () => ({ success: true, data: [] })
    });
    vi.stubGlobal('fetch', fetchMock);

    await menuService.getAll();

    expect(API_URL).not.toMatch(/\/api$/);
    expect(fetchMock).toHaveBeenCalledWith(
      `${API_URL}/api/menu`,
      expect.objectContaining({ method: 'GET' })
    );
  });
});
