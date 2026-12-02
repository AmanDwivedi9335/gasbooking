import Image from 'next/image';
import { Sun } from 'lucide-react';

export function Brand() {
  return <span className="brand-identity">
    <Image className="brand-logo" src="/brand/navkiran-logo.png" alt="NavKiran Enterprises" width={1536} height={1024} sizes="(max-width: 610px) 190px, 240px"/>
    <span className="brand-compact" aria-hidden="true"><Sun size={27}/></span>
  </span>;
}
