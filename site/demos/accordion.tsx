'use client';

import { Accordion } from '@briar-ui/react/accordion';

const questions = [
  {
    value: 'what',
    title: 'What does Briar add to Base UI?',
    body: 'A finish. Every part and prop is Base UI’s own; Briar decides how each one looks, lines up and moves.',
  },
  {
    value: 'restyle',
    title: 'Can I restyle it?',
    body: 'Yes. All of Briar sits in one cascade layer, so any rule you write wins without a specificity fight.',
  },
  {
    value: 'flat',
    title: 'What if I want it flat?',
    body: 'Set --briar-relief to 0. Borders and fills carry every meaning on their own.',
  },
];

export default function AccordionDemo() {
  return (
    <Accordion.Root defaultValue={['what']} style={{ inlineSize: '22rem', maxInlineSize: '100%' }}>
      {questions.map((question) => (
        <Accordion.Item key={question.value} value={question.value}>
          <Accordion.Header>
            <Accordion.Trigger>{question.title}</Accordion.Trigger>
          </Accordion.Header>
          <Accordion.Panel>{question.body}</Accordion.Panel>
        </Accordion.Item>
      ))}
    </Accordion.Root>
  );
}
