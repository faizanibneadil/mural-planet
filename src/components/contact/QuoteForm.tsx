import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Textarea } from '@/components/ui/textarea'

// Display only for now: the form does not send anything yet.

const muralTypes = [
  'Indoor mural',
  'Outdoor wall',
  '3D illusion art',
  'Logo & branding wall',
  'Graffiti & street art',
  'Kids room mural',
  'Not sure yet',
]

const field =
  'h-auto min-h-[46px] rounded-2xl border-[1.5px] border-input bg-highlight px-4 py-2.5 text-[15px] md:text-[15px] placeholder:text-muted-foreground focus-visible:border-primary focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-accent'
const label = 'text-sm font-semibold tracking-normal normal-case'

const textFields = [
  { id: 'c-name', label: 'Your name', type: 'text', placeholder: 'Full name' },
  { id: 'c-phone', label: 'WhatsApp number', type: 'tel', placeholder: '+92 3XX XXXXXXX' },
  { id: 'c-email', label: 'Email', type: 'email', placeholder: 'you@example.com' },
]

const moreFields = [
  { id: 'c-size', label: 'Approximate wall size', placeholder: 'e.g. 12 ft × 10 ft' },
  { id: 'c-area', label: 'Area in Karachi', placeholder: 'e.g. DHA, Gulshan, Clifton' },
]

function Field({ id, text, children }: { id: string; text: string; children: React.ReactNode }) {
  return (
    <div className="flex flex-col gap-1.5">
      <Label htmlFor={id} className={label}>
        {text}
      </Label>
      {children}
    </div>
  )
}

export function QuoteForm() {
  return (
    <form className="flex flex-col gap-5 rounded-[2rem] bg-card p-6 md:p-9">
      <h2 className="text-[30px]">Request a free quote</h2>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        {textFields.map((f) => (
          <Field key={f.id} id={f.id} text={f.label}>
            <Input id={f.id} type={f.type} placeholder={f.placeholder} className={field} />
          </Field>
        ))}
        <Field id="c-type" text="Type of mural">
          <Select defaultValue={muralTypes[0]}>
            <SelectTrigger id="c-type" className={`${field} w-full`}>
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {muralTypes.map((t) => (
                <SelectItem key={t} value={t}>
                  {t}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </Field>
        {moreFields.map((f) => (
          <Field key={f.id} id={f.id} text={f.label}>
            <Input id={f.id} type="text" placeholder={f.placeholder} className={field} />
          </Field>
        ))}
      </div>
      <Field id="c-msg" text="About the space">
        <Textarea
          id="c-msg"
          placeholder="What is the space used for, and what would you like the wall to say?"
          className={`${field} min-h-[120px] resize-y`}
        />
      </Field>
      <Field id="c-photo" text="Photo of the wall (optional)">
        <Input id="c-photo" type="file" accept="image/*" className={`${field} pt-[11px]`} />
      </Field>
      <div className="flex flex-wrap items-center gap-4">
        <Button type="button" size="lg" className="px-[26px]">
          Send enquiry
        </Button>
        <span className="text-sm text-muted-foreground">Free site visit anywhere in Karachi.</span>
      </div>
    </form>
  )
}
