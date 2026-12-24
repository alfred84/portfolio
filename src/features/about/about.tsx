interface Certification {
  readonly name: string;
  readonly issuer: string;
  readonly year: number;
  readonly url?: string;
}

interface AboutProps {
  readonly paragraphs: readonly string[];
  readonly startYear: number | string;
  readonly certifications: readonly Certification[];
  readonly now: Date;
}

export function About(_props: AboutProps) {
  return (
    <>
      <h3>Certifications</h3>
      <ul />
    </>
  );
}
