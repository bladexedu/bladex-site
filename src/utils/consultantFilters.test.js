import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import {
  AREA_MAP,
  EMPTY_FILTERS,
  consultantCountries,
  getCountryOptions,
  matchesFilters,
  majorMatchesStudyArea,
  subjectMatchesStudyKeyword,
} from './consultantFilters.js';

const withFilters = (overrides) => ({ ...EMPTY_FILTERS, ...overrides });

describe('subjectMatchesStudyKeyword', () => {
  it('keeps software engineering out of bare engineering', () => {
    assert.equal(subjectMatchesStudyKeyword('Software Engineering', 'engineering'), false);
    assert.equal(subjectMatchesStudyKeyword('Mechanical Engineering', 'engineering'), true);
    assert.equal(subjectMatchesStudyKeyword('Genetic engineering', 'engineering'), false);
  });

  it('matches economics in Business area keywords', () => {
    assert.equal(subjectMatchesStudyKeyword('Economics', 'economics'), true);
  });

  it('uses word boundaries for short keywords', () => {
    assert.equal(subjectMatchesStudyKeyword('Business', 'bus'), false);
    assert.equal(subjectMatchesStudyKeyword('Pre-med', 'pre-med'), true);
  });
});

describe('majorMatchesStudyArea', () => {
  it('matches when any major hits a keyword list', () => {
    assert.equal(
      majorMatchesStudyArea(['French'], AREA_MAP['Social Science and Education']),
      true,
    );
    assert.equal(
      majorMatchesStudyArea(['Mechanical Engineering'], AREA_MAP['Engineering & Architecture']),
      true,
    );
  });
});

describe('matchesFilters', () => {
  const sett = {
    name: 'Sett Myat Noe',
    region: '',
    country_of_expertise: 'United States',
    major_subject_expertise: ['Economics', 'Computer Science'],
    area_of_expertise: ['University Admissions (Bachelor)'],
  };

  it('finds US consultants under North America', () => {
    assert.equal(
      matchesFilters(sett, { degree: 'all', destination: 'North America', area: 'all' }),
      true,
    );
  });

  it('does not match unrelated destinations', () => {
    assert.equal(
      matchesFilters(sett, { degree: 'all', destination: 'Oceania', area: 'all' }),
      false,
    );
  });

  it('finds business majors under Business & Finance', () => {
    assert.equal(
      matchesFilters(sett, { degree: 'all', destination: 'all', area: 'Business & Finance' }),
      true,
    );
  });

  it('recognizes university and course selection as Undergraduate guidance', () => {
    const mateo = {
      name: 'Thant Htet Soe @ Mateo',
      country_of_expertise: 'Spain',
      major_subject_expertise: ['Business', 'International Business'],
      area_of_expertise: ['International Education Guidance', 'University and Course Selection'],
    };

    assert.equal(
      matchesFilters(mateo, withFilters({ degree: 'Undergraduate' })),
      true,
    );
  });

  it('filters by name search', () => {
    assert.equal(
      matchesFilters(sett, { degree: 'all', destination: 'all', area: 'all' }, 'sett'),
      true,
    );
    assert.equal(
      matchesFilters(sett, { degree: 'all', destination: 'all', area: 'all' }, 'zzzz'),
      false,
    );
  });

  it('respects exact-name area exclusions', () => {
    const jimmy = {
      name: 'Aung Khant Min @ Jimmy',
      country_of_expertise: 'Poland, India',
      major_subject_expertise: ['Business', 'Political Science'],
      area_of_expertise: ['Graduate School'],
    };

    assert.equal(
      matchesFilters(jimmy, { degree: 'all', destination: 'all', area: 'Business & Finance' }),
      false,
    );
  });

  it('matches destination keywords with word boundaries in country strings', () => {
    const consultant = {
      name: 'Test Consultant',
      country_of_expertise: 'Canada, Europe (Germany, etc)',
      major_subject_expertise: ['Business'],
      area_of_expertise: [],
    };

    assert.equal(
      matchesFilters(consultant, { degree: 'all', destination: 'North America', area: 'all' }),
      true,
    );
    assert.equal(
      matchesFilters(consultant, { degree: 'all', destination: 'Europe', area: 'all' }),
      true,
    );
  });

  it('reaches Sweden, Malta, and Indonesia through their regions', () => {
    const soe = { name: 'Soe Nyi Nyi Kyaw', country_of_expertise: 'Sweden, Malta' };
    const htike = { name: 'Htike Chit Su', country_of_expertise: 'Indonesia' };

    assert.equal(matchesFilters(soe, withFilters({ destination: 'Europe' })), true);
    assert.equal(matchesFilters(htike, withFilters({ destination: 'Asia' })), true);
  });

  it('reaches the new Portugal, Greece, and Vietnam destinations', () => {
    const yin = {
      name: 'Yin Min Myat',
      country_of_expertise: 'Portugal, Greece, Poland, Italy, UK',
      major_subject_expertise: ['Archaeology', 'Cultural Heritage Science'],
      area_of_expertise: ['International University Applications'],
    };
    const olivia = {
      name: 'Zin Mon Han @ Olivia',
      country_of_expertise: 'Vietnam',
      major_subject_expertise: ['Biotechnology'],
      area_of_expertise: ['University Admissions'],
    };

    assert.equal(matchesFilters(yin, withFilters({ destination: 'Europe' })), true);
    assert.equal(matchesFilters(yin, withFilters({ country: 'Portugal' })), true);
    assert.equal(matchesFilters(yin, withFilters({ country: 'Greece' })), true);
    assert.equal(matchesFilters(olivia, withFilters({ destination: 'Asia' })), true);
    assert.equal(matchesFilters(olivia, withFilters({ country: 'Vietnam' })), true);
  });

  it('reaches Estonia and Spain through Europe and country filters', () => {
    const san = { name: 'San Yadanar Soe', country_of_expertise: 'Estonia' };
    const mateo = { name: 'Thant Htet Soe @ Mateo', country_of_expertise: 'Spain' };

    assert.equal(matchesFilters(san, withFilters({ destination: 'Europe' })), true);
    assert.equal(matchesFilters(san, withFilters({ country: 'Estonia' })), true);
    assert.equal(matchesFilters(mateo, withFilters({ destination: 'Europe' })), true);
    assert.equal(matchesFilters(mateo, withFilters({ country: 'Spain' })), true);
  });

  it('matches education subjects without treating general study advice as a subject', () => {
    const keywords = AREA_MAP['Social Science and Education'];
    for (const subject of ['Education Sciences', 'Educational Psychology', 'Teacher Education', 'Educational Research']) {
      assert.equal(majorMatchesStudyArea([subject], keywords), true);
    }
    assert.equal(majorMatchesStudyArea(['International Education Guidance'], keywords), false);
  });

  it('places archaeology subjects under Social Science and Education', () => {
    const yin = {
      name: 'Yin Min Myat',
      country_of_expertise: 'Poland',
      major_subject_expertise: ['Archaeology', 'Bioarchaeology', 'Digital Archaeology'],
      area_of_expertise: [],
    };

    assert.equal(
      matchesFilters(yin, withFilters({ area: 'Social Science and Education' })),
      true,
    );
  });

  it('filters by country', () => {
    const poland = { name: 'May Thet Khine', country_of_expertise: 'Poland' };
    const germany = { name: 'Arkar Min Myat', country_of_expertise: 'Germany' };

    assert.equal(matchesFilters(poland, withFilters({ destination: 'Europe', country: 'Poland' })), true);
    assert.equal(matchesFilters(germany, withFilters({ destination: 'Europe', country: 'Poland' })), false);
  });
});

describe('consultantCountries', () => {
  it('resolves aliases to canonical country names', () => {
    assert.deepEqual(consultantCountries({ country_of_expertise: 'Korea, UK' }), [
      'United Kingdom',
      'South Korea',
    ]);
    assert.deepEqual(consultantCountries({ country_of_expertise: 'USA, Hong Kong' }), [
      'United States',
      'Hong Kong',
    ]);
    assert.deepEqual(
      consultantCountries({ country_of_expertise: 'Slovakia and Czech Republic' }),
      ['Czech Republic', 'Slovakia'],
    );
    assert.deepEqual(
      consultantCountries({ country_of_expertise: 'United Kingdom (England and Scotland)' }),
      ['United Kingdom'],
    );
  });

  it('ignores generic region words without a country', () => {
    assert.deepEqual(consultantCountries({ country_of_expertise: 'Europe' }), []);
  });
});

describe('getCountryOptions', () => {
  const roster = [
    { name: 'A', country_of_expertise: 'Poland' },
    { name: 'B', country_of_expertise: 'Poland, India' },
    { name: 'C', country_of_expertise: 'Germany' },
    { name: 'D', country_of_expertise: 'Japan' },
  ];

  it('lists only countries with consultants, with counts, sorted', () => {
    assert.deepEqual(getCountryOptions(roster), [
      { name: 'Germany', count: 1 },
      { name: 'India', count: 1 },
      { name: 'Japan', count: 1 },
      { name: 'Poland', count: 2 },
    ]);
  });

  it('narrows to the selected region', () => {
    assert.deepEqual(getCountryOptions(roster, 'Europe'), [
      { name: 'Germany', count: 1 },
      { name: 'Poland', count: 2 },
    ]);
  });
});
