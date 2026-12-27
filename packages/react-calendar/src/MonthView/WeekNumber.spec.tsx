import { describe, expect, it, vi } from 'vitest';
import { render } from 'vitest-browser-react';

import WeekNumber from './WeekNumber.js';

describe('<WeekNumber /> component', () => {
  const defaultProps = {
    date: new Date(2019, 0, 1),
    weekNumber: 1,
  } satisfies React.ComponentProps<typeof WeekNumber>;

  it('renders div by default', async () => {
    const { container } = await render(<WeekNumber {...defaultProps} />);

    expect(container.querySelector('div')).toBeInTheDocument();
  });

  it('renders button given onClickWeekNumber prop', async () => {
    const onClickWeekNumber = () => {
      // Intentionally empty
    };

    const { container } = await render(
      <WeekNumber {...defaultProps} onClickWeekNumber={onClickWeekNumber} />,
    );

    expect(container.querySelector('button')).toBeInTheDocument();
  });

  it('renders weekNumber properly', async () => {
    const weekNumber = 42;

    const { container } = await render(<WeekNumber {...defaultProps} weekNumber={weekNumber} />);

    expect(container).toHaveTextContent(`${weekNumber}`);
  });

  it('calls weekNumberClassName properly and applies result to div and button', async () => {
    const date = new Date(2019, 5, 3);
    const weekNumber = 23;
    const weekNumberClassName = vi.fn(() => 'custom-week');

    const { container, rerender } = await render(
      <WeekNumber date={date} weekNumber={weekNumber} weekNumberClassName={weekNumberClassName} />,
    );

    expect(weekNumberClassName).toHaveBeenCalledTimes(1);
    expect(weekNumberClassName).toHaveBeenCalledWith({ date, weekNumber });
    expect(container.querySelector('div')).toHaveClass('react-calendar__tile', 'custom-week');

    await rerender(
      <WeekNumber
        date={date}
        onClickWeekNumber={() => {}}
        weekNumber={weekNumber}
        weekNumberClassName={['static-a', 'static-b']}
      />,
    );

    expect(container.querySelector('button')).toHaveClass(
      'react-calendar__tile',
      'static-a',
      'static-b',
    );
  });

  it('calls weekNumberContent properly and renders custom content alongside weekNumber', async () => {
    const date = new Date(2019, 5, 3);
    const weekNumber = 23;
    const weekNumberContent = vi.fn(() => <span data-testid="badge">!</span>);

    const { container, rerender } = await render(
      <WeekNumber date={date} weekNumber={weekNumber} weekNumberContent={weekNumberContent} />,
    );

    expect(weekNumberContent).toHaveBeenCalledTimes(1);
    expect(weekNumberContent).toHaveBeenCalledWith({ date, weekNumber });
    expect(container).toHaveTextContent('23!');
    expect(container.querySelector('[data-testid="badge"]')).toBeInTheDocument();

    await rerender(
      <WeekNumber
        date={date}
        weekNumber={weekNumber}
        weekNumberContent={<em data-testid="static-badge">W</em>}
      />,
    );

    expect(container).toHaveTextContent('23W');
    expect(container.querySelector('[data-testid="static-badge"]')).toBeInTheDocument();
  });
});
