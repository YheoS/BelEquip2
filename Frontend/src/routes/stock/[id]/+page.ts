import { browser } from '$app/environment';
import { error } from '@sveltejs/kit';
import { getMachineById } from '#lib/services/machines.service';

export const ssr = false;

export async function load({ params }) {
  if (!browser) {
    return { machine: null };
  }

  const machine = await getMachineById(params.id);

  if (!machine) {
    error(404, 'Machine not found');
  }

  return { machine };
}