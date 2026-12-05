/**
 * Stands in for `storybook/test` in the example frame. Stories use `fn()` for
 * handlers whose calls Storybook logs; examples only need a function. `play`
 * functions never run in the docs, so the rest only has to exist.
 */

const unused = () => {
  throw new Error("storybook/test helpers only run in Storybook");
};

export const fn = <T extends (...args: never[]) => unknown>(impl?: T) =>
  impl ?? ((() => undefined) as unknown as T);
export const expect = unused;
export const userEvent = new Proxy({}, { get: () => unused });
export const within = unused;
export const waitFor = unused;
export const screen = new Proxy({}, { get: () => unused });
export const fireEvent = new Proxy({}, { get: () => unused });
