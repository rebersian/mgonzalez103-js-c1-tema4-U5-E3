import { describe, it, expect, vi } from 'vitest';
import { mount } from '@vue/test-utils';
import UserView from '@/views/UsersView.vue';
import * as userService from '@/services/userService';

describe('UsersView', () => {
  it('debería devolver la lista de usuarios cuando la respuesta es correcta', async () => {
    const wrapper = mount(UserView);

    await new Promise((r) => setTimeout(r, 1000));
    await wrapper.vm.$nextTick();

    const items = wrapper.findAll('li');

    expect(items.length).toBeGreaterThan(0);
  });
  it('debería lanzar un error cuando la respuesta del servidor falla', async () => {
    vi.stubGlobal(
      'fetch',
      vi.fn(() =>
        Promise.resolve({
          ok: false,
          json: async () => [],
        })
      )
    );

    const wrapper = mount(UserView);

    await new Promise((r) => setTimeout(r, 0));
    await wrapper.vm.$nextTick();

    expect(wrapper.text()).toContain('Error al cargar usuarios');
  });
});
