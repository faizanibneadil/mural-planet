import { Field, SelectField } from '@/components/site/Field'
import { Arrow } from '@/components/site/icons'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'

const muralTypes = [
  'Indoor mural',
  'Outdoor wall',
  '3D illusion art',
  'Logo or branding wall',
  'Graffiti and street art',
  'Kids room mural',
  'Not sure yet',
]

// Display only for now: the form does not send anything yet.
export function QuoteForm() {
  return (
    <form className="reveal-left flex flex-col gap-5 rounded-[36px] bg-paper p-[clamp(28px,4vw,48px)]">
      <h2>Request a free quote</h2>
      <div className="grid grid-cols-1 gap-[18px] sm:grid-cols-2">
        <Field id="c-name" label="Your name">
          <Input id="c-name" placeholder="Full name" autoComplete="name" />
        </Field>
        <Field id="c-phone" label="WhatsApp number">
          <Input id="c-phone" type="tel" placeholder="+92 3XX XXXXXXX" autoComplete="tel" />
        </Field>
        <Field id="c-email" label="Email">
          <Input id="c-email" type="email" placeholder="you@example.com" autoComplete="email" />
        </Field>
        <SelectField id="c-type" label="Type of mural" options={muralTypes} />
        <Field id="c-size" label="Approximate wall size">
          <Input id="c-size" placeholder="For example, 12 ft by 10 ft" />
        </Field>
        <Field id="c-area" label="Area in Karachi">
          <Input id="c-area" placeholder="For example, DHA" />
        </Field>
      </div>
      <Field id="c-msg" label="About the space">
        <Textarea id="c-msg" placeholder="What is the space used for, and what should the wall say?" />
      </Field>
      <Field id="c-photo" label="Photo of the wall (optional)">
        <Input id="c-photo" type="file" accept="image/*" />
      </Field>
      <div className="flex flex-wrap items-center gap-4">
        <Button type="button">
          Send enquiry <Arrow />
        </Button>
        <span className="text-[15px] text-muted-foreground">Free site visit anywhere in Karachi.</span>
      </div>
    </form>
  )
}
