import { Label } from '@/components/ui/label'
import { NativeSelect, NativeSelectOption } from '@/components/ui/native-select'

export function Field({ id, label, children }: { id: string; label: React.ReactNode; children: React.ReactNode }) {
  return (
    <div className="flex flex-col gap-1.5">
      <Label htmlFor={id}>{label}</Label>
      {children}
    </div>
  )
}

export function SelectField({ id, label, options }: { id: string; label: string; options: string[] }) {
  return (
    <Field id={id} label={label}>
      <NativeSelect id={id} className="w-full">
        {options.map((o) => (
          <NativeSelectOption key={o}>{o}</NativeSelectOption>
        ))}
      </NativeSelect>
    </Field>
  )
}
