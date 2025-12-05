import { motion } from "framer-motion";

type HeroProps = {
  title: string;
  subtitle?: string;
  background: string;
};

export default function Hero({ title, subtitle, background }: HeroProps) {
  return (
    <motion.header
      className="hero"
      style={{
        backgroundImage: `url(${background})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
      }}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 1 }}
    >
      <div className="hero-overlay">
        <motion.div
          className="container hero-text"
          initial={{ y: 30, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.3 }}
        >
          <h1>{title}</h1>
          {subtitle && <p>{subtitle}</p>}
        </motion.div>
      </div>
    </motion.header>
  );
}
