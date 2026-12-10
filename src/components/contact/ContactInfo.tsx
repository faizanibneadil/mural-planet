import { buttonVariants } from '@/components/ui/button'
import { cn } from '@/lib/utils'
import { phone, whatsappUrl } from './contact-details'

const details = [
  { label: 'Call us', value: phone, note: 'Mon–Sat, 10am–7pm' },
  { label: 'Email', value: 'hello@muralplanet.pk', note: 'We reply within a working day' },
  { label: 'Studio', value: 'Karachi, Sindh', note: 'Site visits anywhere in the city' },
  { label: 'Follow', value: 'Instagram · Facebook', note: 'New walls every week' },
]

export function ContactInfo() {
  return (
    <div className="flex flex-col gap-4">
      <div className="flex flex-col gap-3 rounded-[2rem] bg-accent p-[30px] text-accent-foreground">
        <span className="font-heading text-[26px] leading-[1.2] font-bold">Fastest way: WhatsApp a photo</span>
        <span className="text-[15px]">Send a photo of the wall with rough measurements. That is all we need to start.</span>
        <a href={whatsappUrl} className={cn(buttonVariants({ size: 'lg' }), 'self-start')}>
          Chat on WhatsApp
        </a>
      </div>
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        {details.map((d) => (
          <div key={d.label} className="flex flex-col gap-0.5 rounded-[24px] bg-card px-[22px] py-5">
            <span className="text-[13px] font-bold tracking-[0.06em] text-accent-strong uppercase">{d.label}</span>
            <span className="font-heading text-[19px] font-bold">{d.value}</span>
            <span className="text-sm text-muted-foreground">{d.note}</span>
          </div>
        ))}
      </div>
      {/* Placeholder until a real map is added */}
      <div className="grid h-[200px] place-items-center rounded-[24px] bg-card text-sm text-muted-foreground">
        Map — Karachi studio location
      </div>
    </div>
  )
}
