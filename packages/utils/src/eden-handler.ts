/**
 * By default Eden API responses does not throw errors for failed requests.
 * This handler checks for errors in the response and throws them accordingly.
 */
export const edenHandler = async <T>(
  promise: Promise<{ data?: T; error?: unknown }>,
  defaultErrorMessage?: string,
) => {
  const res = await promise;
  if (res.error) {
    if (
      typeof res.error === "object" &&
      "value" in res.error &&
      typeof res.error.value === "object" &&
      res.error.value &&
      "message" in res.error.value &&
      typeof res.error.value.message === "string"
    ) {
      throw new Error(res.error.value.message);
    } else {
      throw new Error(defaultErrorMessage ?? "An unknown error occurred");
    }
  }
  return res.data;
};
