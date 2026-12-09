import { HttpTestingController } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { render, screen, within } from '@testing-library/angular';
import { describe, expect, test } from 'vitest';

import { Home } from './home';

describe('home Component', () => {
  test('renders the weather forecast in a table', async () => {
    const { fixture } = await render(Home);
    const http = TestBed.inject(HttpTestingController);

    http.expectOne('/bff/user').flush({ isAuthenticated: true, name: 'Tester', claims: [] });
    http.expectOne('/api/weatherforecast').flush([
      { date: '2026-12-10', temperatureC: 3, temperatureF: 37, summary: 'Chilly' },
      { date: '2026-12-11', temperatureC: -2, temperatureF: 28, summary: 'Freezing' },
    ]);
    await fixture.whenStable();

    const table = await screen.findByRole('table');
    expect(within(table).getAllByRole('columnheader').map((header) => header.textContent.trim())).toEqual([
      'Date',
      'Temp. (C)',
      'Temp. (F)',
      'Summary',
    ]);
    const rows = within(table).getAllByRole('row').slice(1);
    expect(rows.map((row) => within(row).getAllByRole('cell').map((cell) => cell.textContent.trim()))).toEqual([
      ['2026-12-10', '3', '37', 'Chilly'],
      ['2026-12-11', '-2', '28', 'Freezing'],
    ]);
  });
});
