import { Field, SelectField } from '@/components/site/Field'
import { Arrow } from '@/components/site/icons'
import { Button } from '@/components/ui/button'
import { Checkbox } from '@/components/ui/checkbox'
import { Input } from '@/components/ui/input'
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group'
import { Textarea } from '@/components/ui/textarea'

const specialities = [
  'Indoor murals',
  'Outdoor walls',
  '3D illusion art',
  'Lettering and calligraphy',
  'Graffiti and street art',
  'Kids room murals',
]

const legend = 'mb-2.5 text-[15px] font-semibold'

// Display only for now: the form does not send anything yet.
export function ArtistForm() {
  return (
    <section id="apply" className="wrap scroll-mt-[140px] pb-24">
      <form className="reveal-zoom flex flex-col gap-[22px] rounded-[40px] bg-paper p-[clamp(28px,5vw,64px)]">
        <div className="flex flex-col gap-2.5">
          <h2>Register as an artist</h2>
          <p className="text-muted-foreground">
            It takes about five minutes. We reply on WhatsApp after reviewing your work.
          </p>
        </div>
        <div className="grid grid-cols-1 gap-[18px] sm:grid-cols-2">
          <Field id="a-name" label="Full name">
            <Input id="a-name" placeholder="Your full name" autoComplete="name" required />
          </Field>
          <Field id="a-phone" label="WhatsApp number">
            <Input id="a-phone" type="tel" placeholder="+92 3XX XXXXXXX" autoComplete="tel" required />
          </Field>
          <Field id="a-email" label="Email">
            <Input id="a-email" type="email" placeholder="you@example.com" autoComplete="email" required />
          </Field>
          <Field id="a-area" label="Area in Karachi">
            <Input id="a-area" placeholder="For example, Gulshan" required />
          </Field>
          <SelectField
            id="a-exp"
            label="Years of experience"
            options={['Less than 1 year', '1 to 3 years', '3 to 5 years', 'More than 5 years']}
          />
          <SelectField
            id="a-avail"
            label="Availability"
            options={['Full time', 'Part time', 'Weekends only', 'Project by project']}
          />
        </div>
        <fieldset>
          <legend className={legend}>What do you paint? Choose all that apply.</legend>
          <div className="grid grid-cols-1 gap-2.5 text-[15px] sm:grid-cols-2 md:grid-cols-3">
            {specialities.map((s) => (
              <label
                key={s}
                className="flex cursor-pointer items-center gap-2.5 rounded-[14px] border-[1.5px] border-input px-4 py-3"
              >
                <Checkbox name="a-spec" value={s} />
                {s}
              </label>
            ))}
          </div>
        </fieldset>
        <div className="grid grid-cols-1 gap-[18px] sm:grid-cols-2">
          <Field
            id="a-link"
            label={
              <span>
                Portfolio link <span className="font-normal text-muted-foreground">(optional)</span>
              </span>
            }
          >
            <Input id="a-link" type="url" placeholder="Instagram, Behance or website" />
          </Field>
          <Field id="a-files" label="Photos of your work (at least 3)">
            <Input id="a-files" type="file" accept="image/*" multiple required />
          </Field>
        </div>
        <fieldset>
          <legend className={legend}>Can you work at height on ladders or scaffolding?</legend>
          <RadioGroup name="a-height" defaultValue="yes" className="flex flex-wrap gap-x-6 gap-y-3">
            <label className="flex cursor-pointer items-center gap-2">
              <RadioGroupItem value="yes" />
              Yes
            </label>
            <label className="flex cursor-pointer items-center gap-2">
              <RadioGroupItem value="no" />
              No, indoor and ground level only
            </label>
          </RadioGroup>
        </fieldset>
        <Field id="a-bio" label="About you">
          <Textarea
            id="a-bio"
            placeholder="Your style, the walls you are proudest of, and whether you work alone or with a crew."
          />
        </Field>
        <label className="flex cursor-pointer items-start gap-3 text-[15px]">
          <Checkbox required className="mt-[3px]" />I confirm the work I share is my own, and I agree to be contacted by
          Mural Planet on WhatsApp about my application.
        </label>
        <div className="flex flex-wrap items-center gap-4">
          <Button type="button">
            Submit application <Arrow />
          </Button>
          <span className="text-[15px] text-muted-foreground">Free to apply. No fees, ever.</span>
        </div>
      </form>
    </section>
  )
}
