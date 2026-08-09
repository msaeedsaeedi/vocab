'use client';
import { FormEvent, useState } from 'react';
export function EarlyAccessForm({ label = 'Join early access' }: { label?: string }) { const [state,setState]=useState<'idle'|'loading'|'success'|'error'>('idle'); const action=process.env.NEXT_PUBLIC_EARLY_ACCESS_ACTION;
  function submit(e: FormEvent<HTMLFormElement>) { if (!action) return; e.preventDefault(); setState('loading'); fetch(action,{method:'POST',body:new FormData(e.currentTarget),mode:'no-cors'}).then(()=>setState('success')).catch(()=>setState('error')); }
  if(state==='success') return <p className="form-message" role="status">You’re on the list. We’ll be in touch.</p>;
  return <form className="access-form" action={action || 'mailto:hello@vocab.example'} method={action?'post':'get'} onSubmit={submit}><label className="sr-only" htmlFor="email">Email address</label><input id="email" name="email" type="email" required placeholder="you@example.com" autoComplete="email"/><button className="button button-amber" type="submit" disabled={state==='loading'}>{state==='loading'?'Sending…':label}</button>{state==='error'&&<span className="form-error" role="alert">Something went wrong. Please try again.</span>}</form>;
}
