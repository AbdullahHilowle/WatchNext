import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { expect, test } from 'vitest';
import Home from '@/app/page';

test('the landing page renders its heading without a browser or API', () => {
  const html = renderToStaticMarkup(createElement(Home));
  expect(html).toMatch(/<h1[^>]*>What will you watch next\?<\/h1>/);
});
