import Image from 'next/image'


import img from '../public/profile.png'
import Image from 'next/image'

const Skill = ({ children }) => (
    <li className="bg-white/5 border border-white/5 rounded-md px-3 py-2">{children}</li>
)

export default function Home() {
    return (
        <div className="min-h-screen gradient-bg text-slate-100">
            <main className="max-w-4xl mx-auto p-8">
                <header className="flex items-center gap-6 mb-8">
                    <div className="w-28 h-28 rounded-full bg-slate-700 flex items-center justify-center text-2xl font-semibold">
                        <Image
                            src="/profile.png"
                            alt="Dr. Hasnain Sikandar"
                            width={100}
                            height={100}
                            className="rounded-full"
                        />
                    </div>
                    <div>
                        <h1 className="text-3xl font-bold">Dr. Hasnain Sikandar</h1>
                        <p className="text-slate-300">MBBS — Sheikh Zayed Medical College, Rahim Yar Khan</p>
                    </div>
                </header>

                <section className="mb-8">
                    <h2 className="text-2xl font-semibold mb-3">About</h2>
                    <p className="text-slate-300 leading-relaxed">
                        I am Dr. Hasnain Sikandar. I have completed MBBS from Sheikh Zayed Medical College, Rahim Yar Khan. I have worked as a House Physician and Surgeon (2024-25). My clinical experience spans General Surgery, Urology, General Medicine, Pediatrics and Emergency Care.
                    </p>
                </section>

                <section className="mb-8">
                    <h2 className="text-2xl font-semibold mb-3">Clinical Skills & Procedures</h2>
                    <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 list-none p-0">
                        <Skill>IV cannulation</Skill>
                        <Skill>Blood sampling</Skill>
                        <Skill>NG tube insertion</Skill>
                        <Skill>Foley's catheterization</Skill>
                        <Skill>Suprapubic catheterization</Skill>
                        <Skill>Percutaneous Nephrostomy</Skill>
                        <Skill>Lumbar puncture</Skill>
                        <Skill>Ascitic tap</Skill>
                        <Skill>Pleural tap</Skill>
                        <Skill>Pediatric ETT insertion</Skill>
                        <Skill>Pediatric dose calculation</Skill>
                        <Skill>Pediatric common disease management</Skill>
                        <Skill>General Surgery</Skill>
                        <Skill>Urology</Skill>
                        <Skill>General Medicine</Skill>
                        <Skill>Pediatrics Medicine</Skill>
                    </ul>
                </section>

                <section className="mb-8">
                    <h2 className="text-2xl font-semibold mb-3">Clinical Experience & Responsibilities</h2>
                    <ul className="list-disc pl-5 text-slate-300">
                        <li>House Physician and Surgeon (2024-25)</li>
                        <li>OPD and Emergency Care — triage, stabilization, clinical decision making</li>
                        <li>Diagnosis making and inpatient management across medicine, surgery and pediatrics</li>
                        <li>Performing and assisting procedures: LP, ascitic/pleural taps, catheterizations, IV access</li>
                        <li>Management of common urological and pediatric illnesses</li>
                    </ul>
                </section>

                <section className="mb-8">
                    <h2 className="text-2xl font-semibold mb-3">Contact</h2>
                    <p className="text-slate-300">For professional inquiries, referrals, or collaborations, you can contact me via email: <a href='mailto:s207557553@gmail.com' className="font-medium" >s207557553@gmail.com</a>
                        or phone number: <a href='tel:923117907036' className="font-medium">03117907036</a>
                    </p>
                </section>

                <footer className="pt-8 border-t border-white/5 text-slate-400 text-sm">
                    © {new Date().getFullYear()} Dr. Hasnain Sikandar — MBBS
                </footer>
            </main>
        </div>
    )
}
