import Hero from '@/components/Hero';
import Stats from '@/components/Stats';
import Services from '@/components/Services';
import Process from '@/components/Process';
import WhyChoose from '@/components/WhyChoose';
import Standards from '@/components/Standards';
import Resources from '@/components/Resources';
import Cases from '@/components/Cases';
import CustomerTypes from '@/components/CustomerTypes';
import ContactForm from '@/components/ContactForm';

export default function Home() {
  return (
    <>
      <Hero />
      <Stats />
      <Services />
      <Process />
      <WhyChoose />
      <Standards />
      <Resources />
      <Cases />
      <CustomerTypes />
      <ContactForm />
    </>
  );
}
