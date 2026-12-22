'use client';

import { Accordion } from '@briar-ui/react/accordion';

const questions = [
  { title: 'Subscriptions', answer: 'Four issues a year. Stop whenever you like.' },
  { title: 'Delivery', answer: 'Posted the week it is printed, to any address.' },
  { title: 'Back issues', answer: 'Every issue stays in print. Order it by season.' },
];

export default function AccordionDemo() {
  return (
    <Accordion.Root defaultValue={['Delivery']} style={{ width: 'min(20rem, 100%)' }}>
      {questions.map(({ title, answer }) => (
        <Accordion.Item key={title} value={title}>
          <Accordion.Header>
            <Accordion.Trigger>{title}</Accordion.Trigger>
          </Accordion.Header>
          <Accordion.Panel>{answer}</Accordion.Panel>
        </Accordion.Item>
      ))}
    </Accordion.Root>
  );
}
