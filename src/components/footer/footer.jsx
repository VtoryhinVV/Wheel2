import styles from './footer.module.css'
const imgs = [
	{ src: '/visa.svg', alt: 'visa' },
	{ src: '/mastercard.svg', alt: 'mastercard' },
	{ src: '/neteller.svg', alt: 'neteller' },
	{ src: '/ecoPayz.svg', alt: 'ecoPayz' },
	{ src: '/mifinity.svg', alt: 'mifinity' },
	{ src: '/paysafecard.svg', alt: 'paysafecard' },
	{ src: '/flexepin.svg', alt: 'flexepin' },
	{ src: '/neosurf.svg', alt: 'neosurf' },
	{ src: '/giropay.svg', alt: 'giropay' },
	{ src: '/interac.svg', alt: 'interac' },
	{ src: '/jeton.svg', alt: 'jeton' },
]

export default function Footer() {
	return (
		<footer className={styles.footer}>
			<div className='container'>
				<div className={styles.img}>
					{imgs.map((img, i) => (
						<img src={img.src} alt={img.alt} key={i} />
					))}
				</div>
				<p className={styles.description}>
					GG.BET is operated by Brivio Limited, a company registered in the
					Republic of Cyprus, with its principal place of business at: Office
					102, 12a Lekorpouzier, Limassol, Cyprus; Registration number:
					HE315596; VAT number 10315596b. All gambling services are licensed by
					Invicta Networks (License 8048/JAZ2012-009) N.V., Address: e-commerce
					park Vredenberg, Curacao, Netherlands Antilles, registration number:
					123787, which is a parent company of Brivio Limited. © 2025 GG.BET.
					All rights reserved.
				</p>
			</div>
		</footer>
	)
}
