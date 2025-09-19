import Wheel from '../wheel/wheel'
import styles from './hero.module.css'
export default function Hero() {
	return (
		<section className={styles.hero}>
			<div className='container'>
				<img src='/Logo.svg' alt='Logo' className={styles.logo} />
				<h1 className={styles.title}>
					<span className={styles.pink}>SPIN</span> THE LUCKY WHEEL <br /> TO
					GET THE <span className={styles.yellow}>BONUSES</span>
				</h1>
				<Wheel />
			</div>

			<picture>
				<source srcSet='/genie.png' media='(min-width: 768px)' />

				<img src='/geniemini.png' alt='genie' className={styles.genie} />
			</picture>
			<img src='/treasure.png' alt='treasure' className={styles.treasure} />
		</section>
	)
}
