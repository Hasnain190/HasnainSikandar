import '../styles/globals.css'
import Head from 'next/head'

export default function App({ Component, pageProps }) {
    return (
        <>
            <Head>
                <meta name="viewport" content="width=device-width, initial-scale=1" />
                <title>Dr. Hasnain Sikandar — Portfolio</title>
                <meta name="description" content="Portfolio of Dr. Hasnain Sikandar — MBBS. House Physician & Surgeon. Clinical skills and experience in General Surgery, Urology, Pediatrics, Emergency Care and more." />
            </Head>
            <Component {...pageProps} />
        </>
    )
}
