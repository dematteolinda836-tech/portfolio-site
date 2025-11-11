import { motion } from "framer-motion";
import PDFDownload from "./PDFDownload";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="py-16 px-8 border-t border-border">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="flex flex-col md:flex-row justify-between items-start md:items-center gap-8"
        >
          <div className="space-y-2">
            <p className="text-sm text-muted-foreground">
              © {currentYear} Creative Portfolio. All rights reserved.
            </p>
            <p className="text-xs text-muted-foreground">
              Designed with Swiss principles · Built with modern web technologies
            </p>
          </div>

          <PDFDownload />
        </motion.div>
      </div>
    </footer>
  );
}
