export type EmblemKey = 'univalle' | 'sena' | 'colegio' | 'alura' | 'cisco';

interface EmblemConfig {
  src: string;
  bgClass: string;
  imgClass: string;
}

const emblemMap: Record<EmblemKey, EmblemConfig> = {
  univalle: {
    src: '/emblemas/univalle.svg',
    bgClass: 'bg-white border-[var(--border-subtle)]',
    imgClass: 'w-full h-full object-contain',
  },
  sena: {
    src: '/emblemas/sena.svg',
    bgClass: 'bg-white border-[var(--border-subtle)]',
    imgClass: 'w-full h-full object-contain',
  },
  colegio: {
    src: '/emblemas/iensecan.webp',
    bgClass: 'bg-white border-[var(--border-subtle)]',
    imgClass: 'w-full h-full object-contain',
  },
  alura: {
    src: '/emblemas/alura.svg',
    bgClass: 'bg-[#051933] border-[#13325b]',
    imgClass: 'w-full h-full object-contain p-0.5',
  },
  cisco: {
    src: '/emblemas/cisco.svg',
    bgClass: 'bg-white border-[var(--border-subtle)]',
    imgClass: 'w-full h-full object-contain p-0.5',
  },
};

interface InstitutionEmblemProps {
  emblem: EmblemKey;
  label: string;
}

export function InstitutionEmblem({ emblem, label }: InstitutionEmblemProps) {
  const cfg = emblemMap[emblem];

  return (
    <div
      title={label}
      className={`shrink-0 w-20 h-20 sm:w-[88px] sm:h-[88px] rounded-2xl border flex items-center justify-center p-2.5 shadow-xs ${cfg.bgClass}`}
    >
      <img
        src={cfg.src}
        alt={`Emblema oficial de ${label}`}
        width={72}
        height={72}
        loading="lazy"
        decoding="async"
        className={cfg.imgClass}
      />
    </div>
  );
}
