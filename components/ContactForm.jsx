'use client';
import { useEffect, useRef, useState } from 'react';
import { site, solutions } from '@/lib/site';

/* No backend yet: submitting opens the visitor's email app with the enquiry filled in.
   To store or send enquiries from the server, replace the body of `submit` with a fetch to your API. */
export default function ContactForm() {
  const form = useRef(null);
  const [sent, setSent] = useState('');
  useEffect(() => {
    const q = new URLSearchParams(location.search), f = form.current.elements;
    const size = ['width', 'length', 'height'].map((k) => parseFloat(q.get(k)));
    if (size.every((v) => v > 0)) {
      f.type.value = solutions[0].name;
      f.details.value = `Building size: ${size[0]} m wide × ${size[1]} m long × ${size[2]} m to the eaves.\n`;
    }
    const s = solutions.find((x) => x.slug === q.get('solution'));
    if (s) f.type.value = s.name;
  }, []);
  const submit = (e) => {
    e.preventDefault();
    const d = Object.fromEntries(new FormData(e.currentTarget));
    const body = `Name: ${d.name}\nCompany: ${d.company || '-'}\nEmail: ${d.email}\nPhone: ${d.phone}\nProject type: ${d.type}\nLocation: ${d.place || '-'}\n\n${d.details}`;
    setSent(body);
    location.href = `mailto:${site.salesEmail}?subject=${encodeURIComponent(`Enquiry: ${d.type}`)}&body=${encodeURIComponent(body)}`;
  };
  const F = ({ id, label, ...p }) => <div className="field"><label htmlFor={id}>{label}</label><input id={id} name={id} {...p} /></div>;
  return (
    <form ref={form} className="form" onSubmit={submit}>
      {F({ id: 'name', label: 'Your name', required: true, autoComplete: 'name' })}
      {F({ id: 'company', label: 'Company (optional)', autoComplete: 'organization' })}
      {F({ id: 'email', label: 'Email', type: 'email', required: true, autoComplete: 'email' })}
      {F({ id: 'phone', label: 'Phone', type: 'tel', required: true, autoComplete: 'tel', pattern: '[0-9+() \\-]{8,}', title: 'At least 8 digits' })}
      <div className="field"><label htmlFor="type">What do you need?</label><select id="type" name="type">{solutions.map((s) => <option key={s.slug}>{s.name}</option>)}<option>Something else</option></select></div>
      {F({ id: 'place', label: 'Site location (optional)' })}
      <div className="field wide"><label htmlFor="details">About the project</label><textarea id="details" name="details" rows="6" required placeholder="Size, use, timeline, anything already decided" /></div>
      <div className="wide"><button className="btn">Write the email</button><p className="note">This opens your email app with everything filled in. Nothing is sent until you press send there.</p></div>
      {sent && <div className="wide sent" role="status"><b>Your email app should be open now.</b><p>If it did not open, copy this and send it to {site.salesEmail}.</p><pre>{sent}</pre></div>}
    </form>
  );
}
