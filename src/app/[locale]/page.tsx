import { setRequestLocale } from 'next-intl/server';
import { LOCALES } from '@/types';
import Navbar from '@/components/public/Navbar';
import Hero from '@/components/public/Hero';
import Portfolio from '@/components/public/Portfolio';
import About from '@/components/public/About';
import Services from '@/components/public/Services';
import Contact from '@/components/public/Contact';
import Footer from '@/components/public/Footer';
import { demoWorks, demoServices, demoAbout } from '@/lib/demo-data';

import { createClient } from '@/lib/supabase/server';

export function generateStaticParams() {
  return LOCALES.map((locale) => ({ locale }));
}

export default async function LocalePage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  
  setRequestLocale(locale);

  const supabase = await createClient();
  
  // Fetch works from Supabase, order them correctly
  const { data: dbWorks } = await supabase
    .from('works')
    .select('*')
    .order('display_order', { ascending: true });

  // Fetch exchange rates
  const { data: ratesData } = await supabase.from('settings').select('value').eq('id', 'exchange_rates').single();
  const rates = ratesData?.value || { USD_TO_UZS: 12500, USD_TO_RUB: 90 };

  // Fetch services
  const { data: dbServices } = await supabase
    .from('services')
    .select('*')
    .order('display_order', { ascending: true });

  // Fetch about
  const { data: dbAbout } = await supabase
    .from('about')
    .select('*')
    .maybeSingle();

  const works = dbWorks && dbWorks.length > 0 ? dbWorks : [...demoWorks].sort((a, b) => a.display_order - b.display_order);
  const services = dbServices && dbServices.length > 0 ? dbServices : [...demoServices].sort((a, b) => a.display_order - b.display_order);
  const about = dbAbout || demoAbout;

  return (
    <div className="min-h-screen bg-[#05050a] selection:bg-cyan-500/30 selection:text-cyan-200">
      <Navbar />
      
      <main>
        <Hero />
        <Portfolio works={works} locale={locale} />
        <Services services={services} locale={locale} rates={rates} />
        <About about={about} locale={locale} />
        <Contact />
      </main>

      <Footer />
    </div>
  );
}
