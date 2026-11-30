import cx from 'classix';
import { CircleCheck, CircleExclamation, CircleInfo, Lighbulb } from '../global/icons';

export type CalloutProps = {
  type: 'info' | 'success' | 'warning' | 'error';
  title: string;
  text: string;
};

function handleType(type: string) {
  switch (type) {
    case 'info':
      return {
        bg: 'bg-blue-100 border-blue-400 dark:border-blue-800 dark:bg-blue-500/10',
        ico: 'text-blue-500 dark:text-blue-300',
        tit: 'text-blue-800 dark:text-blue-200',
        txt: 'text-blue-900 dark:text-blue-50/80',
      };
    case 'success':
      return {
        bg: 'bg-green-100 border-green-400 dark:border-green-800 dark:bg-green-500/10',
        ico: 'text-green-500 dark:text-green-300',
        tit: 'text-green-800 dark:text-green-200',
        txt: 'text-green-900 dark:text-green-50/80',
      };
    case 'warning':
      return {
        bg: 'bg-yellow-100 border-yellow-400 dark:border-yellow-800 dark:bg-yellow-500/10',
        ico: 'text-yellow-500 dark:text-yellow-300',
        tit: 'text-yellow-800 dark:text-yellow-200',
        txt: 'text-yellow-900 dark:text-yellow-50/80',
      };
    case 'error':
      return {
        bg: 'bg-red-100 border-red-400 dark:border-red-800 dark:bg-red-500/10',
        ico: 'text-red-500 dark:text-red-300',
        tit: 'text-red-800 dark:text-red-200',
        txt: 'text-red-900 dark:text-red-50/80',
      };
    default:
      return {
        bg: 'bg-blue-100 border-blue-400 dark:border-blue-800 dark:bg-blue-500/10',
        ico: 'text-blue-500 dark:text-blue-400',
        tit: 'text-blue-800 dark:text-blue-200',
        txt: 'text-blue-900 dark:text-blue-50/80',
      };
  }
}

export function MdCallout({ type, title, text }: CalloutProps) {
  const { bg, ico, tit, txt } = handleType(type);
  const icon =
    type == 'info' ? (
      <Lighbulb className="size-6 lg:size-8" />
    ) : type == 'success' ? (
      <CircleCheck className="size-6 lg:size-8" />
    ) : type == 'warning' ? (
      <CircleInfo className="size-6 lg:size-8" />
    ) : (
      <CircleExclamation className="size-6 lg:size-8" />
    );

  return (
    <div
      className={cx(
        'relative mx-2 my-6 rounded-r-md border-l-4 px-2 py-3 font-sans sm:mx-6 lg:mx-8 lg:my-8 lg:px-4 lg:py-6',
        bg,
      )}
    >
      <div className="flex">
        <div className={cx('mt-0.5 shrink-0', ico)}>{icon}</div>
        <div className="ml-1 lg:ml-2">
          <h3 className={cx('text-lg font-semibold', tit)}>{title}</h3>
          <div className={cx('mt-1 text-sm lg:mt-2', txt)}>{text}</div>
        </div>
      </div>
    </div>
  );
}
