import { useState } from 'react';
import assetUrl from '../../utils/assetUrl';
import styles from './Card.module.css';

const FALLBACK_IMAGE = '/images/personal.svg';

/**
 * Card — reusable presentational component (Part 1, Task 1).
 *
 * Displays an image, a title and a description, all passed in as props, so
 * the same Card can show todos, products, articles, etc. Anything extra
 * (badges, buttons) is passed through `badge` and `children`, which keeps the
 * Card generic — it knows nothing about todos or Redux.
 *
 * @param {object}          props
 * @param {string}          props.image          image URL (app-relative or absolute)
 * @param {string}          [props.imageAlt=''] alt text; '' marks the image decorative
 * @param {React.ReactNode} props.title          heading content (text or a <Link>)
 * @param {string}          [props.description]
 * @param {React.ReactNode} [props.badge]        small label over the image
 * @param {boolean}         [props.muted]        dimmed style (e.g. completed todos)
 * @param {'h2'|'h3'|'h4'}  [props.headingLevel='h3']
 * @param {React.ReactNode} [props.children]     footer content, e.g. action buttons
 */
function Card({
  image,
  imageAlt = '',
  title,
  description,
  badge,
  muted = false,
  headingLevel: Heading = 'h3',
  children,
}) {
  // Remember which image failed, so a new `image` prop gets a fresh attempt.
  const [failedImage, setFailedImage] = useState(null);
  const imgSrc = assetUrl(!image || failedImage === image ? FALLBACK_IMAGE : image);

  return (
    <article className={`${styles.card} ${muted ? styles.muted : ''}`}>
      <div className={styles.media}>
        <img
          className={styles.image}
          src={imgSrc}
          alt={imageAlt}
          loading="lazy"
          width="400"
          height="225"
          // Fall back to a local illustration if the image fails to load
          onError={() => setFailedImage(image)}
        />
        {badge && <span className={styles.badge}>{badge}</span>}
      </div>

      <div className={styles.body}>
        <Heading className={styles.title}>{title}</Heading>
        {description ? (
          <p className={styles.description}>{description}</p>
        ) : (
          <p className={`${styles.description} ${styles.placeholder}`}>No description</p>
        )}
      </div>

      {children && <div className={styles.footer}>{children}</div>}
    </article>
  );
}

export default Card;
