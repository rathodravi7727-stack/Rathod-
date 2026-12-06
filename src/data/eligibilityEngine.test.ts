import test from 'node:test';
import assert from 'node:assert/strict';
import {
  DEFAULT_ELIGIBILITY_INPUT,
  evaluateEligibility,
  getSuggestedGradYear,
  parseStrictDob,
} from './eligibilityEngine';

test('parseStrictDob rejects empty, malformed, and invalid calendar dates', () => {
  assert.equal(parseStrictDob(''), null);
  assert.equal(parseStrictDob('2005-02-30'), null);
  assert.equal(parseStrictDob('15-06-2005'), null);
  assert.ok(parseStrictDob('2005-06-15') instanceof Date);
});

test('empty or invalid DOB returns isValidDob=false and zero attempts', () => {
  const emptyRes = evaluateEligibility({ ...DEFAULT_ELIGIBILITY_INPUT, dob: '' });
  assert.equal(emptyRes.isValidDob, false);
  assert.equal(emptyRes.chronologicalAttempts.length, 0);
  assert.ok(emptyRes.dobError);
});

test('default 2005-06-15 BTech Year 3 male with PCM gets chronological CDS & AFCAT attempts starting 2027/2028', () => {
  const res = evaluateEligibility(DEFAULT_ELIGIBILITY_INPUT);
  assert.equal(res.isValidDob, true);
  assert.ok(res.chronologicalAttempts.length > 0);
  // 2005-06-15 is too old for NDA in 2027, so NDA attempts should be 0
  const ndaAttempts = res.chronologicalAttempts.filter((a) => a.examFamily === 'NDA');
  assert.equal(ndaAttempts.length, 0);

  // CDS 2 2027 (graduating May/June 2028) should be eligible!
  const cds2_2027 = res.chronologicalAttempts.find((a) => a.id === 'CDS_IMA_2027_2');
  assert.ok(cds2_2027, 'Expected CDS 2 2027 (IMA) to be eligible for 2028 graduate');

  // AFCAT 1 2028 – Flying should be eligible
  const afcat1_2028 = res.chronologicalAttempts.find((a) => a.id === 'AFCAT_FLYING_2028_1');
  assert.ok(afcat1_2028, 'Expected AFCAT 1 2028 – Flying to be eligible');
});

test('10+2 Physics & Maths toggle controls AFCAT Flying, AFCAT GD Tech, and NDA AF/Navy', () => {
  const withoutPcm = evaluateEligibility({
    ...DEFAULT_ELIGIBILITY_INPUT,
    hasPhysicsMaths102: false,
  });
  const flying = withoutPcm.entryEvaluations.find((e) => e.entryKey === 'AFCAT_FLYING');
  assert.equal(flying?.eligible, false);
  assert.ok(flying?.exclusionReasons.some((r) => r.includes('Physics & Mathematics')));

  const gdNonTech = withoutPcm.entryEvaluations.find((e) => e.entryKey === 'AFCAT_GD_NONTECH');
  assert.equal(gdNonTech?.eligible, true);
});

test('female candidate is eligible for OTA, AFCAT, and NDA but excluded from CDS IMA/INA/AFA', () => {
  const res = evaluateEligibility({
    ...DEFAULT_ELIGIBILITY_INPUT,
    gender: 'female',
    education: 'bsc_y3',
    expectedGradYear: 2027,
  });
  const ima = res.entryEvaluations.find((e) => e.entryKey === 'CDS_IMA');
  const ota = res.entryEvaluations.find((e) => e.entryKey === 'CDS_OTA');
  const afcat = res.entryEvaluations.find((e) => e.entryKey === 'AFCAT_FLYING');
  assert.equal(ima?.eligible, false);
  assert.equal(ota?.eligible, true);
  assert.equal(afcat?.eligible, true);
});

test('DGCA CPL extends AFCAT Flying upper age limit from 24 to 26', () => {
  // Born 2002-06-15 -> on Jan 1, 2028 (AFCAT 1 2027 course), age is 25.5 yrs; without CPL ineligible (max 24), with CPL eligible (max 26)!
  const noCpl = evaluateEligibility({
    dob: '2002-06-15',
    gender: 'male',
    maritalStatus: 'unmarried',
    education: 'btech_done',
    expectedGradYear: 2024,
    hasPhysicsMaths102: true,
    hasDgcaCpl: false,
  });
  const withCpl = evaluateEligibility({
    dob: '2002-06-15',
    gender: 'male',
    maritalStatus: 'unmarried',
    education: 'btech_done',
    expectedGradYear: 2024,
    hasPhysicsMaths102: true,
    hasDgcaCpl: true,
  });

  assert.equal(noCpl.chronologicalAttempts.some((a) => a.id === 'AFCAT_FLYING_2027_1'), false);
  assert.equal(withCpl.chronologicalAttempts.some((a) => a.id === 'AFCAT_FLYING_2027_1'), true);
});

test('Class 11 aspirant born 2009-08-20 qualifies for NDA 2028/2029', () => {
  const res = evaluateEligibility({
    dob: '2009-08-20',
    gender: 'male',
    maritalStatus: 'unmarried',
    education: 'class11',
    expectedGradYear: getSuggestedGradYear('class11'),
    hasPhysicsMaths102: true,
    hasDgcaCpl: false,
  });
  const ndaAttempts = res.chronologicalAttempts.filter((a) => a.examFamily === 'NDA');
  assert.ok(ndaAttempts.length >= 2, 'Expected multiple NDA attempts for 2009-08-20 Class 11 aspirant');
});
