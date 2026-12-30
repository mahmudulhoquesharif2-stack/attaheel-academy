import type { Metadata } from 'next'
import Link from 'next/link'

export const metadata: Metadata = { title: 'Refund policy | At Taheel Academy' }

export default function RefundPage() {
  return (
    <main style={{ minHeight: '100vh', background: '#e7e7f7', color: '#1e1b3a', padding: '48px 16px' }}>
      <div style={{ maxWidth: 640, margin: '0 auto', background: '#fff', borderRadius: 24, padding: 28, lineHeight: 1.8 }}>
        <section lang="en" dir="ltr">
          <h1 style={{ fontSize: 26, fontWeight: 700 }}>Refund policy</h1>
          <ul style={{ listStyle: 'disc', paddingLeft: 20, marginTop: 12 }}>
            <li>Cancel before classes start and you get all your money back.</li>
            <li>After classes start, ask within 3 days of the start date to get all your money back.</li>
            <li>After those 3 days, fees are not refunded.</li>
          </ul>
        </section>
        <section lang="bn" dir="ltr" style={{ marginTop: 28 }}>
          <h2 style={{ fontSize: 22, fontWeight: 700 }}>টাকা ফেরতের নিয়ম</h2>
          <ul style={{ listStyle: 'disc', paddingLeft: 20, marginTop: 12 }}>
            <li>ক্লাস শুরুর আগে ভর্তি বাতিল করলে পুরো টাকা ফেরত পাবেন।</li>
            <li>ক্লাস শুরুর পরে ৩ দিনের মধ্যে চাইলে পুরো টাকা ফেরত পাবেন।</li>
            <li>৩ দিন পার হলে ফি ফেরত দেওয়া হয় না।</li>
          </ul>
        </section>
        <p dir="ltr" style={{ marginTop: 28 }}>
          WhatsApp:{' '}
          <a href="https://wa.me/8801310787139" style={{ color: '#4330b8', fontWeight: 700 }}>01310787139</a>
        </p>
        <p style={{ marginTop: 16 }}>
          <Link href="/" style={{ color: '#4330b8' }}>← Home</Link>
        </p>
      </div>
    </main>
  )
}
