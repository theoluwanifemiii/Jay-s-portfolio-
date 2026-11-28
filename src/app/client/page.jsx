import Questionnaire from '@/components/client/Questionnaire';

export const metadata = {
  title: 'Client brief',
  robots: { index: false },
};

export default function ClientPage() {
  return <Questionnaire />;
}
