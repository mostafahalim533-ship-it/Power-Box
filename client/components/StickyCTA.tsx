import { motion } from "framer-motion";
import { ShoppingCart } from "lucide-react";
import { Button } from "@/components/ui/button";

interface StickyCTAProps {
  onClick: () => void;
}

export function StickyCTA({ onClick }: StickyCTAProps) {
  return (
    <motion.div
      initial={{ y: 100 }}
      animate={{ y: 0 }}
      className="fixed bottom-0 left-0 right-0 z-50 p-4 bg-gradient-to-t from-white via-white/90 to-transparent backdrop-blur-sm md:hidden"
    >
      <Button
        onClick={onClick}
        size="lg"
        className="w-full bg-gradient-to-r from-fresh-walmart-blue to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white py-4 text-lg font-bold rounded-2xl shadow-2xl hover:shadow-3xl transform hover:scale-105 transition-all duration-300"
      >
        Buy Now on Walmart
        <ShoppingCart className="ml-2 h-5 w-5" />
      </Button>
    </motion.div>
  );
}
