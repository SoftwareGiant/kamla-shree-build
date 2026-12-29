import ContactForm from '@/components/ContactForm';
import { site } from '@/lib/site';
export const metadata = { title: 'Contact', description: 'Ask for a quote or a conversation.' };
export default function Page() {
  return (
    <section className="contact">
      <div className="contact-side"><div><h1>Let’s talk about your building</h1><p>A rough size and a location are enough to begin.</p></div>
        <dl><div><dt>New projects</dt><dd><a href={`mailto:${site.salesEmail}`}>{site.salesEmail}</a></dd></div><div><dt>Everything else</dt><dd><a href={`mailto:${site.email}`}>{site.email}</a></dd></div><div><dt>Phone</dt><dd>{site.phone}</dd></div><div><dt>Office</dt><dd>{site.address.map((a) => <span key={a}>{a}</span>)}</dd></div><div><dt>Hours</dt><dd>{site.hours}</dd></div></dl></div>
      <div className="contact-form"><h2>Project enquiry</h2><ContactForm /></div>
    </section>
  );
}
