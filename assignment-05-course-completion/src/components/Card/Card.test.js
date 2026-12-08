import { fireEvent, render, screen } from '@testing-library/react';
import Card from './Card';

describe('<Card />', () => {
  it('renders image, title and description from props', () => {
    render(<Card image="/images/work.svg" imageAlt="Briefcase" title="My title" description="Some text" />);
    expect(screen.getByRole('heading', { name: 'My title' })).toBeInTheDocument();
    expect(screen.getByText('Some text')).toBeInTheDocument();
    expect(screen.getByRole('img', { name: 'Briefcase' })).toHaveAttribute('src', '/images/work.svg');
  });

  it('shows a placeholder when there is no description', () => {
    render(<Card image="/x.svg" title="T" />);
    expect(screen.getByText('No description')).toBeInTheDocument();
  });

  it('renders a badge, children and a custom heading level', () => {
    render(
      <Card image="/x.svg" title="T" badge="Work" headingLevel="h2">
        <button type="button">Action</button>
      </Card>
    );
    expect(screen.getByText('Work')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Action' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { level: 2 })).toBeInTheDocument();
  });

  it('falls back to a local image when the image fails to load', () => {
    const { container } = render(<Card image="https://broken.example/x.png" title="T" />);
    const img = container.querySelector('img');
    fireEvent.error(img);
    expect(img).toHaveAttribute('src', '/images/personal.svg');
  });

  it('marks decorative images with empty alt by default', () => {
    const { container } = render(<Card image="/x.svg" title="T" />);
    expect(container.querySelector('img')).toHaveAttribute('alt', '');
  });
});
