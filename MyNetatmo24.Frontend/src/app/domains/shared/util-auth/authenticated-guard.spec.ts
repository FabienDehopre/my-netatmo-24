import { Component, signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideRouter, Router } from '@angular/router';
import { describe, expect, test, vi } from 'vitest';

import { authenticatedGuard } from './authenticated-guard';
import { Authentication } from './authentication';

@Component({ selector: 'app-page', template: '' })
class Page {}

function setup(isAuthenticated: boolean) {
  const authenticated = {
    user: signal({
      isAuthenticated,
    }),
    login: vi.fn(),
  };
  TestBed.configureTestingModule({
    providers: [
      provideRouter([{ path: 'page', component: Page, canActivate: [authenticatedGuard] }]),
      {
        provide: Authentication,
        useValue: authenticated,
      },
    ],
  });

  return { router: TestBed.inject(Router), authenticated };
}

describe('authenticated Guard', () => {
  test('allows access when user is authenticated', async () => {
    const { router } = setup(true);

    const navigated = await router.navigateByUrl('/page');

    expect(navigated).toBeTruthy();
  });

  test('invokes the login when user is unauthenticated', async () => {
    const { router, authenticated } = setup(false);

    const navigated = await router.navigateByUrl('/page');

    expect(navigated).toBeFalsy();
    expect(authenticated.login).toHaveBeenCalledWith('/page');
  });
});
