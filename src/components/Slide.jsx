import { motion } from 'framer-motion';
import { colors } from '../colors';
import './Slide.css';

const Slide = ({ children, background, index }) => {
  return (
    <motion.div
      className="slide"
      style={{
        background: background || `linear-gradient(135deg, ${colors.bgDark} 0%, ${colors.bgLight} 100%)`,
      }}
      initial={{ opacity: 0, x: 100 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -100 }}
      transition={{ 
        duration: 0.6,
        ease: [0.43, 0.13, 0.23, 0.96]
      }}
    >
      <div className="slide-content">
        {children}
      </div>
      <div className="slide-number">
        {index + 1}
      </div>
    </motion.div>
  );
};

export default Slide;
