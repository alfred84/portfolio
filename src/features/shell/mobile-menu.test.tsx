import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { beforeEach, describe, expect, it } from 'vitest';
import { MobileMenu } from './mobile-menu';

// jsdom has no modal dialogs. The focus trap and Escape are tested in a real browser.
beforeEach(() => {
  HTMLDialogElement.prototype.showModal = function showModal() {
    this.open = true;
  };
  HTMLDialogElement.prototype.close = function close() {
    this.open = false;
    this.dispatchEvent(new Event('close'));
  };
});

function renderMenu() {
  render(
    <MobileMenu label="Menu" closeLabel="Close menu">
      <a href="#projects">Projects</a>
      <p>Not a link</p>
    </MobileMenu>,
  );
}

const menuButton = () => screen.getByRole('button', { name: 'Menu' });

describe('MobileMenu', () => {
  it('SH-05: starts closed, with a button that names what it controls', () => {
    renderMenu();

    expect(menuButton()).toHaveAttribute('aria-expanded', 'false');
    expect(menuButton()).toHaveAttribute(
      'aria-controls',
      screen.getByRole('dialog', { hidden: true }).id,
    );
    expect(screen.queryByRole('link')).not.toBeInTheDocument();
  });

  it('SH-05: opens a labeled dialog', async () => {
    renderMenu();

    await userEvent.click(menuButton());

    expect(menuButton()).toHaveAttribute('aria-expanded', 'true');
    expect(screen.getByRole('dialog', { name: 'Menu' })).toBeVisible();
    expect(screen.getByRole('link', { name: 'Projects' })).toBeVisible();
  });

  it.each([
    ['its close button', () => screen.getByRole('button', { name: 'Close menu' })],
    ['a link', () => screen.getByRole('link', { name: 'Projects' })],
  ])('SH-06: closes with %s', async (_name, target) => {
    renderMenu();
    await userEvent.click(menuButton());

    await userEvent.click(target());

    expect(menuButton()).toHaveAttribute('aria-expanded', 'false');
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
  });

  it('SH-06: stays open when the click is not on a link', async () => {
    renderMenu();
    await userEvent.click(menuButton());

    await userEvent.click(screen.getByText('Not a link'));

    expect(menuButton()).toHaveAttribute('aria-expanded', 'true');
  });
});
