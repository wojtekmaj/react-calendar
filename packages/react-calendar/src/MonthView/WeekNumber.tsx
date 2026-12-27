import { useMemo } from 'react';
import clsx from 'clsx';

import type {
  ClassName,
  OnClickWeekNumberFunc,
  WeekNumberClassNameFunc,
  WeekNumberContentFunc,
} from '../shared/types.js';

const className = 'react-calendar__tile';

type ButtonProps = Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, 'onClick'> & {
  onClickWeekNumber: OnClickWeekNumberFunc;
};

type DivProps = React.HTMLAttributes<HTMLDivElement> & {
  onClickWeekNumber?: undefined;
};

type WeekNumberProps<T = OnClickWeekNumberFunc | undefined> = (T extends OnClickWeekNumberFunc
  ? ButtonProps
  : DivProps) & {
  date: Date;
  weekNumber: number;
  /**
   * Class name(s) that will be applied to a given week number item.
   *
   * @example 'class1 class2'
   * @example ['class1', 'class2 class3']
   * @example ({ weekNumber }) => weekNumber % 2 === 0 ? 'even-week' : null
   */
  weekNumberClassName?: WeekNumberClassNameFunc | ClassName;
  /**
   * Allows to render custom content within a given week number item.
   *
   * @example 'Sample'
   * @example ({ weekNumber }) => weekNumber === 1 ? <p>New Year!</p> : null
   */
  weekNumberContent?: WeekNumberContentFunc | React.ReactNode;
};

export default function WeekNumber(props: WeekNumberProps): React.ReactElement {
  const {
    date,
    onClickWeekNumber,
    weekNumber,
    weekNumberClassName: weekNumberClassNameProps,
    weekNumberContent: weekNumberContentProps,
  } = props;

  const weekNumberClassName = useMemo(() => {
    const args = { date, weekNumber };

    return typeof weekNumberClassNameProps === 'function'
      ? weekNumberClassNameProps(args)
      : weekNumberClassNameProps;
  }, [date, weekNumber, weekNumberClassNameProps]);

  const weekNumberContent = useMemo(() => {
    const args = { date, weekNumber };

    return typeof weekNumberContentProps === 'function'
      ? weekNumberContentProps(args)
      : weekNumberContentProps;
  }, [date, weekNumber, weekNumberContentProps]);

  const children = (
    <>
      <span>{weekNumber}</span>
      {weekNumberContent}
    </>
  );

  const combinedClassName = clsx(className, weekNumberClassName);

  if (onClickWeekNumber) {
    const {
      date: _date,
      onClickWeekNumber: _onClickWeekNumber,
      weekNumber: _weekNumber,
      weekNumberClassName: _weekNumberClassName,
      weekNumberContent: _weekNumberContent,
      ...otherProps
    } = props;

    return (
      <button
        {...otherProps}
        className={combinedClassName}
        onClick={(event) => onClickWeekNumber(weekNumber, date, event)}
        type="button"
      >
        {children}
      </button>
    );
  } else {
    const {
      date: _date,
      onClickWeekNumber: _onClickWeekNumber,
      weekNumber: _weekNumber,
      weekNumberClassName: _weekNumberClassName,
      weekNumberContent: _weekNumberContent,
      ...otherProps
    } = props;

    return (
      <div {...otherProps} className={combinedClassName}>
        {children}
      </div>
    );
  }
}
