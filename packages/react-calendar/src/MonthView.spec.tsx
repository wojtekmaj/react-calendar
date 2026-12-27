import { assert, describe, expect, it } from 'vitest';
import { render } from 'vitest-browser-react';

import MonthView from './MonthView.js';

import { formatShortWeekday } from './shared/dateFormatter.js';

const { format } = new Intl.DateTimeFormat('en-US', {
  day: 'numeric',
  month: 'long',
  year: 'numeric',
});

describe('MonthView', () => {
  const defaultProps = {
    activeStartDate: new Date(2017, 0, 1),
    valueType: 'day',
  } satisfies React.ComponentProps<typeof MonthView>;

  it('renders proper view when given activeStartDate', async () => {
    const activeStartDate = new Date(2017, 0, 1);

    const { container } = await render(
      <MonthView
        {...defaultProps}
        activeStartDate={activeStartDate}
        showNeighboringMonth={false}
      />,
    );

    const firstDayTile = container.querySelector('.react-calendar__tile');
    const firstDayTileTimeAbbr = firstDayTile?.querySelector('abbr');

    expect(firstDayTileTimeAbbr).toHaveAccessibleName(format(activeStartDate));
  });

  it('applies tileClassName to its tiles when given a string', async () => {
    const tileClassName = 'testClassName';

    const { container } = await render(
      <MonthView {...defaultProps} showNeighboringMonth={false} tileClassName={tileClassName} />,
    );

    const firstDayTile = container.querySelector('.react-calendar__tile');

    expect(firstDayTile).toHaveClass(tileClassName);
  });

  it('applies tileClassName to its tiles conditionally when given a function that returns a string', async () => {
    const activeStartDate = new Date(2017, 0, 1);
    const tileClassNameFn = ({ date }: { date: Date }) => {
      if (date.getTime() === activeStartDate.getTime()) {
        return 'firstDayOfTheMonth';
      }

      return null;
    };

    const { container } = await render(
      <MonthView
        {...defaultProps}
        activeStartDate={activeStartDate}
        showNeighboringMonth={false}
        tileClassName={tileClassNameFn}
      />,
    );

    const tiles = container.querySelectorAll('.react-calendar__tile');

    const firstDayTile = tiles[0];
    const secondDayTile = tiles[1];

    expect(firstDayTile).toHaveClass('firstDayOfTheMonth');
    expect(secondDayTile).not.toHaveClass('firstDayOfTheMonth');
  });

  it('renders tileContent in its tiles when given a node', async () => {
    const tileContent = <div className="testContent" />;

    const { container } = await render(
      <MonthView {...defaultProps} showNeighboringMonth={false} tileContent={tileContent} />,
    );

    const firstDayTile = container.querySelector('.react-calendar__tile');
    const firstDayTileContent = firstDayTile?.querySelector('.testContent');

    expect(firstDayTileContent).toBeInTheDocument();
  });

  it('renders tileContent in its tiles conditionally when given a function that returns a node', async () => {
    const activeStartDate = new Date(2017, 0, 1);
    const tileContentFn = ({ date }: { date: Date }) => {
      if (date.getTime() === activeStartDate.getTime()) {
        return <div className="testContent" />;
      }

      return null;
    };

    const { container } = await render(
      <MonthView
        {...defaultProps}
        activeStartDate={activeStartDate}
        showNeighboringMonth={false}
        tileContent={tileContentFn}
      />,
    );

    const [firstDayTile, secondDayTile] = container.querySelectorAll('.react-calendar__tile');
    assert(firstDayTile && secondDayTile);

    const firstDayTileContent = firstDayTile.querySelector('.testContent');
    const secondDayTileContent = secondDayTile.querySelector('.testContent');

    expect(firstDayTileContent).toBeInTheDocument();
    expect(secondDayTileContent).not.toBeInTheDocument();
  });

  it('does not render WeekNumbers component by default', async () => {
    const { container } = await render(<MonthView {...defaultProps} />);

    const weekNumbers = container.querySelector('.react-calendar__month-view__weekNumbers');

    expect(weekNumbers).not.toBeInTheDocument();
  });

  it('renders WeekNumbers component by given showWeekNumbers flag', async () => {
    const { container } = await render(<MonthView {...defaultProps} showWeekNumbers />);

    const weekNumbers = container.querySelector('.react-calendar__month-view__weekNumbers');

    expect(weekNumbers).toBeInTheDocument();
  });

  it('passes weekNumberClassName and weekNumberContent to WeekNumbers component', async () => {
    const { container } = await render(
      <MonthView
        {...defaultProps}
        activeStartDate={new Date(2018, 0, 1)}
        calendarType="iso8601"
        showWeekNumbers
        weekNumberClassName={({ weekNumber }) => (weekNumber === 1 ? 'custom-week-1' : null)}
        weekNumberContent={({ weekNumber }) =>
          weekNumber === 1 ? <span data-testid="mv-week-badge">W1</span> : null
        }
      />,
    );

    const weekTiles = container.querySelectorAll(
      '.react-calendar__month-view__weekNumbers .react-calendar__tile',
    );

    expect(weekTiles[0]).toHaveClass('custom-week-1');
    expect(weekTiles[1]).not.toHaveClass('custom-week-1');
    expect(weekTiles[0]?.querySelector('[data-testid="mv-week-badge"]')).toHaveTextContent('W1');
    expect(weekTiles[1]?.querySelector('[data-testid="mv-week-badge"]')).not.toBeInTheDocument();
  });

  it('passes calendarType to Weekdays component', async () => {
    const calendarType = 'iso8601';

    const { container } = await render(<MonthView {...defaultProps} calendarType={calendarType} />);

    const firstWeekday = container.querySelector('.react-calendar__month-view__weekdays__weekday');

    // ISO 8601 calendar week starts on Monday
    expect(firstWeekday).toHaveTextContent('Mon');
  });

  it('passes derived calendarType to Weekdays component if calendarType is not given', async () => {
    const locale = 'en-US';

    const { container } = await render(<MonthView {...defaultProps} locale={locale} />);

    const firstWeekday = container.querySelector('.react-calendar__month-view__weekdays__weekday');

    // US calendar week starts on Sunday
    expect(firstWeekday).toHaveTextContent('Sun');
  });

  it('passes formatShortWeekday to Weekdays component', async () => {
    const formatShortWeekday = () => 'Wkdy';

    const { container } = await render(
      <MonthView {...defaultProps} formatShortWeekday={formatShortWeekday} />,
    );

    const weekday = container.querySelector('.react-calendar__month-view__weekdays__weekday');

    expect(weekday).toHaveTextContent('Wkdy');
  });

  it('passes formatWeekday to Weekdays component', async () => {
    const formatWeekday = () => 'Weekday';

    const { container } = await render(
      <MonthView {...defaultProps} formatWeekday={formatWeekday} />,
    );

    const weekday = container.querySelector('.react-calendar__month-view__weekdays__weekday');
    const abbr = weekday?.querySelector('abbr');

    expect(abbr).toHaveAccessibleName('Weekday');
  });

  it('passes calendarType to Days component', async () => {
    const calendarType = 'iso8601';

    const { container } = await render(
      <MonthView
        {...defaultProps}
        calendarType={calendarType}
        formatDay={formatShortWeekday}
        showNeighboringMonth
      />,
    );

    const firstDay = container.querySelector('.react-calendar__month-view__days__day');

    // ISO 8601 calendar week starts on Monday
    expect(firstDay).toHaveTextContent('Mon');
  });

  it('passes derived calendarType to Days component if calendarType is not given', async () => {
    const locale = 'en-US';

    const { container } = await render(
      <MonthView
        {...defaultProps}
        formatDay={formatShortWeekday}
        locale={locale}
        showNeighboringMonth
      />,
    );

    const firstDay = container.querySelector('.react-calendar__month-view__days__day');

    // US calendar week starts on Sunday
    expect(firstDay).toHaveTextContent('Sun');
  });

  it('displays month view with custom day formatting', async () => {
    const formatDay = () => 'Day';

    const { container } = await render(<MonthView {...defaultProps} formatDay={formatDay} />);

    const day = container.querySelector('.react-calendar__month-view__days__day');

    expect(day).toHaveTextContent('Day');
  });
});
