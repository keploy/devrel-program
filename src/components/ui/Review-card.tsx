import Image from 'next/image';
import { FaQuoteLeft } from 'react-icons/fa';

interface ReviewCardProps {
    name: string;
    work: string;
    profilePhoto: string;
    review: string;
}

export const ReviewCard = ({ name, work, profilePhoto, review }:ReviewCardProps) => {
  return (
    <div className="flex flex-col p-8 bg-white/60 backdrop-blur-lg rounded-[2.5rem] border border-white/40 shadow-xl shadow-orange-100/20 transition-all hover:-translate-y-2 duration-300 h-full">
      <div className="text-[#FF914D]/20 mb-4">
        <FaQuoteLeft size={30} />
      </div>

      <p className="text-slate-600 italic leading-relaxed mb-8 fgrow">
        "{review}"
      </p>

      <div className="flex items-center gap-4 border-t border-slate-100 pt-6 mt-auto">
        <div className="relative w-14 h-14 shrink-0 overflow-hidden rounded-full border-2 border-[#FF914D]/20">
          <Image 
            src={profilePhoto} 
            alt={name} 
            fill 
            className="object-cover"
            quality={75}
          />
        </div>
        <div className="text-left">
          <h5 className="font-bold text-slate-900 leading-none mb-1">{name}</h5>
          <p className="text-xs font-semibold text-[#FF914D] uppercase tracking-wider">
            {work}
          </p>
        </div>
      </div>
    </div>
  );
};