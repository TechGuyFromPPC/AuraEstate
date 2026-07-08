'use client'
import { useState } from 'react'

export default function InquiryForm({ propertyTitle }: { propertyTitle: string }) {
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent'>('idle')

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setStatus('sending')
    // Here you would integrate with an API route or service like Resend
    await new Promise(resolve => setTimeout(resolve, 1000)) 
    setStatus('sent')
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4 mt-6 pt-6 border-t">
      {status === 'sent' ? (
        <p className="text-green-600 font-bold text-center">Message sent successfully!</p>
      ) : (
        <>
          <h4 className="font-bold text-zinc-900">Send an Inquiry</h4>
          <input required type="text" placeholder="Full Name" className="w-full p-3 border rounded-lg" />
          <input required type="email" placeholder="Your Email" className="w-full p-3 border rounded-lg" />
          <textarea required placeholder="Your concern..." className="w-full p-3 border rounded-lg h-24" />
          <button type="submit" disabled={status === 'sending'} className="w-full bg-zinc-100 hover:bg-zinc-200 py-3 rounded-lg font-bold transition-colors">
            {status === 'sending' ? 'Sending...' : 'Send Email Inquiry'}
          </button>
        </>
      )}
    </form>
  )
}