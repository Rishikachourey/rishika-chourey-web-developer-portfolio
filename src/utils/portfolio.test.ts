import test from 'node:test';
import assert from 'node:assert/strict';
import { DEFAULT_PORTFOLIO } from '../data/defaultPortfolio';
import {
  buildMailtoHref,
  buildTelHref,
  buildWhatsAppHref,
  filterProjects,
  formatDisplayUrl,
  formatInquiryMessage,
  normalizeExternalUrl,
  parsePortfolioJson,
  validateContactForm,
} from './portfolio';

test('normalizeExternalUrl accepts valid URLs, adds https, and blocks unsafe schemes', () => {
  assert.equal(normalizeExternalUrl('https://shareowheels.com/'), 'https://shareowheels.com/');
  assert.equal(normalizeExternalUrl('bojotech.com'), 'https://bojotech.com/');
  assert.equal(normalizeExternalUrl('http://example.com/test'), 'http://example.com/test');
  assert.equal(normalizeExternalUrl('javascript:alert(1)'), '#');
  assert.equal(normalizeExternalUrl('data:text/html,hi'), '#');
  assert.equal(normalizeExternalUrl('   '), '#');
});

test('formatDisplayUrl strips protocol, www prefix, and trailing slash', () => {
  assert.equal(formatDisplayUrl('https://www.screenbros.in/web/'), 'screenbros.in/web');
  assert.equal(formatDisplayUrl('https://shareowheels.com/'), 'shareowheels.com');
  assert.equal(formatDisplayUrl('https://www.bojotech.com/'), 'bojotech.com');
});

test('buildTelHref and buildWhatsAppHref sanitize numbers and encode text', () => {
  assert.equal(buildTelHref('+91 98765-43210'), 'tel:+919876543210');
  assert.equal(buildTelHref('98765 43210'), 'tel:9876543210');
  assert.equal(buildTelHref(''), '#');

  assert.equal(
    buildWhatsAppHref('+91 98765 43210', 'Hi Rishika!'),
    'https://wa.me/919876543210?text=Hi%20Rishika!'
  );
  assert.equal(buildWhatsAppHref('', 'Hello'), '#');
});

test('buildMailtoHref encodes subject and body with %20 spaces', () => {
  const href = buildMailtoHref(
    'rishikachourey2001@gmail.com',
    'Website Inquiry',
    'Need an e-commerce store'
  );
  assert.equal(
    href,
    'mailto:rishikachourey2001@gmail.com?subject=Website%20Inquiry&body=Need%20an%20e-commerce%20store'
  );
  assert.equal(buildMailtoHref('', 'Subject', 'Body'), '#');
});

test('validateContactForm enforces required fields and email/phone formats', () => {
  const emptyErrors = validateContactForm({
    name: '',
    email: '',
    phone: '123',
    service: 'Landing Pages & Portfolios',
    budget: '',
    message: 'short',
  });
  assert.ok(emptyErrors.name);
  assert.ok(emptyErrors.email);
  assert.ok(emptyErrors.phone);
  assert.ok(emptyErrors.message);

  const validErrors = validateContactForm({
    name: 'Ananya Verma',
    email: 'ananya@example.com',
    phone: '+91 99887 76655',
    service: 'E-Commerce & Shopify Stores',
    budget: '₹35,000',
    message: 'Looking for a Shopify store for handmade candles.',
  });
  assert.deepEqual(validErrors, {});
});

test('formatInquiryMessage includes owner name, client info, and details', () => {
  const message = formatInquiryMessage(
    {
      name: 'Karan',
      email: 'karan@example.com',
      phone: '+91 91234 56789',
      service: 'React.js Web Applications',
      budget: '₹50,000',
      message: 'Need a modern landing page with interactive demos.',
    },
    'Rishika Chourey'
  );
  assert.match(message, /Hi Rishika Chourey/);
  assert.match(message, /React\.js Web Applications/);
  assert.match(message, /karan@example\.com/);
  assert.match(message, /\+91 91234 56789/);
});

test('filterProjects filters accurately across categories and returns all for All', () => {
  const all = filterProjects(DEFAULT_PORTFOLIO.projects, 'All');
  assert.equal(all.length, 5);

  const ecommerce = filterProjects(DEFAULT_PORTFOLIO.projects, 'E-Commerce');
  assert.equal(ecommerce.length, 1);
  assert.equal(ecommerce[0].id, 'om-creation');

  const php = filterProjects(DEFAULT_PORTFOLIO.projects, 'PHP & CodeIgniter');
  assert.equal(php.length, 1);
  assert.equal(php[0].id, 'screenbros');
});

test('parsePortfolioJson roundtrips valid data and rejects corrupted JSON', () => {
  const raw = JSON.stringify(DEFAULT_PORTFOLIO);
  const parsed = parsePortfolioJson(raw);
  assert.ok(parsed);
  assert.equal(parsed.profile.name, 'Rishika Chourey');
  assert.equal(parsed.projects.length, 5);

  assert.equal(parsePortfolioJson('{broken json'), null);
  assert.equal(parsePortfolioJson('{"profile":{}}'), null);
});
