'use client'

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useLanguage } from '@/contexts/LanguageContext';
import { localizePath } from '@/i18n/routing';

// Old URL: forwards visitors to the real BioRepair Pro product page.
const TARGET = '/shop/renew/biorepair-pro/';

const RenewBioRepairPro = () => {
  const router = useRouter();
  const { language } = useLanguage();
  const target = localizePath(TARGET, language);

  useEffect(() => {
    router.replace(target);
  }, [router, target]);

  return (
    <div className="min-h-[50vh] flex items-center justify-center">
      <a href={target} className="text-brand-gold underline">RENEW BioRepair Pro</a>
    </div>
  );
};

export default RenewBioRepairPro;
