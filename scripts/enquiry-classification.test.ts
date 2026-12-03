import assert from 'node:assert/strict';
import test from 'node:test';
import { classifyEnquiry } from '../src/lib/enquiry-classification';

test('classifies by the specific request before the course interest', () => {
  assert.equal(classifyEnquiry({ interest: 'JEE Preparation', message: 'What are the fees?' }), 'FEES');
});

test('classifies common course enquiries from interest', () => {
  assert.equal(classifyEnquiry({ interest: 'NEET Preparation' }), 'NEET_PREPARATION');
  assert.equal(classifyEnquiry({ interest: 'Olympiads' }), 'OLYMPIAD_PREPARATION');
});

test('uses the general category when details do not match a known topic', () => {
  assert.equal(classifyEnquiry({ interest: 'Other', message: 'Please call me back.' }), 'GENERAL');
});
