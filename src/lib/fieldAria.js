/** aria props for an input wired to <Field>. */
export const fieldAria = (id, error, hint) => ({
  id,
  name: id,
  'aria-invalid': error ? 'true' : undefined,
  'aria-describedby': error ? `${id}-error` : hint ? `${id}-hint` : undefined,
});
