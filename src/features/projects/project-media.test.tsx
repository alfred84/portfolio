import { screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { renderWithIntl } from '@/shared/testing/render-with-intl';
import { ProjectMedia } from './project-media';

const screenshot = {
  src: '/projects/offline-notes/list.png',
  alt: 'Note list',
  width: 1280,
  height: 720,
  missingLabel: 'Screenshot pending',
} as const;

describe('ProjectMedia', () => {
  it('FP-08: reserves the screenshot aspect ratio', () => {
    renderWithIntl(<ProjectMedia {...screenshot} available />);

    const image = screen.getByRole('img', { name: 'Note list' });
    expect(image).toHaveAttribute('src', '/projects/offline-notes/list.png');
    expect(image).toHaveAttribute('width', '1280');
    expect(image).toHaveAttribute('height', '720');
    expect(image).toHaveStyle({ aspectRatio: '1280 / 720' });
  });

  it('FP-08: shows a labeled Placeholder when the image is missing', () => {
    renderWithIntl(<ProjectMedia {...screenshot} available={false} />);

    expect(screen.queryByRole('img')).not.toBeInTheDocument();
    expect(screen.getByText('Screenshot pending')).toBeVisible();
  });

  it('FP-08: keeps the aspect ratio of a missing screenshot', () => {
    renderWithIntl(<ProjectMedia {...screenshot} available={false} />);

    expect(screen.getByText('Screenshot pending')).toHaveStyle({ aspectRatio: '1280 / 720' });
  });

  it('FP-08: treats a TODO(me) source as a missing image and keeps the placeholder visible', () => {
    renderWithIntl(
      <ProjectMedia
        {...screenshot}
        src="TODO(me): screenshot path"
        alt="TODO(me): what the screenshot shows"
        available
      />,
    );

    expect(screen.queryByRole('img')).not.toBeInTheDocument();
    expect(screen.getByText('Screenshot pending')).toBeVisible();
    expect(screen.getByText('TODO(me): screenshot path')).toBeVisible();
    expect(screen.getByText('TODO(me): what the screenshot shows')).toBeVisible();
  });

  it('FP-08: shows a screenshot caption', () => {
    renderWithIntl(<ProjectMedia {...screenshot} available caption="Local list" />);

    expect(screen.getByText('Local list')).toBeVisible();
  });

  it('FP-12: shows a TODO(me) screenshot caption as a placeholder', () => {
    renderWithIntl(
      <ProjectMedia {...screenshot} available caption="TODO(me): what the caption should say" />,
    );

    expect(screen.getByText('TODO(me): what the caption should say')).toBeVisible();
  });
});
