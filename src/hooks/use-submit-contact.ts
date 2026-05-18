import { useMutation, type UseMutationOptions } from "@tanstack/react-query";

type ContactData = {
  name: string;
  phone: string;
  email?: string;
  service?: string;
  message: string;
};

type MutationInput = { data: ContactData };
type MutationResult = { ok: true; data: ContactData };

/**
 * Lightweight replacement for the former workspace API client.
 * Simulates a successful submission so the UI and toasts keep working
 * without requiring a backend or native deps.
 */
export function useSubmitContact(
  options?: { mutation?: UseMutationOptions<MutationResult, Error, MutationInput> },
) {
  return useMutation<MutationResult, Error, MutationInput>({
    mutationFn: async ({ data }) => {
      // Simulate latency; swap this with a real fetch if an API becomes available.
      await new Promise((resolve) => setTimeout(resolve, 500));
      return { ok: true, data };
    },
    ...options?.mutation,
  });
}
