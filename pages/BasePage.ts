import { type Page } from '@playwright/test';

type GotoOptions = Parameters<Page['goto']>[1];

/** Shared behaviour for all page objects. Paths are relative to the configured baseURL. */
export abstract class BasePage {
  constructor(protected readonly page: Page) {}

  protected async navigate(
    path: string,
    options: GotoOptions = { waitUntil: 'domcontentloaded' },
  ): Promise<void> {
    await this.page.goto(path, options);
  }
}
