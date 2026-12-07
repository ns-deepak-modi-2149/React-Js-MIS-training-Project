import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import DataFetcher, { USERS_API } from './DataFetcher';

const USERS = [
  { id: 1, name: 'Leanne Graham', email: 'leanne@april.biz', address: { city: 'Gwenborough' }, company: { name: 'Romaguera-Crona' } },
  { id: 2, name: 'Ervin Howell', email: 'ervin@melissa.tv', address: { city: 'Wisokyburgh' }, company: { name: 'Deckow-Crist' } },
];

const ok = (body) => Promise.resolve({ ok: true, status: 200, json: () => Promise.resolve(body) });

describe('<DataFetcher />', () => {
  afterEach(() => jest.restoreAllMocks());

  it('fetches on mount, shows loading, then renders the data', async () => {
    const fetchMock = jest.spyOn(global, 'fetch').mockImplementation(() => ok(USERS));
    render(<DataFetcher />);

    expect(screen.getByRole('status')).toHaveTextContent(/loading users/i);
    expect(await screen.findByText('Leanne Graham')).toBeInTheDocument();
    expect(screen.getByText('Ervin Howell')).toBeInTheDocument();
    expect(fetchMock).toHaveBeenCalledTimes(1);
    expect(fetchMock).toHaveBeenCalledWith(USERS_API, expect.objectContaining({ signal: expect.anything() }));
  });

  it('filters the fetched users by name or city', async () => {
    jest.spyOn(global, 'fetch').mockImplementation(() => ok(USERS));
    render(<DataFetcher />);
    await screen.findByText('Leanne Graham');

    userEvent.type(screen.getByLabelText(/search users/i), 'wiso');
    expect(screen.queryByText('Leanne Graham')).not.toBeInTheDocument();
    expect(screen.getByText('Ervin Howell')).toBeInTheDocument();
    expect(screen.getByText(/showing 1 of 2 users/i)).toBeInTheDocument();
  });

  it('shows an error and recovers on retry', async () => {
    jest
      .spyOn(global, 'fetch')
      .mockImplementationOnce(() => Promise.resolve({ ok: false, status: 500 }))
      .mockImplementation(() => ok(USERS));
    render(<DataFetcher />);

    expect(await screen.findByRole('alert')).toHaveTextContent('Request failed with status 500');
    userEvent.click(screen.getByRole('button', { name: /try again/i }));
    expect(await screen.findByText('Leanne Graham')).toBeInTheDocument();
  });

  it('aborts the request when unmounted', () => {
    const abortSpy = jest.spyOn(AbortController.prototype, 'abort');
    jest.spyOn(global, 'fetch').mockImplementation(() => new Promise(() => {}));
    const { unmount } = render(<DataFetcher />);
    unmount();
    expect(abortSpy).toHaveBeenCalled();
  });
});
