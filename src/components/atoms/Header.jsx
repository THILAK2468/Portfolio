import { motion } from 'framer-motion';
import { styles } from '../../constants/styles';
import { textVariant } from '../../utils/motion';

export function Header({ useMotion = true, p, h2 }) {
  const content = (
    <>
      <p className={styles.sectionSubText}>{p}</p>
      <h2 className={styles.sectionHeadText}>{h2}</h2>
    </>
  );

  return useMotion ? (
    <motion.div variants={textVariant()}>{content}</motion.div>
  ) : (
    <div>{content}</div>
  );
}
