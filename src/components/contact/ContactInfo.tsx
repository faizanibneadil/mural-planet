import { email, hours, phone, social, studio, whatsappUrl } from '@/components/site/contact-details'
import { Arrow, WhatsAppIcon } from '@/components/site/icons'
import { PhotoPlaceholder } from '@/components/site/Photo'
import { buttonVariants } from '@/components/ui/button'
import { cn } from '@/lib/utils'

const details = [
  { label: 'Call', value: phone },
  { label: 'Email', value: email },
  { label: 'Studio', value: studio },
  { label: 'Hours', value: hours },
  { label: 'Follow', value: social },
]

export function ContactInfo() {
  return (
    <aside className="flex flex-col gap-7">
      <div className="reveal-right flex flex-col gap-3.5 rounded-[36px] bg-accent p-9 text-accent-foreground">
        <h2>WhatsApp a photo</h2>
        <p>A photo of the wall and rough measurements are all we need to start.</p>
        <a href={whatsappUrl} className={cn(buttonVariants(), 'self-start')}>
          <WhatsAppIcon />
          Chat on WhatsApp <Arrow />
        </a>
      </div>
      <dl className="reveal-right rv-d1 border-b">
        {details.map((d) => (
          <div key={d.label} className="grid grid-cols-[90px_1fr] gap-4 border-t py-4">
            <dt className="text-[15px] text-muted-foreground">{d.label}</dt>
            <dd className="font-semibold">{d.value}</dd>
          </div>
        ))}
      </dl>
      {/* Placeholder until a real map is added */}
      <PhotoPlaceholder label="Map: Karachi studio location" className="reveal-zoom rv-d2 aspect-16/10" />
    </aside>
  )
}
