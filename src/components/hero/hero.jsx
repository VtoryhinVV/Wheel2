import Wheel from '../wheel/wheel'
import styles from './hero.module.css'
export default function Hero() {
	return (
		<section className={styles.hero}>
			<div className='container'>
				<img src='/Logo.svg' alt='Logo' className={styles.logo} />
				<h1 className={styles.title}>
					SPIN THE LUCKY WHEEL <br /> TO GET THE BONUSES
				</h1>
				<Wheel />
			</div>

			<picture>
				<source srcSet='/chiken.png' media='(min-width: 768px)' />

				<img src='/chikenMob.png' alt='chiken' className={styles.chiken} />
			</picture>
		</section>
	)
}
