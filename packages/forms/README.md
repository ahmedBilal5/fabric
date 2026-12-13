# @fabric-kit/forms

Fabric's inputs bound to [React Hook Form](https://react-hook-form.com), with [Zod](https://zod.dev) validation, form sections, a Save bar, an error summary and a step-by-step wizard.

Part of [Fabric](https://ahmedbilal5.github.io/fabric/), a free, open-source design system on top of MUI.

```bash
pnpm add @fabric-kit/forms react-hook-form zod @mui/x-date-pickers @mui/material @emotion/react @emotion/styled
```

Set up the theme first: see [Installation](https://ahmedbilal5.github.io/fabric/docs/foundations/installation/).

```tsx
import { FabricForm, FabricFormActions, FabricFormTextField, zodResolver } from "@fabric-kit/forms";
import { useForm } from "react-hook-form";
import { z } from "zod";

const schema = z.object({ email: z.email("Enter an email address like name@example.com.") });
type Values = z.infer<typeof schema>;

export function ContactForm() {
  const form = useForm<Values>({ resolver: zodResolver(schema), defaultValues: { email: "" } });
  return (
    <FabricForm form={form} onSubmit={(values) => api.saveContact(values)}>
      <FabricFormTextField<Values> name="email" label="Email" type="email" />
      <FabricFormActions submitLabel="Save" />
    </FabricForm>
  );
}
```

Import React Hook Form's own APIs, such as `useForm` and `useFieldArray`, from `react-hook-form`. This package exports `zodResolver` from `@hookform/resolvers`.

Documentation: [https://ahmedbilal5.github.io/fabric/docs/forms/overview/](https://ahmedbilal5.github.io/fabric/docs/forms/overview/)

## License

MIT
