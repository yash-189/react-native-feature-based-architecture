import { render, screen, userEvent } from '@testing-library/react-native';
import { EmptyState, ErrorState } from './StateView';

describe('state views', () => {
  it('shows the empty message', async () => {
    await render(<EmptyState title="No events" message="Try another search" />);
    expect(screen.getByText('No events')).toBeOnTheScreen();
    expect(screen.getByText('Try another search')).toBeOnTheScreen();
  });

  it('retries from the error state', async () => {
    const onRetry = jest.fn();
    await render(<ErrorState message="Server down" onRetry={onRetry} />);
    await userEvent
      .setup()
      .press(screen.getByRole('button', { name: 'Try again' }));
    expect(onRetry).toHaveBeenCalledTimes(1);
  });
});
