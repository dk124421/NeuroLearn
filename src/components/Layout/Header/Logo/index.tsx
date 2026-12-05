import Link from "next/link";
import { BrainCircuit } from "lucide-react";

const Logo: React.FC = () => {
  return (
    <Link href="/" className="inline-flex items-center gap-2.5 group">
      <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-primary to-secondary text-white shadow-sm group-hover:scale-105 transition-transform">
        <BrainCircuit className="w-5 h-5" />
      </div>
      <span className="text-xl sm:text-2xl font-extrabold tracking-tight text-midnight_text">
        Neuro<span className="text-primary">Learn</span>
        <span className="inline-block w-1.5 h-1.5 rounded-full bg-primary ml-0.5 mb-0.5" />
      </span>
    </Link>
  );
};

export default Logo;
