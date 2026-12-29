/** Facts and wording used on more than one page. */
export const contactEmail = "hello@thothesis.xyz";

export function EmailLink() {
  return <a href={`mailto:${contactEmail}`}>{contactEmail}</a>;
}

/** Who runs the site. The owner approved this wording. */
export function Operator() {
  return (
    <>
      THOTHESIS is run by Jose Collas, working under the name{" "}
      <a href="https://goatstone.com">Goatstone</a>, based in Peru.
    </>
  );
}

/** When a page's text last changed. Give the day as YYYY-MM-DD. */
export function Updated({ day }: { day: string }) {
  const text = new Intl.DateTimeFormat("en-GB", {
    dateStyle: "long",
    timeZone: "UTC",
  }).format(new Date(`${day}T00:00:00Z`));
  return (
    <p className="updated">
      Last updated <time dateTime={day}>{text}</time>
    </p>
  );
}
