import { notFound } from 'next/navigation';

/** Any unknown address of a valid language gets the not-found page of that language. */
export default function UnknownPage(): never {
  notFound();
}
